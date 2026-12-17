import { createServer } from "node:http";
import { createReadStream, createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync, appendFileSync, realpathSync, statSync } from "node:fs";
import { randomBytes, randomInt, scryptSync, timingSafeEqual } from "node:crypto";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const dataDir = resolve(root, "data");
const publicDir = resolve(root, "public");
const appUploadsDir = resolve(publicDir, "downloads");
const settingsFile = resolve(dataDir, "settings.json");
const draftFile = resolve(dataDir, "draft-settings.json");
const historyFile = resolve(dataDir, "settings-history.json");
const auditFile = resolve(dataDir, "admin-audit.jsonl");
const maxAppFileBytes = 250 * 1024 * 1024;
const appPlatformExtensions = {
  windows: new Set([".exe", ".msi"]),
  linux: new Set([".appimage", ".deb", ".rpm", ".tar.gz"]),
  android: new Set([".apk"]),
  ios: new Set([".ipa"]),
};
const sessionTtl = 8 * 60 * 60 * 1000;
const rateWindow = 15 * 60 * 1000;
const maxAttempts = 5;
const sessions = new Map();
const loginAttempts = new Map();
const captchaChallenges = new Map();
const captchaRequests = new Map();
const captchaTtl = 10 * 60 * 1000;
const maxCaptchaChallenges = 1000;
const maxCaptchaRequests = 30;
const captchaAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const salt = Buffer.from("0098fbb743a93431e63ebf0e314cf3df", "hex");
const defaultPasswordHash = Buffer.from(
  "9d7581c36bb3b808ed706d51a795078e8d277f0691a16b8d920b1f7f10aab357ce76485b517d7af78c16cce27b8b83b7bbfbd17c9f9f0c6d5e45a586928cffba",
  "hex",
);
const passwordHash = process.env.ADMIN_PASSWORD
  ? scryptSync(process.env.ADMIN_PASSWORD, salt, 64)
  : defaultPasswordHash;
const username = process.env.ADMIN_USERNAME || "fadi";

const defaults = {
  brandName: "عَون",
  tagline: "مشوارك ويانه",
  headline: "مشوارك ويانه.\nوخيرك يوصل لغيرك.",
  description: "عون مو بس توصيلة. هي خطوة صغيرة تسهّل يومك، وتخلّي جزء من كل مشوار يروح للخير.",
  primaryLabel: "اطلب مشوارك",
  charity: 25,
  homeIntroHeading: "المشوار يصير أحلى لمن نتعاون.",
  homeIntroText: "نعرف زحمة المدن، ونعرف شكد تفرق وياك توصيلة مرتّبة وسهلة. لهذا سوّينا عون: خدمة نقل قريبة من الناس، تحترم وقتك وتفكّر بغيرك همّين.",
  homeImpactHeading: "من أرباح عون ترجع للمجتمع.",
  homeImpactText: "نؤمن إن النجاح الحقيقي هو الخير اللي يوصل للناس. نخصص ربع أرباحنا لدعم مبادرات خيرية، لأن كل واحد منّا يگدر يكون عون لغيره.",
  homeStepsHeading: "ثلاث خطوات، وتوصل بالسلامة.",
  homeStepsIntro: "كلشي واضح من البداية. لا تعقيد، ولا مفاجآت.",
  stepOneTitle: "حدد وجهتك",
  stepOneDescription: "افتح التطبيق واكتب وين تريد تروح.",
  stepTwoTitle: "اختار مشوارك",
  stepTwoDescription: "شوف تفاصيل المشوار قبل لا تأكد الطلب.",
  stepThreeTitle: "وصل براحة",
  stepThreeDescription: "استمتع بمشوار مرتب، وخيرك يوصل ويّاه.",
  homeCtaHeading: "يلا، خلّينا نوصّلك.",
  homeCtaText: "عون أقرب مما تتوقع. حمّل التطبيق وخلي مشوارك الجاي علينا.",
  aboutHeading: "إحنا نؤمن إن الطريق يجمعنا.",
  aboutIntro: "عون بدت من فكرة بسيطة: ليش ما يكون كل مشوار فرصة نعين بيها بعض؟",
  aboutStory1: "«عون» كلمة قريبة من القلب، ومعناها حاضر بحياتنا كل يوم. نعين بعض بالوقت الصعب، ونوقف يم بعض بالمشاوير الصغيرة قبل الكبيرة.",
  aboutStory2: "لهذا بنينا خدمة توصيل تهتم بالتفاصيل اللي تفرق: وضوح، احترام، وتجربة تخليك مرتاح من أول طلب لحد ما توصل.",
  aboutPrincipleOneTitle: "قريبين من الناس",
  aboutPrincipleOneText: "نسمع لاحتياج أهلنا ونصمم خدمتنا على واقع يومهم.",
  aboutPrincipleTwoTitle: "واضحين بكل خطوة",
  aboutPrincipleTwoText: "معلوماتك ومشوارك لازم يكونون واضحين من البداية.",
  aboutPrincipleThreeTitle: "الخير جزء من الرحلة",
  aboutPrincipleThreeText: "مو حملة موسمية؛ ٢٥٪ من أرباحنا مخصصة للعمل الخيري.",
  aboutImpactHeading: "ربع أرباحنا يرجع لأهلنا.",
  aboutImpactText: "نخصص ٢٥٪ من الأرباح للعمل الخيري، ونسعى إن أثر عون يكون أكبر من الطريق اللي نمشيه. مساهمة صغيرة من كل مشوار، تصنع فرق حقيقي لما نتشاركها.",
  contactHeading: "خلّينا نحچي.",
  contactIntro: "عندك سؤال، استفسار، أو فكرة؟ اكتب إلنا ونرجعلك بأقرب وقت.",
  contactAsideHeading: "الكلام الطيب يبدي بالتواصل.",
  contactAsideText: "ما عدنا رقم رسمي أو حسابات معلنة حالياً. نحب نخلي قنوات التواصل واضحة وما نوهمك ببيانات غير مؤكدة.",
  appsHeading: "مشوارك بلمسة.",
  appsIntro: "تطبيق عون يخلي طلب مشوارك أسهل. اختار التطبيق المناسب إلك، وخلي الباقي علينا.",
  riderDescription: "اطلب مشوارك، تابع طريقك، ووصل براحة بال.",
  driverDescription: "انضم لعائلة عون، وخلّي شغلك يوصل خير للناس.",
  feedbackHeading: "نسمعلك، ونتحسّن.",
  feedbackIntro: "إذا صار شي ما عجبك، أو عندك اقتراح يخلي عون أحسن، احچيلنا بصراحة.",
  contactEmail: "",
  contactPhone: "",
  facebookUrl: "",
  instagramUrl: "",
  xUrl: "",
  telegramUrl: "",
  appIconUrl: "",
  riderUrl: "",
  driverUrl: "",
  additionalApps: [],
  themeOlive: "#344632",
  themeLime: "#d9e5a5",
  themePaper: "#f4f2e9",
  footerCopy: "مشوارك ويانه، وخيرك يوصل لغيرك.",
};

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".svg": "image/svg+xml",
};
const publicRootFiles = new Set([
  "about.html",
  "admin.html",
  "admin-login.html",
  "app.js",
  "apps.html",
  "contact.html",
  "feedback.html",
  "index.html",
  "styles.css",
]);

mkdirSync(dataDir, { recursive: true, mode: 0o700 });
if (!existsSync(settingsFile)) writeFileSync(settingsFile, JSON.stringify(defaults, null, 2), { mode: 0o600 });
if (!existsSync(historyFile)) writeFileSync(historyFile, "[]", { mode: 0o600 });
if (!existsSync(auditFile)) writeFileSync(auditFile, "", { mode: 0o600 });

function appFileExtension(fileName) {
  const lowerName = fileName.toLowerCase();
  return lowerName.endsWith(".tar.gz") ? ".tar.gz" : extname(lowerName);
}

function storedUploadPath(url) {
  if (typeof url !== "string") return null;
  const match = /^\/public\/downloads\/([a-f0-9]{32})(\.[a-z0-9.]+)$/i.exec(url);
  if (!match) return null;
  const extension = match[2].toLowerCase();
  if (!Object.values(appPlatformExtensions).some((extensions) => extensions.has(extension))) return null;
  return resolve(appUploadsDir, `${match[1]}${extension}`);
}

function appDownloadUrls(apps) {
  if (!Array.isArray(apps)) return new Set();
  return new Set(apps.flatMap((app) =>
    Object.values(app?.downloads || {}).map((download) => download?.url).filter((url) => storedUploadPath(url)),
  ));
}

function readSettings() {
  const saved = JSON.parse(readFileSync(settingsFile, "utf8"));
  return { ...defaults, ...saved };
}

function readSettingsHistory() {
  return JSON.parse(readFileSync(historyFile, "utf8"));
}

function readDraftSettings() {
  if (!existsSync(draftFile)) return readSettings();
  return { ...defaults, ...JSON.parse(readFileSync(draftFile, "utf8")) };
}

function referencedAppUploads() {
  const settings = [readSettings()];
  if (existsSync(draftFile)) settings.push(readDraftSettings());
  settings.push(...readSettingsHistory().map((entry) => entry.settings));
  return new Set(settings.flatMap((item) => [...appDownloadUrls(item.additionalApps)]));
}

function cleanupOrphanAppUploads() {
  if (!existsSync(appUploadsDir)) return;
  const referenced = referencedAppUploads();
  for (const fileName of readdirSync(appUploadsDir)) {
    const url = `/public/downloads/${fileName}`;
    if (!storedUploadPath(url) || referenced.has(url)) continue;
    unlinkSync(resolve(appUploadsDir, fileName));
  }
}

function discardAppUpload(filePath) {
  if (!existsSync(filePath)) return true;
  try {
    unlinkSync(filePath);
    return true;
  } catch (error) {
    console.error("Unable to remove a partial app upload:", error);
    return false;
  }
}

cleanupOrphanAppUploads();

function audit(event, req, details = {}) {
  const entry = {
    at: new Date().toISOString(),
    event,
    ip: req.socket.remoteAddress || "unknown",
    username: details.username || "",
    details: details.details || "",
  };
  appendFileSync(auditFile, `${JSON.stringify(entry)}\n`, { encoding: "utf8", mode: 0o600 });
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "")
      .split(";")
      .map((part) => part.trim().split("="))
      .filter(([key, value]) => key && value)
      .map(([key, ...value]) => [key, decodeURIComponent(value.join("="))]),
  );
}

function getSession(req) {
  const token = parseCookies(req).aon_admin;
  const session = token && sessions.get(token);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  session.expiresAt = Date.now() + sessionTtl;
  return { token, ...session };
}

function isSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function cleanupCaptchaChallenges() {
  const now = Date.now();
  for (const [id, challenge] of captchaChallenges) {
    if (challenge.expiresAt < now) captchaChallenges.delete(id);
  }
}

function cleanupCaptchaRequests() {
  const now = Date.now();
  for (const [ip, record] of captchaRequests) {
    if (record.resetAt < now) captchaRequests.delete(ip);
  }
}

function captchaSvg(answer) {
  const width = 168;
  const height = 64;
  const palette = ["#344632", "#5c6b4f", "#8a6d3b", "#3f5a45", "#6b7a4f"];
  const pick = (items) => items[randomInt(items.length)];
  const noise = [];
  for (let index = 0; index < 5; index += 1) {
    noise.push(`<line x1="${randomInt(0, width)}" y1="${randomInt(0, height)}" x2="${randomInt(0, width)}" y2="${randomInt(0, height)}" stroke="${pick(palette)}" stroke-width="1" opacity="0.22" />`);
  }
  for (let index = 0; index < 26; index += 1) {
    noise.push(`<circle cx="${randomInt(0, width)}" cy="${randomInt(0, height)}" r="${randomInt(1, 3)}" fill="${pick(palette)}" opacity="0.16" />`);
  }
  const chars = answer.split("").map((char, index) => {
    const x = 24 + index * 26 + randomInt(-4, 5);
    const y = 43 + randomInt(-6, 7);
    const rotate = randomInt(-18, 19);
    const fontSize = randomInt(30, 39);
    return `<text x="${x}" y="${y}" font-size="${fontSize}" font-family="Arial, sans-serif" font-weight="700" fill="${pick(palette)}" transform="rotate(${rotate} ${x} ${y})">${char}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#f7f5ec" />${noise.join("")}${chars}</svg>`;
}

function createCaptcha(req) {
  const ip = req.socket.remoteAddress || "unknown";
  const now = Date.now();
  cleanupCaptchaChallenges();
  cleanupCaptchaRequests();
  const record = captchaRequests.get(ip);
  if (record && record.resetAt > now && record.count >= maxCaptchaRequests) return null;
  const attempts = record && record.resetAt > now
    ? { count: record.count + 1, resetAt: record.resetAt }
    : { count: 1, resetAt: now + rateWindow };
  captchaRequests.set(ip, attempts);
  if (captchaChallenges.size >= maxCaptchaChallenges) return null;
  const answer = Array.from({ length: 5 }, () => captchaAlphabet[randomInt(captchaAlphabet.length)]).join("");
  const id = randomBytes(16).toString("hex");
  captchaChallenges.set(id, { answer, expiresAt: now + captchaTtl });
  return {
    id,
    image: `data:image/svg+xml;base64,${Buffer.from(captchaSvg(answer)).toString("base64")}`,
  };
}

function verifyCaptcha(id, answer) {
  cleanupCaptchaChallenges();
  const challenge = typeof id === "string" ? captchaChallenges.get(id) : null;
  if (challenge) captchaChallenges.delete(id);
  if (!challenge || challenge.expiresAt < Date.now()) return false;
  const submitted = typeof answer === "string" ? answer.trim().toUpperCase() : "";
  return submitted === challenge.answer;
}

async function readBody(req, maxBytes = 16_384) {
  let body = "";
  let bytes = 0;
  for await (const chunk of req) {
    bytes += Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(chunk);
    if (bytes > maxBytes) throw new Error("Request body is too large.");
    body += chunk;
  }
  return body ? JSON.parse(body) : {};
}

function validUrl(value) {
  if (!value) return true;
  try {
    return ["https:", "http:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

function validateAdditionalApps(value) {
  if (!Array.isArray(value) || value.length > 40) return null;
  const ids = new Set();
  const urls = new Set();
  const apps = [];
  for (const app of value) {
    if (!app || typeof app !== "object" || Array.isArray(app)) return null;
    const id = typeof app.id === "string" ? app.id.trim() : "";
    const name = typeof app.name === "string" ? app.name.trim() : "";
    const description = typeof app.description === "string" ? app.description.trim() : "";
    if (!/^[a-z0-9-]{1,64}$/i.test(id) || ids.has(id) || !name || name.length > 100 || description.length > 800) return null;
    if (!app.downloads || typeof app.downloads !== "object" || Array.isArray(app.downloads)) return null;
    const downloads = {};
    for (const [platform, download] of Object.entries(app.downloads)) {
      const allowedExtensions = appPlatformExtensions[platform];
      if (!allowedExtensions || !download || typeof download !== "object" || Array.isArray(download)) return null;
      const filename = typeof download.filename === "string" ? download.filename.trim() : "";
      const extension = appFileExtension(filename);
      const url = typeof download.url === "string" ? download.url : "";
      const filePath = storedUploadPath(url);
      const size = Number(download.size);
      if (
        !filename ||
        filename.length > 200 ||
        /[\\/\u0000-\u001f]/.test(filename) ||
        !allowedExtensions.has(extension) ||
        !filePath ||
        !url.toLowerCase().endsWith(extension) ||
        !Number.isInteger(size) ||
        size < 1 ||
        size > maxAppFileBytes ||
        !existsSync(filePath) ||
        !statSync(filePath).isFile() ||
        statSync(filePath).size !== size ||
        urls.has(url)
      ) return null;
      urls.add(url);
      downloads[platform] = { url, filename, size };
    }
    if (Object.keys(downloads).length === 0) return null;
    ids.add(id);
    apps.push({ id, name, description, downloads });
  }
  return apps;
}

function validateSettings(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const next = { ...defaults };
  for (const [key, fallback] of Object.entries(defaults)) {
    const value = input[key];
    if (key === "additionalApps") {
      if (value === undefined) {
        next[key] = readSettings().additionalApps;
      } else {
        const apps = validateAdditionalApps(value);
        if (!apps) return null;
        next[key] = apps;
      }
      continue;
    }
    if (typeof fallback === "number") {
      if (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 100) return null;
      next[key] = Number(value);
    } else {
      if (typeof value !== "string" || value.length > 2000) return null;
      next[key] = value.trim();
    }
  }
  for (const key of ["facebookUrl", "instagramUrl", "xUrl", "telegramUrl", "appIconUrl", "riderUrl", "driverUrl"]) {
    if (!validUrl(next[key])) return null;
  }
  if (next.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.contactEmail)) return null;
  if (next.contactPhone && !/^[+0-9 ()-]{5,25}$/.test(next.contactPhone)) return null;
  for (const key of ["themeOlive", "themeLime", "themePaper"]) {
    if (!/^#[0-9a-f]{6}$/i.test(next[key])) return null;
  }
  return next;
}

function uploadError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function receiveAppUpload(req, filePath) {
  return new Promise((resolveUpload, rejectUpload) => {
    let size = 0;
    let settled = false;
    const output = createWriteStream(filePath, { flags: "wx", mode: 0o644 });
    const removeListeners = () => {
      req.removeListener("data", onData);
      req.removeListener("end", onEnd);
      req.removeListener("aborted", onAborted);
      req.removeListener("error", onRequestError);
      output.removeListener("finish", onFinish);
      output.removeListener("error", onOutputError);
    };
    const fail = (error) => {
      if (settled) return;
      settled = true;
      removeListeners();
      const rejectAfterClose = () => {
        if (!req.destroyed) req.resume();
        rejectUpload(error);
      };
      if (output.closed) {
        rejectAfterClose();
      } else {
        output.once("close", rejectAfterClose);
        output.destroy();
      }
    };
    const onData = (chunk) => {
      size += chunk.length;
      if (size > maxAppFileBytes) {
        fail(uploadError(413, "حجم الملف يتجاوز الحد المسموح (250 ميغابايت)."));
        return;
      }
      if (!output.write(chunk)) {
        req.pause();
        output.once("drain", () => req.resume());
      }
    };
    const onEnd = () => output.end();
    const onAborted = () => fail(uploadError(400, "انقطع الاتصال أثناء رفع الملف."));
    const onRequestError = (error) => fail(uploadError(400, error.message));
    const onFinish = () => {
      if (settled) return;
      settled = true;
      removeListeners();
      if (output.closed) {
        resolveUpload(size);
      } else {
        output.once("close", () => resolveUpload(size));
      }
    };
    const onOutputError = (error) => fail(error);
    req.on("data", onData);
    req.once("end", onEnd);
    req.once("aborted", onAborted);
    req.once("error", onRequestError);
    output.once("finish", onFinish);
    output.once("error", onOutputError);
  });
}

async function handleAppUpload(req, res, url, session) {
  const platform = url.searchParams.get("platform") || "";
  const fileName = (url.searchParams.get("filename") || "").trim();
  const allowedExtensions = appPlatformExtensions[platform];
  const extension = appFileExtension(fileName);
  if (
    !allowedExtensions ||
    !fileName ||
    fileName.length > 200 ||
    /[\\/\u0000-\u001f]/.test(fileName) ||
    !allowedExtensions.has(extension)
  ) {
    req.resume();
    return sendJson(res, 400, { error: "اسم الملف أو المنصة غير مدعوم." });
  }
  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > maxAppFileBytes) {
    req.resume();
    return sendJson(res, 413, { error: "حجم الملف يتجاوز الحد المسموح (250 ميغابايت)." });
  }
  if (req.headers["content-type"] !== "application/octet-stream") {
    req.resume();
    return sendJson(res, 415, { error: "نوع الملف المرسل غير مدعوم." });
  }

  const storedName = `${randomBytes(16).toString("hex")}${extension}`;
  const downloadUrl = `/public/downloads/${storedName}`;
  const filePath = resolve(appUploadsDir, storedName);
  try {
    mkdirSync(appUploadsDir, { recursive: true, mode: 0o755 });
    const size = await receiveAppUpload(req, filePath);
    if (size === 0) {
      if (!discardAppUpload(filePath)) {
        return sendJson(res, 500, { error: "الملف المرفوع فارغ وتعذر حذفه." });
      }
      return sendJson(res, 400, { error: "الملف المرفوع فارغ." });
    }
    audit("app.uploaded", req, { username: session.username, details: `${platform}:${fileName}` });
    return sendJson(res, 201, { url: downloadUrl, filename: fileName, size });
  } catch (error) {
    discardAppUpload(filePath);
    if (res.destroyed) return;
    const status = error.status || 500;
    return sendJson(res, status, {
      error: status === 413 || status === 400 ? error.message : "تعذر حفظ الملف المرفوع.",
    });
  }
}

function handleApi(req, res, url) {
  if (url.pathname === "/api/settings" && req.method === "GET") {
    return sendJson(res, 200, readSettings());
  }

  if (url.pathname === "/api/captcha" && req.method === "GET") {
    const captcha = createCaptcha(req);
    if (!captcha) {
      audit("captcha.rate_limited", req);
      return sendJson(res, 429, { error: "Too many captcha requests. Try again later." });
    }
    return sendJson(res, 200, captcha);
  }

  if (url.pathname === "/api/login" && req.method === "POST") {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Request origin not allowed." });
    const ip = req.socket.remoteAddress || "unknown";
    const record = loginAttempts.get(ip);
    if (record && record.resetAt > Date.now() && record.count >= maxAttempts) {
      audit("login.rate_limited", req);
      return sendJson(res, 429, { error: "Too many login attempts. Try again in 15 minutes." }, {
        "Retry-After": String(Math.ceil((record.resetAt - Date.now()) / 1000)),
      });
    }
    return readBody(req).then((body) => {
      const submittedUser = typeof body.username === "string" ? body.username.slice(0, 100) : "";
      const submittedPassword = typeof body.password === "string" ? body.password : "";
      if (!verifyCaptcha(body.captchaId, body.captcha)) {
        audit("login.captcha_failed", req, { username: submittedUser });
        return sendJson(res, 400, { error: "Invalid or expired captcha. Please try again." });
      }
      const candidate = scryptSync(submittedPassword.slice(0, 256), salt, 64);
      const valid = submittedPassword.length <= 256 && submittedUser === username && timingSafeEqual(candidate, passwordHash);
      if (!valid) {
        const attempts = record && record.resetAt > Date.now()
          ? { count: record.count + 1, resetAt: record.resetAt }
          : { count: 1, resetAt: Date.now() + rateWindow };
        loginAttempts.set(ip, attempts);
        audit("login.failed", req, { username: submittedUser });
        return sendJson(res, 401, { error: "Invalid username or password." });
      }
      loginAttempts.delete(ip);
      const token = randomBytes(32).toString("hex");
      sessions.set(token, { username, expiresAt: Date.now() + sessionTtl });
      audit("login.succeeded", req, { username });
      const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
      return sendJson(res, 200, { username }, {
        "Set-Cookie": `aon_admin=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${sessionTtl / 1000}${secure}`,
      });
    }).catch((error) => sendJson(res, 400, { error: error.message === "Request body is too large." ? error.message : "Invalid request body." }));
  }

  if (url.pathname === "/api/logout" && req.method === "POST") {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Request origin not allowed." });
    const session = getSession(req);
    if (session) {
      sessions.delete(session.token);
      audit("logout", req, { username: session.username });
    }
    return sendJson(res, 200, { ok: true }, {
      "Set-Cookie": "aon_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0",
    });
  }

  if (url.pathname === "/api/session" && req.method === "GET") {
    const session = getSession(req);
    return sendJson(res, 200, session ? { authenticated: true, username: session.username } : { authenticated: false });
  }

  if (url.pathname.startsWith("/api/admin/")) {
    if (!isSameOrigin(req)) return sendJson(res, 403, { error: "Request origin not allowed." });
    const session = getSession(req);
    if (!session) return sendJson(res, 401, { error: "Please sign in again." });

    if (url.pathname === "/api/admin/draft" && req.method === "GET") {
      return sendJson(res, 200, readDraftSettings());
    }

    if (url.pathname === "/api/admin/draft" && req.method === "PUT") {
      return readBody(req, 512_000).then((body) => {
        const validated = validateSettings(body);
        if (!validated) return sendJson(res, 400, { error: "Settings contain invalid values." });
        try {
          writeFileSync(draftFile, JSON.stringify(validated, null, 2), { encoding: "utf8", mode: 0o600 });
          cleanupOrphanAppUploads();
          audit("settings.draft_saved", req, { username: session.username });
          return sendJson(res, 200, validated);
        } catch (error) {
          console.error("Unable to save admin draft:", error);
          return sendJson(res, 500, { error: "تعذر حفظ المسودة بالكامل. أعد تحميل اللوحة للتحقق من حالتها." });
        }
      }).catch((error) => {
        const status = error.message === "Request body is too large." || error instanceof SyntaxError ? 400 : 500;
        if (status === 500) console.error("Unable to read admin draft:", error);
        return sendJson(res, status, status === 400 ? { error: "Invalid request body." } : { error: "تعذر قراءة المسودة." });
      });
    }

    if (url.pathname === "/api/admin/publish" && req.method === "POST") {
      let published = false;
      try {
        const previousSettings = readSettings();
        const draftSettings = validateSettings(readDraftSettings());
        if (!draftSettings) return sendJson(res, 409, { error: "The saved draft is invalid." });
        if (JSON.stringify(previousSettings) === JSON.stringify(draftSettings)) {
          return sendJson(res, 409, { error: "There are no draft changes to publish." });
        }
        const history = readSettingsHistory();
        history.unshift({
          id: randomBytes(12).toString("hex"),
          createdAt: new Date().toISOString(),
          username: session.username,
          settings: previousSettings,
        });
        writeFileSync(historyFile, JSON.stringify(history.slice(0, 20), null, 2), { encoding: "utf8", mode: 0o600 });
        writeFileSync(settingsFile, JSON.stringify(draftSettings, null, 2), { encoding: "utf8", mode: 0o600 });
        published = true;
        if (existsSync(draftFile)) unlinkSync(draftFile);
        cleanupOrphanAppUploads();
        audit("settings.published", req, { username: session.username });
        return sendJson(res, 200, draftSettings);
      } catch (error) {
        console.error("Unable to publish site settings:", error);
        return sendJson(res, 500, {
          error: published
            ? "تم نشر التغييرات، لكن تعذر إكمال تنظيف الملفات أو سجل النشاط. أعد تحميل اللوحة."
            : "تعذر نشر التغييرات. بقيت الإعدادات الحالية منشورة.",
        });
      }
    }

    if (url.pathname === "/api/admin/history" && req.method === "GET") {
      return sendJson(res, 200, readSettingsHistory().map(({ id, createdAt, username: editor }) => ({
        id,
        createdAt,
        username: editor,
      })));
    }

    if (url.pathname === "/api/admin/restore" && req.method === "POST") {
      return readBody(req).then((body) => {
        const entry = readSettingsHistory().find((item) => item.id === body.id);
        if (!entry) return sendJson(res, 404, { error: "The selected revision was not found." });
        const restored = validateSettings(entry.settings);
        if (!restored) return sendJson(res, 409, { error: "The selected revision is no longer valid." });
        writeFileSync(draftFile, JSON.stringify(restored, null, 2), { encoding: "utf8", mode: 0o600 });
        audit("settings.restored", req, { username: session.username });
        return sendJson(res, 200, restored);
      }).catch((error) => {
        const status = error.message === "Request body is too large." || error instanceof SyntaxError ? 400 : 500;
        if (status === 500) console.error("Unable to restore admin revision:", error);
        return sendJson(res, status, status === 400 ? { error: "Invalid request body." } : { error: "تعذر استعادة النسخة." });
      });
    }

    if (url.pathname === "/api/admin/apps/upload" && req.method === "POST") {
      return handleAppUpload(req, res, url, session);
    }

    if (url.pathname === "/api/admin/apps/upload" && req.method === "DELETE") {
      const uploadUrl = url.searchParams.get("url") || "";
      const filePath = storedUploadPath(uploadUrl);
      if (!filePath) return sendJson(res, 400, { error: "مسار الملف غير صالح." });
      if (referencedAppUploads().has(uploadUrl)) {
        return sendJson(res, 409, { error: "لا يمكن حذف ملف مستخدم في المسودة أو في نسخة منشورة محفوظة." });
      }
      if (!existsSync(filePath)) return sendJson(res, 404, { error: "الملف غير موجود." });
      if (!discardAppUpload(filePath)) {
        return sendJson(res, 500, { error: "تعذر حذف ملف التطبيق." });
      }
      try {
        cleanupOrphanAppUploads();
      } catch (error) {
        console.error("Unable to clean unused app uploads:", error);
        return sendJson(res, 500, { error: "حُذف الملف، لكن تعذر تنظيف الملفات القديمة." });
      }
      audit("app.upload_removed", req, { username: session.username });
      return sendJson(res, 200, { ok: true });
    }

    if (url.pathname === "/api/admin/audit" && req.method === "GET") {
      const lines = readFileSync(auditFile, "utf8").split(/\r?\n/).filter(Boolean).slice(-100).reverse();
      return sendJson(res, 200, lines.map((line) => JSON.parse(line)));
    }
  }
  return sendJson(res, 404, { error: "Not found." });
}

const server = createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (url.pathname.startsWith("/api/")) return handleApi(req, res, url);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    return res.end();
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    return res.end();
  }
  const requested = pathname === "/" ? "/index.html" : pathname;
  const file = resolve(root, `.${requested}`);
  const allowedRootFile = file.startsWith(`${root}${sep}`) && publicRootFiles.has(file.slice(root.length + 1));
  const publicAsset = file.startsWith(`${publicDir}${sep}`);
  if ((!allowedRootFile && !publicAsset) || !existsSync(file)) {
    res.writeHead(404);
    return res.end("Not found");
  }
  let actualFile;
  try {
    actualFile = realpathSync(file);
    if (!actualFile.startsWith(`${root}${sep}`) || !statSync(actualFile).isFile()) throw new Error("Not a public file.");
  } catch {
    res.writeHead(404);
    return res.end("Not found");
  }
  res.writeHead(200, {
    "Content-Type": mimeTypes[extname(actualFile)] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
  });
  if (req.method === "HEAD") return res.end();
  createReadStream(actualFile).pipe(res);
});

server.listen(Number(process.env.PORT) || 3000, process.env.HOST || "0.0.0.0", () => {
  console.log(`Aon website running on http://localhost:${Number(process.env.PORT) || 3000}`);
  if (!process.env.ADMIN_PASSWORD) {
    console.warn("Using the initial admin password. Set ADMIN_PASSWORD before public deployment.");
  }
});

process.on("SIGINT", () => server.close(() => process.exit(0)));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
