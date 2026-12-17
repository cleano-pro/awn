(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const page = document.body.dataset.page;
  const settingsDefaults = {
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
  const english = {
    "تجاوز إلى المحتوى": "Skip to content",
    "عَون": "Aon",
    "عون": "Aon",
    "مشوارك ويانه": "Your ride, with us",
    "مشوارك ويانه، وخيرك يوصل لغيرك.": "Your ride with us, and your kindness reaches others.",
    "إدارة الموقع": "Site administration",
    "رمز التحقق": "Verification code",
    "اكتب الرمز": "Enter the code",
    "تحديث رمز التحقق": "Refresh verification code",
    "القائمة": "Menu",
    "عن عون": "About Aon",
    "تواصل ويانه": "Contact",
    "الشكاوى والمقترحات": "Feedback",
    "تطبيقاتنا": "Our apps",
    "نزّل التطبيق": "Get the app",
    "من أهلنا، لأهلنا": "From our people, for our people",
    "مشوارك ويانه.": "Your ride with us.",
    "وخيرك يوصل لغيرك.": "And your kindness reaches others.",
    "عون مو بس توصيلة. هي خطوة صغيرة تسهّل يومك، وتخلّي جزء من كل مشوار يروح للخير.": "Aon is more than a ride. It makes your day easier and turns every trip into an opportunity to give back.",
    "اطلب مشوارك": "Book a ride",
    "تعرّف على عون": "Discover Aon",
    "من أرباحنا": "of our profits",
    "للعمل": "goes to",
    "الخيري": "charitable causes",
    "للعمل الخيري": "to charitable causes",
    "كل مشوار يترك أثر": "Every ride makes a difference",
    "عون لكل العراق": "Aon for all of Iraq",
    "مشوار آمن، ونيّة خير": "A safe ride, with good intentions",
    "01 / 03": "01 / 03",
    "ليش عون؟": "Why Aon?",
    "المشوار يصير": "Every ride gets",
    "أحلى ": "better ",
    "أحلى": "better",
    "لمن نتعاون.": "when we help each other.",
    "نعرف زحمة المدن، ونعرف شكد تفرق وياك توصيلة مرتّبة وسهلة. لهذا سوّينا عون: خدمة نقل قريبة من الناس، تحترم وقتك وتفكّر بغيرك همّين.": "We know city traffic and how much a smooth, dependable ride matters. That's why we built Aon: a local ride service that respects your time and gives back.",
    "حكاية عون": "Our story",
    "مشوارك يسوي فرق": "Your ride makes a difference",
    "من أرباح عون": "of Aon's profits",
    "ترجع للمجتمع.": "go back to the community.",
    "نؤمن إن النجاح الحقيقي هو الخير اللي يوصل للناس. نخصص ربع أرباحنا لدعم مبادرات خيرية، لأن كل واحد منّا يگدر يكون عون لغيره.": "We believe success means bringing good to people. We dedicate a quarter of our profits to charitable initiatives—because we can all support one another.",
    "اعرف أكثر عن الأثر": "Learn about our impact",
    "الخير مو وعد بعيد.": "Good is not a distant promise.",
    "هو جزء من كل مشوار.": "It's part of every ride.",
    "عون للعراق": "Aon for Iraq",
    "بكل بساطة": "It's simple",
    "ثلاث خطوات،": "Three steps,",
    "وتوصل بالسلامة.": "and you arrive safely.",
    "كلشي واضح من البداية. لا تعقيد، ولا مفاجآت.": "Everything is clear from the start. No hassle, no surprises.",
    "حدد وجهتك": "Set your destination",
    "افتح التطبيق واكتب وين تريد تروح.": "Open the app and enter where you'd like to go.",
    "اختار مشوارك": "Choose your ride",
    "شوف تفاصيل المشوار قبل لا تأكد الطلب.": "Review your ride details before confirming.",
    "وصل براحة": "Arrive comfortably",
    "استمتع بمشوار مرتب، وخيرك يوصل ويّاه.": "Enjoy a smooth trip, while your kindness goes further.",
    "بداية المشوار من هنا": "Your journey starts here",
    "يلا، خلّينا": "Let's get",
    "نوصّلك.": "you there.",
    "عون أقرب مما تتوقع. حمّل التطبيق وخلي مشوارك الجاي علينا.": "Aon is closer than you think. Get the app and let us take you on your next ride.",
    "حمّل تطبيق عون": "Get the Aon app",
    "لأن نعين": "Because we help",
    "بعض": "each other",
    "تواصل": "Contact",
    "ملاحظاتك": "Feedback",
    "حكايتنا": "Our story",
    "إحنا نؤمن": "We believe",
    "إن ": "that ",
    "الطريق يجمعنا.": "the road brings us together.",
    "إحنا نؤمن إن الطريق يجمعنا.": "We believe the road brings us together.",
    "عون بدت من فكرة بسيطة: ليش ما يكون كل مشوار فرصة نعين بيها بعض؟": "Aon began with a simple idea: what if every ride were a chance to help one another?",
    "من الفكرة للشارع": "From idea to the road",
    "اسمنا هو": "Our name is",
    "وعدنا.": "our promise.",
    "«عون» كلمة قريبة من القلب، ومعناها حاضر بحياتنا كل يوم. نعين بعض بالوقت الصعب، ونوقف يم بعض بالمشاوير الصغيرة قبل الكبيرة.": "“Aon” means support—a value close to our hearts and part of everyday life. We stand by one another in small moments and big ones.",
    "لهذا بنينا خدمة توصيل تهتم بالتفاصيل اللي تفرق: وضوح، احترام، وتجربة تخليك مرتاح من أول طلب لحد ما توصل.": "That's why we built a ride service around the details that matter: clarity, respect, and a reassuring experience from pickup to arrival.",
    "قريبين من الناس": "Close to our community",
    "نسمع لاحتياج أهلنا ونصمم خدمتنا على واقع يومهم.": "We listen to our community and shape our service around everyday needs.",
    "واضحين بكل خطوة": "Clear at every step",
    "معلوماتك ومشوارك لازم يكونون واضحين من البداية.": "Your ride and its details should be clear from the start.",
    "الخير جزء من الرحلة": "Giving is part of the journey",
    "مو حملة موسمية؛ ٢٥٪ من أرباحنا مخصصة للعمل الخيري.": "Giving is a lasting commitment: 25% of our profits support charitable causes.",
    "أثرنا ويّاكم": "Our impact, together",
    "ربع أرباحنا": "A quarter of our profits",
    "يرجع لأهلنا.": "goes back to our community.",
    "نخصص ٢٥٪ من الأرباح للعمل الخيري، ونسعى إن أثر عون يكون أكبر من الطريق اللي نمشيه. مساهمة صغيرة من كل مشوار، تصنع فرق حقيقي لما نتشاركها.": "We dedicate 25% of profits to charitable causes. A small contribution from every ride can make a real difference when we share it.",
    "شاركنا فكرتك": "Share your idea",
    "كل مشوار له وجهة.": "Every ride has a destination.",
    "وكل خير له طريق.": "And every good deed has a path.",
    "عون مو بس اسم.": "Aon is more than a name.",
    "عون إحنا لبعض.": "We are here for one another.",
    "ابدأ مشوارك": "Start your journey",
    "إحنا نسمعلك": "We're listening",
    "خلّينا ": "Let's ",
    "نحچي.": "talk.",
    "خلّينا نحچي.": "Let's talk.",
    "عندك سؤال، استفسار، أو فكرة؟ اكتب إلنا ونرجعلك بأقرب وقت.": "Have a question, request, or idea? Send us a message and we'll get back to you soon.",
    "الكلام الطيب": "Good things",
    "يبدي ": "begin with ",
    "بالتواصل.": "a conversation.",
    "ما عدنا رقم رسمي أو حسابات معلنة حالياً. نحب نخلي قنوات التواصل واضحة وما نوهمك ببيانات غير مؤكدة.": "We don't have a confirmed phone number or social accounts yet. We'll only publish verified contact details here.",
    "استفسار عام": "General enquiries",
    "استخدم النموذج ويانه": "Use our contact form",
    "ملاحظات وشكاوى": "Feedback and complaints",
    "روح لصفحة الملاحظات": "Visit the feedback page",
    "روابط التواصل الرسمية تنضاف هنا من إدارة الموقع عند توفرها.": "Official contact links will appear here once they are available.",
    "اكتب إلنا مباشرة": "Write to us",
    "اسمك": "Your name",
    "شلون نناديك؟": "What should we call you?",
    "بريدك الإلكتروني": "Email address",
    "اختياري": "optional",
    "شنو تحب تحچيلنا؟": "Your message",
    "اكتب رسالتك هنا...": "Write your message here...",
    "إرسال الرسالة": "Send message",
    "هذه الصفحة غير متصلة بخادم بعد، لذلك لن تُرسل الرسالة.": "This form is not connected to a message service yet, so your message won't be sent.",
    "رأيك يفرق": "Your feedback matters",
    "نسمعلك،": "We listen,",
    "ونتحسّن.": "and keep improving.",
    "إذا صار شي ما عجبك، أو عندك اقتراح يخلي عون أحسن، احچيلنا بصراحة.": "If something didn't feel right or you have an idea to improve Aon, tell us.",
    "ملاحظات": "Feedback",
    "«كل ملاحظة فرصة": "“Every comment is a chance",
    "نسوي بيها": "to make",
    "نسوي بيها ": "to make ",
    "شي أحسن.": "things better.”",
    "صفحة الملاحظات غير متصلة بخادم بعد، لذلك لن تُرسل الملاحظة.": "Feedback is not connected to a submission service yet, so your message won't be sent.",
    "رسالتك خاصة": "Your message is private",
    "شاركنا رأيك براحتك": "Share your thoughts",
    "نموذج الملاحظات": "Feedback form",
    "نوع الملاحظة": "Feedback type",
    "اختار نوع الملاحظة": "Choose a feedback type",
    "شكوى": "Complaint",
    "اقتراح": "Suggestion",
    "تجربة حلوة": "Great experience",
    "شي ثاني": "Something else",
    "اسمك أو خليها بدون اسم": "Your name, or leave blank",
    "تفاصيل الملاحظة": "Your feedback",
    "كل التفاصيل تساعدنا نفهم...": "More detail helps us understand...",
    "إرسال الملاحظة": "Send feedback",
    "لن تُحفظ أو تُرسل الملاحظة حتى يتم ربط النموذج بخادم.": "Your feedback won't be saved or sent until this form is connected to a service.",
    "عون بكل مكان": "Aon, wherever you go",
    "طريقك،": "Your route,",
    "صار أوضح.": "made clearer.",
    "مشوارك": "Your ride",
    "بلمسة.": "with one tap.",
    "تطبيق عون يخلي طلب مشوارك أسهل. اختار التطبيق المناسب إلك، وخلي الباقي علينا.": "The Aon app makes booking a ride easy. Choose the app that suits you, and leave the rest to us.",
    "قريباً على متاجر التطبيقات": "Coming soon to app stores",
    "اختار تطبيقك": "Choose your app",
    "تطبيق الركّاب": "Rider app",
    "اطلب مشوارك، تابع طريقك، ووصل براحة بال.": "Book a ride, follow your route, and arrive with peace of mind.",
    "قريباً": "Coming soon",
    "تطبيق السائقين": "Driver app",
    "انضم لعائلة عون، وخلّي شغلك يوصل خير للناس.": "Join the Aon family and make your work a force for good.",
    "روابط التحميل قابلة للتحديث من لوحة الإدارة. الروابط الحالية غير مضافة بعد.": "Download links can be updated in the admin dashboard. No links have been added yet.",
    "تطبيقات مستقلة": "Independent apps",
    "أدوات وبرامج من خارج عون": "Tools and software beyond Aon",
    "تطبيقات مستقلة نشاركها وياكم، مع نسخ تناسب أجهزتكم.": "Independent apps we share with you, with versions for your devices.",
    "ماكو تطبيقات إضافية حالياً": "No additional apps yet",
    "راح تظهر هنا التطبيقات اللي تنضاف من لوحة الإدارة.": "Apps added from the admin panel will appear here.",
    "المنصات المدعومة": "Supported platforms",
    "ملفات iOS بصيغة IPA تحتاج إلى توقيع صالح حتى يمكن تثبيتها على الأجهزة.": "iOS IPA files must be validly signed before they can be installed.",
    "كل مشوار يترك أثر": "Every ride makes a difference",
    "من أرباحنا للعمل الخيري": "of profits go to charity",
    "كل ملاحظة فرصة": "Every comment is a chance",
    "نخلي عون أحسن": "to make Aon better",
    "هلا بيك بعون": "Welcome to Aon",
    "وين وجهتك؟": "Where are you headed?",
    "موقع الانطلاق": "Pickup location",
    "اختار وجهتك": "Choose your destination",
    "اطلب مشوار": "Book a ride",
    "العراق": "Iraq",
    "عون · العراق": "Aon · Iraq",
    "١": "1",
    "٢": "2",
    "٣": "3",
    "٪": "%",
    "عون، الرئيسية": "Aon home",
    "القائمة الرئيسية": "Main navigation",
    "من الفكرة للشارع": "From idea to the road",
    "اسمنا هو": "Our name is",
    "مشوارك بلمسة.": "Your ride, with one tap.",
    "بكل بساطة": "It's simple",
    "المشوار يصير أحلى لمن نتعاون.": "Every ride gets better when we help each other.",
    "من أرباح عون ترجع للمجتمع.": "Aon's profits go back to the community.",
    "ثلاث خطوات، وتوصل بالسلامة.": "Three steps, and you arrive safely.",
    "يلا، خلّينا نوصّلك.": "Let's get you there.",
    "© عون ٢٠٢٦ · العراق": "© Aon 2026 · Iraq",
    "قريبين من الناس": "Close to our community",
    "واضحين بكل خطوة": "Clear at every step",
    "الخير جزء من الرحلة": "Giving is part of the journey",
    "ربع أرباحنا يرجع لأهلنا.": "A quarter of our profits goes back to our community.",
    "الكلام الطيب يبدي بالتواصل.": "Good things begin with a conversation.",
    "نسمعلك، ونتحسّن.": "We listen, and keep improving.",
    "نسمع لاحتياج أهلنا ونصمم خدمتنا على واقع يومهم.": "We listen to our community and shape our service around everyday needs.",
    "معلوماتك ومشوارك لازم يكونون واضحين من البداية.": "Your ride and its details should be clear from the start.",
    "مو حملة موسمية؛ ٢٥٪ من أرباحنا مخصصة للعمل الخيري.": "Giving is a lasting commitment: 25% of our profits support charitable causes.",
    "اطلب مشوارك، تابع طريقك، ووصل براحة بال.": "Book a ride, follow your route, and arrive with peace of mind.",
    "انضم لعائلة عون، وخلّي شغلك يوصل خير للناس.": "Join the Aon family and make your work a force for good.",
    "على حساباتنا الرسمية": "on our official social accounts",
    "تطبيق": "app",
  };

  function setText(element, value) {
    if (!element) return;
    const fragment = document.createDocumentFragment();
    String(value).split("\n").forEach((line, index) => {
      if (index) fragment.append(document.createElement("br"));
      fragment.append(document.createTextNode(line));
    });
    element.replaceChildren(fragment);
  }

  function addSocialLinks(settings, pageRoot) {
    const entries = [
      ["Facebook", settings.facebookUrl, "facebook"],
      ["Instagram", settings.instagramUrl, "instagram"],
      ["X", settings.xUrl, "x"],
      ["Telegram", settings.telegramUrl, "telegram"],
    ];
    const iconPaths = {
      facebook: '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
      instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.2" cy="6.8" r="1.3" fill="currentColor"/>',
      x: '<path d="M18.9 2h3.3l-7.2 8.2 8.5 11.2h-6.7l-5.3-7-6.1 7H2l7.7-8.8L1.7 2h6.9l4.8 6.4zM17.7 19.4h1.8L7.8 3.9H5.9z"/>',
      telegram: '<path d="M21.8 4.2 18.5 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L5.9 13.5 1 12c-1.1-.3-1.1-1 .2-1.5L20.3 3c.9-.3 1.7.2 1.5 1.2Z"/>',
    };
    if (!pageRoot) return;
    let nav = $(".social-links", pageRoot);
    if (nav) nav.replaceChildren();
    else nav = document.createElement("nav");
    nav.className = "social-links";
    nav.setAttribute("aria-label", "Social media");
    for (const [label, href, kind] of entries) {
      const pending = !href;
      const link = document.createElement(pending ? "span" : "a");
      if (!pending) {
        link.href = href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.className = `social-link social-${kind}${pending ? " is-pending" : ""}`;
      link.setAttribute("aria-label", pending ? `${label} — قريباً` : label);
      if (!pending) link.title = label;
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("focusable", "false");
      icon.innerHTML = iconPaths[kind];
      link.append(icon);
      nav.append(link);
    }
    if (!nav.isConnected) pageRoot.append(nav);
  }

  function formatFileSize(bytes) {
    if (!Number.isFinite(bytes) || bytes < 1) return "";
    const units = ["B", "KB", "MB", "GB"];
    let value = bytes;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
      value /= 1024;
      unitIndex += 1;
    }
    return `${value.toFixed(unitIndex ? 1 : 0)} ${units[unitIndex]}`;
  }

  function createPlatformIcon(platform) {
    const icons = {
      windows: '<path d="M2 5.2 10.4 4v7.5H2zm9.7-1.4L22 2.4v9.1h-10.3zM2 12.5h8.4V20L2 18.8zm9.7 0H22v9.1l-10.3-1.4z"/>',
      linux: '<path fill="#202820" d="M12 2.1c-3.1 0-5.3 2.3-5.3 5.9 0 1.1.2 2.1.5 3.1-.6.7-1.4 1.8-1.8 3.2-.3 1-.2 2.1.3 2.9l-1.4 2.3c-.5.8.1 1.7 1 1.7h3.1c1 .6 2.2.9 3.6.9s2.7-.3 3.6-.9h3.1c.9 0 1.5-.9 1-1.7l-1.4-2.3c.5-.8.6-1.9.3-2.9-.4-1.4-1.2-2.5-1.8-3.2.3-1 .5-2 .5-3.1 0-3.6-2.2-5.9-5.3-5.9Z"/><path fill="#fff" d="M8.2 12.1c.9.7 2.2 1.1 3.8 1.1s2.9-.4 3.8-1.1c.7 1.1 1.2 2.5 1.2 3.9 0 2.5-2.1 4.1-5 4.1s-5-1.6-5-4.1c0-1.4.5-2.8 1.2-3.9Z"/><path fill="#f3a32f" d="m9.3 7.8 2.7-2 2.7 2-2.7 1.8z"/>',
      android: '<path d="m6.2 4.2-1.4-2.4a.6.6 0 0 1 1-.6l1.5 2.5a9.5 9.5 0 0 1 9.4 0l1.5-2.5a.6.6 0 1 1 1 .6l-1.4 2.4a8.6 8.6 0 0 1 3.8 7H2.4a8.6 8.6 0 0 1 3.8-7ZM5 13h14v6.2a2 2 0 0 1-2 2h-1v1.2a1.5 1.5 0 0 1-3 0v-1.2h-2v1.2a1.5 1.5 0 0 1-3 0v-1.2H7a2 2 0 0 1-2-2Zm-2.5 0A1.5 1.5 0 0 1 4 14.5v3a1.5 1.5 0 0 1-3 0v-3A1.5 1.5 0 0 1 2.5 13Zm19 0a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-3 0v-3a1.5 1.5 0 0 1 1.5-1.5ZM8 7.4a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm8 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z"/>',
      ios: '<path d="M16.5 12.8c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.8-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-3-.8-1.6 0-3.1.9-3.9 2.3-1.7 2.9-.4 7.2 1.2 9.5.8 1.1 1.7 2.3 2.9 2.3 1.2-.1 1.6-.7 3-.7 1.4 0 1.8.7 3 .7 1.2 0 2-.9 2.8-2.2.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.6-1-2.6-4Zm-2.2-6.7c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.5 2.6-1.3Z"/>',
    };
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("platform-icon", `platform-icon-${platform}`);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.innerHTML = icons[platform];
    return svg;
  }

  function renderOtherApps(apps) {
    const section = $("#other-apps");
    const grid = $("#other-apps-grid");
    const supportedPlatforms = $("#other-apps-platforms");
    if (!section || !grid || !supportedPlatforms) return;
    const iosNote = $(".other-apps-note", section);
    const platforms = [
      ["windows", "Windows"],
      ["linux", "Linux"],
      ["android", "Android"],
      ["ios", "iOS"],
    ];
    supportedPlatforms.replaceChildren();
    for (const [platform, label] of platforms) {
      const badge = document.createElement("span");
      badge.className = "app-option-platform";
      const icon = createPlatformIcon(platform);
      const platformName = document.createElement("strong");
      platformName.textContent = label;
      badge.append(icon, platformName);
      supportedPlatforms.append(badge);
    }
    const entries = Array.isArray(apps) ? apps : [];
    grid.replaceChildren();
    for (const app of entries) {
      const card = document.createElement("article");
      card.className = "other-app-card";
      const icon = document.createElement("span");
      icon.className = "other-app-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = app.name.trim().slice(0, 1);
      const copy = document.createElement("div");
      copy.className = "other-app-copy";
      const heading = document.createElement("h3");
      heading.textContent = app.name;
      copy.append(heading);
      if (app.description) {
        const description = document.createElement("p");
        description.textContent = app.description;
        copy.append(description);
      }
      const downloads = document.createElement("div");
      downloads.className = "other-app-downloads";
      for (const [platform, label] of platforms) {
        const file = app.downloads?.[platform];
        if (!file) continue;
        const link = document.createElement("a");
        link.className = "other-app-download";
        link.href = file.url;
        link.download = file.filename;
        link.setAttribute("aria-label", `تنزيل ${app.name} لـ ${label}`);
        const icon = createPlatformIcon(platform);
        const platformName = document.createElement("strong");
        platformName.textContent = label;
        const fileName = document.createElement("span");
        fileName.textContent = [file.filename, formatFileSize(file.size)].filter(Boolean).join(" · ");
        const arrow = document.createElement("i");
        arrow.textContent = "↙";
        arrow.setAttribute("aria-hidden", "true");
        link.append(icon, platformName, fileName, arrow);
        downloads.append(link);
      }
      card.append(icon, copy, downloads);
      grid.append(card);
    }
    section.hidden = entries.length === 0;
    if (iosNote) iosNote.hidden = !entries.some((app) => app.downloads?.ios);
  }

  function applySettings(settings) {
    const merged = { ...settingsDefaults, ...settings };
    document.documentElement.style.setProperty("--olive", merged.themeOlive);
    document.documentElement.style.setProperty("--lime", merged.themeLime);
    document.documentElement.style.setProperty("--paper", merged.themePaper);
    $$("a.brand > span:last-child").forEach((brand) => {
      const small = $("small", brand);
      if (brand.firstChild?.nodeType === Node.TEXT_NODE) brand.firstChild.nodeValue = merged.brandName;
      if (small) small.textContent = merged.tagline;
    });
    $$("[data-copy='charity']").forEach((element) => {
      element.textContent = `${merged.charity}%`;
    });
    $$(".site-footer > p").forEach((element) => setText(element, merged.footerCopy));

    if (page === "home") {
      setText($(".hero-content h1"), merged.headline);
      setText($(".hero-intro"), merged.description);
      setText($(".intro-grid h2"), merged.homeIntroHeading);
      setText($(".intro-copy > p"), merged.homeIntroText);
      setText($(".impact-main h2"), merged.homeImpactHeading);
      setText($(".impact-main > div > p"), merged.homeImpactText);
      setText($(".steps-heading h2"), merged.homeStepsHeading);
      setText($(".steps-heading > p"), merged.homeStepsIntro);
      $$(".steps article").forEach((step, index) => {
        const number = ["One", "Two", "Three"][index];
        setText($("h3", step), merged[`step${number}Title`]);
        setText($("p", step), merged[`step${number}Description`]);
      });
      setText($(".cta-copy h2"), merged.homeCtaHeading);
      setText($(".cta-copy > p"), merged.homeCtaText);
      $$("[data-link='primary']").forEach((link) => {
        const arrow = $("span", link);
        link.textContent = merged.primaryLabel;
        if (arrow) {
          arrow.textContent = "↗";
          link.append(" ", arrow);
        }
      });
    }
    if (page === "about") {
      setText($(".page-hero-content h1"), merged.aboutHeading);
      setText($(".page-hero-content > p:last-child"), merged.aboutIntro);
      const story = $$(".story-grid > div p");
      setText(story[0], merged.aboutStory1);
      setText(story[1], merged.aboutStory2);
      $$(".principles article").forEach((article, index) => {
        const number = ["One", "Two", "Three"][index];
        setText($("h3", article), merged[`aboutPrinciple${number}Title`]);
        setText($("p", article), merged[`aboutPrinciple${number}Text`]);
      });
      setText($(".about-impact h2"), merged.aboutImpactHeading);
      setText($(".about-impact-grid div p"), merged.aboutImpactText);
      addSocialLinks(merged, $(".closing-line"));
    }
    if (page === "contact") {
      setText($(".subpage-heading h1"), merged.contactHeading);
      setText($(".subpage-heading > div > p:last-child"), merged.contactIntro);
      const aside = $(".contact-aside");
      setText($(".contact-aside h2"), merged.contactAsideHeading);
      const asideParagraph = $(".contact-aside > p");
      if (asideParagraph) setText(asideParagraph, merged.contactAsideText);
      const placeholder = $(".placeholder-note", aside);
      if (placeholder) {
        placeholder.textContent = merged.facebookUrl || merged.instagramUrl || merged.xUrl || merged.telegramUrl
          ? "تابع عون على حساباتنا الرسمية."
          : "روابط التواصل الرسمية تنضاف هنا من إدارة الموقع عند توفرها.";
      }
      let channels = $(".contact-channel-details", aside);
      if (!channels && (merged.contactEmail || merged.contactPhone)) {
        channels = document.createElement("div");
        channels.className = "contact-channel-details";
        aside.insertBefore(channels, placeholder);
      }
      if (channels) {
        channels.replaceChildren();
        for (const [label, value, protocol] of [
          ["Email", merged.contactEmail, "mailto:"],
          ["Phone", merged.contactPhone, "tel:"],
        ]) {
          if (!value) continue;
          const link = document.createElement("a");
          link.href = `${protocol}${value}`;
          link.textContent = value;
          link.setAttribute("aria-label", `${label}: ${value}`);
          channels.append(link);
        }
      }
      addSocialLinks(merged, aside);
    }
    if (page === "apps") {
      setText($(".apps-copy h1"), merged.appsHeading);
      setText($(".apps-copy > p:not(.eyebrow)"), merged.appsIntro);
      renderOtherApps(merged.additionalApps);
      const appDescriptions = $$(".app-option > p");
      setText(appDescriptions[0], merged.riderDescription);
      setText(appDescriptions[1], merged.driverDescription);
      for (const [key, selector] of [["riderUrl", "[data-link='rider']"], ["driverUrl", "[data-link='driver']"]]) {
        const link = $(selector);
        if (!link) continue;
        if (merged[key]) {
          link.href = merged[key];
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "↗";
          link.prepend(document.createTextNode("Download "));
        }
      }
    }
    if (page === "feedback") {
      setText($(".subpage-heading h1"), merged.feedbackHeading);
      setText($(".subpage-heading > div > p:last-child"), merged.feedbackIntro);
    }

    if (merged.appIconUrl) {
      for (const selector of ["link[rel='icon']", "link[rel='apple-touch-icon']"]) {
        let icon = $(selector);
        if (!icon) {
          icon = document.createElement("link");
          icon.rel = selector.includes("apple") ? "apple-touch-icon" : "icon";
          document.head.append(icon);
        }
        icon.href = merged.appIconUrl;
      }
      let socialImage = $("meta[property='og:image']");
      if (!socialImage) {
        socialImage = document.createElement("meta");
        socialImage.setAttribute("property", "og:image");
        document.head.append(socialImage);
      }
      socialImage.content = merged.appIconUrl;
    }
    return merged;
  }

  function applyLanguage(language) {
    const isEnglish = language === "en";
    document.documentElement.lang = isEnglish ? "en" : "ar";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    const titles = {
      home: ["عون | مشوارك ويانه", "Aon | Your ride, with us"],
      about: ["عن عون | عون", "About Aon | Aon"],
      contact: ["تواصل ويانه | عون", "Contact | Aon"],
      feedback: ["الشكاوى والمقترحات | عون", "Feedback | Aon"],
      apps: ["تطبيقاتنا | عون", "Our apps | Aon"],
    };
    if (titles[page]) document.title = titles[page][isEnglish ? 1 : 0];
    const translate = (root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const original = node.nodeValue.trim();
        const normalized = original.replace(/\s+/g, " ");
        if (normalized && Object.hasOwn(english, normalized)) {
          node.nodeValue = node.nodeValue.replace(original, isEnglish ? english[normalized] : node.__arabicText || original);
          if (isEnglish) node.__arabicText = original;
        } else if (!isEnglish && node.__arabicText) {
          node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), node.__arabicText);
        }
      }
    };
    if (page !== "admin") {
      translate(document.body);
      $$("input[placeholder], textarea[placeholder]").forEach((field) => {
        const translation = english[field.placeholder];
        if (translation) field.placeholder = isEnglish ? translation : field.dataset.arabicPlaceholder || field.placeholder;
      });
      $$("[aria-label]").forEach((element) => {
        const translation = english[element.getAttribute("aria-label")];
        if (translation) {
          if (isEnglish) element.dataset.arabicAriaLabel = element.getAttribute("aria-label");
          element.setAttribute("aria-label", isEnglish ? translation : element.dataset.arabicAriaLabel || element.getAttribute("aria-label"));
        }
      });
    }
    const toggle = $("#language-toggle");
    if (toggle) {
      toggle.textContent = isEnglish ? "العربية" : "English";
      toggle.setAttribute("aria-label", isEnglish ? "Switch to Arabic" : "Switch to English");
    }
  }

  function addLanguageToggle() {
    if (page === "admin") return;
    const header = $(".site-header");
    if (!header || $("#language-toggle")) return;
    const button = document.createElement("button");
    button.id = "language-toggle";
    button.className = "language-toggle";
    button.type = "button";
    button.addEventListener("click", () => {
      const next = localStorage.getItem("aon-language") === "en" ? "ar" : "en";
      localStorage.setItem("aon-language", next);
      location.reload();
    });
    const cta = $(".header-cta", header);
    header.insertBefore(button, cta);
  }

  async function fetchJson(url, options = {}) {
    const response = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 403 || response.status === 404) {
        return {};
      }
      throw new Error(body.error || `Request failed (${response.status}).`);
    }
    return body;
  }

  function startAdminLogin() {
    const form = $("#login-form");
    if (!form) return;
    const status = $(".form-status", form);
    const captchaImage = $("#captcha-image");
    const captchaId = $("#captcha-id");
    const captchaAnswer = $("#captcha-answer");
    const captchaRefresh = $("#captcha-refresh");
    const showCaptchaError = (error) => {
      status.textContent = error.message;
      status.classList.add("is-error");
    };
    const loadCaptcha = async () => {
      const captcha = await fetchJson("/api/captcha");
      captchaId.value = captcha.id;
      captchaImage.src = captcha.image;
      captchaAnswer.value = "";
    };
    fetchJson("/api/session")
      .then((session) => {
        if (session.authenticated) location.replace("/admin.html");
      })
      .catch((error) => {
        status.textContent = error.message;
        status.classList.add("is-error");
      });
    captchaRefresh?.addEventListener("click", () => {
      loadCaptcha().catch(showCaptchaError);
    });
    loadCaptcha().catch(showCaptchaError);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const button = $("button[type='submit']", form);
      button.disabled = true;
      status.textContent = "";
      status.classList.remove("is-error");
      try {
        const values = new FormData(form);
        await fetchJson("/api/login", {
          method: "POST",
          body: JSON.stringify({
            username: values.get("username"),
            password: values.get("password"),
            captchaId: values.get("captchaId"),
            captcha: values.get("captcha"),
          }),
        });
        location.replace("/admin.html");
      } catch (error) {
        status.textContent = error.message;
        status.classList.add("is-error");
        loadCaptcha().catch(() => {});
      } finally {
        button.disabled = false;
      }
    });
  }

  function startAdmin() {
    const dashboard = $("#dashboard");
    const settingsForm = $("#settings-form");
    const sessionStatus = $("#admin-session-status");
    const auditPanel = $("#audit-panel");
    const historyPanel = $("#history-panel");
    const overviewPanel = $("#overview-panel");
    const draftToolbar = $("#draft-toolbar");
    const draftStatus = $("#draft-status");
    const historyList = $("#history-list");
    const tabButtons = $$(".dashboard-nav-item", dashboard);
    if (!dashboard || !settingsForm) return;
    let publishedSettings = null;
    let savedDraftSettings = null;
    let historyEntries = [];
    let auditEntries = [];
    let allowNavigation = false;
    const setStatus = (message, error = false) => {
      if (draftStatus) {
        draftStatus.textContent = message;
        draftStatus.classList.toggle("is-error", error);
      }
    };
    const additionalAppsEditor = $("#additional-apps-editor");
    const additionalAppPlatforms = [
      { key: "windows", label: "Windows", accept: ".exe,.msi", formats: "EXE أو MSI" },
      { key: "linux", label: "Linux", accept: ".AppImage,.deb,.rpm,.tar.gz", formats: "AppImage أو DEB أو RPM أو TAR.GZ" },
      { key: "android", label: "Android", accept: ".apk", formats: "APK" },
      { key: "ios", label: "iOS", accept: ".ipa", formats: "IPA موقع" },
    ];
    let additionalApps = [];
    let activeUploads = 0;
    const createAppId = () => window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const renderAdditionalApps = (apps) => {
      additionalApps = Array.isArray(apps) ? apps : [];
      if (!additionalAppsEditor) return;
      additionalAppsEditor.replaceChildren();
      if (!additionalApps.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "ماكو تطبيقات إضافية حالياً. أضف تطبيقاً لبدء رفع ملفاته.";
        additionalAppsEditor.append(empty);
        return;
      }
      for (const app of additionalApps) {
        if (!app.downloads) app.downloads = {};
        const card = document.createElement("article");
        card.className = "additional-app-editor";
        card.dataset.appId = app.id;
        const fields = document.createElement("div");
        fields.className = "additional-app-fields";
        const nameLabel = document.createElement("label");
        nameLabel.textContent = "اسم التطبيق";
        const nameInput = document.createElement("input");
        nameInput.type = "text";
        nameInput.maxLength = 100;
        nameInput.required = true;
        nameInput.value = app.name || "";
        nameInput.dataset.appField = "name";
        nameLabel.append(nameInput);
        const descriptionLabel = document.createElement("label");
        descriptionLabel.textContent = "وصف مختصر";
        const descriptionInput = document.createElement("textarea");
        descriptionInput.rows = 2;
        descriptionInput.maxLength = 800;
        descriptionInput.value = app.description || "";
        descriptionInput.dataset.appField = "description";
        descriptionLabel.append(descriptionInput);
        fields.append(nameLabel, descriptionLabel);

        const uploads = document.createElement("div");
        uploads.className = "additional-app-platforms";
        for (const platform of additionalAppPlatforms) {
          const file = app.downloads[platform.key];
          const upload = document.createElement("div");
          upload.className = "additional-app-platform";
          const label = document.createElement("label");
          label.textContent = `${platform.label} · رفع أو استبدال (${platform.formats})`;
          const input = document.createElement("input");
          input.type = "file";
          input.accept = platform.accept;
          input.dataset.appPlatform = platform.key;
          label.append(input);
          const details = document.createElement("small");
          details.dataset.fileInfo = platform.key;
          details.setAttribute("role", "status");
          details.textContent = file
            ? [file.filename, formatFileSize(file.size)].filter(Boolean).join(" · ")
            : "لم يُرفع ملف بعد";
          const ready = Boolean(file?.url);
          const published = ready && (publishedSettings?.additionalApps || [])
            .some((publishedApp) => publishedApp.downloads?.[platform.key]?.url === file.url);
          const status = document.createElement("span");
          status.className = `app-file-status ${published ? "is-ready" : ready ? "is-draft" : "is-empty"}`;
          status.textContent = published ? "متاح للزوار" : ready ? "جاهز بعد النشر" : "غير متوفر";
          const testDownload = document.createElement("a");
          testDownload.className = "app-file-test";
          testDownload.textContent = "اختبار التنزيل";
          testDownload.href = file?.url || "#";
          testDownload.target = "_blank";
          testDownload.rel = "noopener";
          testDownload.hidden = !ready;
          const clear = document.createElement("button");
          clear.type = "button";
          clear.className = "text-button";
          clear.textContent = "إزالة من المسودة";
          clear.dataset.clearPlatform = platform.key;
          clear.hidden = !file;
          upload.append(label, status, details, testDownload, clear);
          uploads.append(upload);
        }
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-additional-app";
        remove.textContent = "حذف التطبيق";
        remove.dataset.removeApp = "";
        card.append(fields, uploads, remove);
        additionalAppsEditor.append(card);
      }
    };
    const serializeAdditionalApps = () => additionalApps.map((app) => ({
      id: app.id,
      name: app.name,
      description: app.description || "",
      downloads: Object.fromEntries(
        Object.entries(app.downloads || {}).map(([platform, file]) => [
          platform,
          { url: file.url, filename: file.filename, size: file.size },
        ]),
      ),
    }));
    const getFormSettings = () => {
      const values = Object.fromEntries(new FormData(settingsForm));
      values.charity = Number(values.charity);
      values.additionalApps = serializeAdditionalApps();
      return values;
    };
    const settingsSignature = (settings) => JSON.stringify(
      Object.fromEntries(Object.keys(settingsDefaults).map((key) => [key, settings[key]])),
    );
    const renderOverview = () => {
      const stats = $("#overview-stats");
      const platforms = $("#overview-platforms");
      if (!stats || !platforms || !savedDraftSettings || !publishedSettings) return;
      const overviewSettings = getFormSettings();
      const apps = overviewSettings.additionalApps || [];
      const platformKeys = ["windows", "linux", "android", "ios"];
      const readyPlatforms = platformKeys.filter((platform) =>
        apps.some((app) => app.downloads?.[platform]?.url),
      ).length;
      const downloadCount = Number(Boolean(overviewSettings.riderUrl))
        + Number(Boolean(overviewSettings.driverUrl))
        + apps.reduce((count, app) => count + Object.keys(app.downloads || {}).length, 0);
      const appCount = apps.length
        + Number(Boolean(overviewSettings.riderUrl))
        + Number(Boolean(overviewSettings.driverUrl));
      const hasUnpublished = settingsSignature(overviewSettings) !== settingsSignature(publishedSettings);
      const cards = [
        ["التطبيقات", appCount, "تطبيقات وروابط خدمة"],
        ["روابط التنزيل", downloadCount, "روابط جاهزة في المسودة"],
        ["المنصات", `${readyPlatforms} / 4`, "منصات لها ملفات تطبيقات"],
        ["حالة النشر", hasUnpublished ? "مسودة" : "منشور", hasUnpublished ? "تحتاج إلى مراجعة ونشر" : "الموقع محدث"],
      ];
      stats.replaceChildren();
      for (const [label, value, note] of cards) {
        const card = document.createElement("article");
        card.className = "overview-stat";
        const title = document.createElement("span");
        title.textContent = label;
        const amount = document.createElement("strong");
        amount.textContent = value;
        const description = document.createElement("small");
        description.textContent = note;
        card.append(title, amount, description);
        stats.append(card);
      }

      const platformLabels = {
        windows: "Windows",
        linux: "Linux",
        android: "Android",
        ios: "iOS",
      };
      platforms.replaceChildren();
      for (const platform of platformKeys) {
        const platformApps = apps.filter((app) => app.downloads?.[platform]?.url);
        const count = platformApps.length;
        const liveUrls = new Set((publishedSettings.additionalApps || [])
          .map((app) => app.downloads?.[platform]?.url)
          .filter(Boolean));
        const liveCount = platformApps.filter((app) => liveUrls.has(app.downloads[platform].url)).length;
        const row = document.createElement("div");
        row.className = "overview-platform";
        const name = document.createElement("span");
        name.textContent = platformLabels[platform];
        const status = document.createElement("strong");
        status.className = `app-file-status ${!count ? "is-empty" : liveCount === count ? "is-ready" : "is-draft"}`;
        status.textContent = !count
          ? "غير متوفر"
          : liveCount === count
            ? `${count} متاح للزوار`
            : `${liveCount} منشور · ${count - liveCount} مسودة`;
        row.append(name, status);
        platforms.append(row);
      }
      for (const [label, key] of [["تطبيق الركّاب", "riderUrl"], ["تطبيق السائقين", "driverUrl"]]) {
        const row = document.createElement("div");
        row.className = "overview-platform";
        const name = document.createElement("span");
        name.textContent = label;
        const status = document.createElement("strong");
        const live = overviewSettings[key] && publishedSettings[key] === overviewSettings[key];
        status.className = `app-file-status ${!overviewSettings[key] ? "is-empty" : live ? "is-ready" : "is-draft"}`;
        status.textContent = !overviewSettings[key] ? "غير متوفر" : live ? "متاح للزوار" : "جاهز بعد النشر";
        row.append(name, status);
        platforms.append(row);
      }

      const lastPublish = $("#overview-last-publish");
      const lastRevision = historyEntries[0];
      if (lastPublish) {
        lastPublish.textContent = lastRevision
          ? `آخر نشر: ${new Date(lastRevision.createdAt).toLocaleString()}`
          : "لا يوجد نشر سابق مسجل.";
      }
      const recentActivity = $("#overview-recent-activity");
      if (recentActivity) {
        recentActivity.replaceChildren();
        const activityLabels = {
          "login.succeeded": "تسجيل دخول",
          "settings.draft_saved": "حفظ مسودة",
          "settings.published": "نشر التغييرات",
          "settings.restored": "استعادة نسخة",
          "app.uploaded": "رفع تطبيق",
          logout: "تسجيل خروج",
        };
        for (const event of auditEntries.slice(0, 3)) {
          const item = document.createElement("p");
          item.textContent = `${activityLabels[event.event] || event.event} · ${event.username || "المسؤول"} · ${new Date(event.at).toLocaleString()}`;
          recentActivity.append(item);
        }
      }
    };
    const updateDraftState = () => {
      if (!savedDraftSettings || !publishedSettings) return;
      const isDirty = settingsSignature(getFormSettings()) !== settingsSignature(savedDraftSettings);
      const hasUnpublished = settingsSignature(savedDraftSettings) !== settingsSignature(publishedSettings);
      const saveButton = $("#save-draft");
      const publishButton = $("#publish-draft");
      if (saveButton) saveButton.disabled = !isDirty || activeUploads > 0;
      if (publishButton) publishButton.disabled = isDirty || !hasUnpublished || activeUploads > 0;
      if (draftStatus && !draftStatus.classList.contains("is-error")) {
        draftStatus.textContent = isDirty
          ? "تغييرات غير محفوظة — احفظ المسودة أولاً."
          : hasUnpublished
            ? "المسودة محفوظة لكنها غير منشورة."
            : "كل التغييرات منشورة.";
      }
      renderOverview();
    };
    const deleteUploadedFile = async (url) => {
      const query = new URLSearchParams({ url });
      const response = await fetch(`/api/admin/apps/upload?${query}`, {
        method: "DELETE",
        credentials: "same-origin",
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || `Request failed (${response.status}).`);
    };
    const uploadAppFile = async (file, platform) => {
      const query = new URLSearchParams({ platform, filename: file.name });
      const response = await fetch(`/api/admin/apps/upload?${query}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/octet-stream" },
        body: file,
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || `Request failed (${response.status}).`);
      return body;
    };
    const deleteStagedUploads = async () => {
      try {
        for (const app of additionalApps) {
          for (const [platform, file] of Object.entries(app.downloads || {})) {
            if (!file.staged) continue;
            await deleteUploadedFile(file.url);
            delete app.downloads[platform];
          }
        }
      } finally {
        renderAdditionalApps(additionalApps);
      }
    };
    additionalAppsEditor?.addEventListener("input", (event) => {
      const field = event.target.dataset.appField;
      if (!field) return;
      const app = additionalApps.find((entry) => entry.id === event.target.closest("[data-app-id]")?.dataset.appId);
      if (app) {
        app[field] = event.target.value;
        draftStatus?.classList.remove("is-error");
        updateDraftState();
      }
    });
    additionalAppsEditor?.addEventListener("change", async (event) => {
      const input = event.target;
      const platform = input.dataset.appPlatform;
      const file = input.files?.[0];
      if (!platform || !file) return;
      const app = additionalApps.find((entry) => entry.id === input.closest("[data-app-id]")?.dataset.appId);
      if (!app) return;
      if (file.size > 250 * 1024 * 1024) {
        setStatus("حجم الملف يتجاوز الحد المسموح (٢٥٠ ميغابايت).", true);
        input.value = "";
        return;
      }
      const card = input.closest("[data-app-id]");
      const upload = input.closest(".additional-app-platform");
      const details = $(`[data-file-info="${platform}"]`, card);
      const status = $(".app-file-status", upload);
      const removeButton = $("[data-remove-app]", card);
      const clearButton = $(`[data-clear-platform="${platform}"]`, card);
      const previousFile = app.downloads[platform];
      activeUploads += 1;
      input.disabled = true;
      if (removeButton) removeButton.disabled = true;
      if (clearButton) clearButton.disabled = true;
      if (details) details.textContent = "جارٍ رفع الملف…";
      try {
        const uploaded = await uploadAppFile(file, platform);
        app.downloads[platform] = { ...uploaded, staged: true };
        let cleanupWarning = "";
        if (previousFile?.staged) {
          try {
            await deleteUploadedFile(previousFile.url);
          } catch (error) {
            cleanupWarning = `تم رفع النسخة الجديدة، لكن تعذر حذف النسخة المؤقتة السابقة: ${error.message}`;
          }
        }
        if (details) details.textContent = [uploaded.filename, formatFileSize(uploaded.size)].filter(Boolean).join(" · ");
        if (clearButton) clearButton.hidden = false;
        if (status) {
          status.className = "app-file-status is-draft";
          status.textContent = "جاهز بعد النشر";
        }
        setStatus(cleanupWarning || `اكتمل رفع ${platform}. احفظ المسودة ثم انشرها لتفعيل التطبيق.`, Boolean(cleanupWarning));
      } catch (error) {
        if (details) details.textContent = previousFile
          ? [previousFile.filename, formatFileSize(previousFile.size)].filter(Boolean).join(" · ")
          : "لم يُرفع ملف بعد";
        if (status) {
          const wasPublished = previousFile && (publishedSettings?.additionalApps || [])
            .some((publishedApp) => publishedApp.downloads?.[platform]?.url === previousFile.url);
          status.className = `app-file-status ${wasPublished ? "is-ready" : previousFile ? "is-draft" : "is-empty"}`;
          status.textContent = wasPublished ? "متاح للزوار" : previousFile ? "جاهز بعد النشر" : "غير متوفر";
        }
        setStatus(error.message, true);
      } finally {
        activeUploads -= 1;
        input.disabled = false;
        if (removeButton) removeButton.disabled = false;
        if (clearButton) clearButton.disabled = false;
        input.value = "";
        updateDraftState();
      }
    });
    additionalAppsEditor?.addEventListener("click", async (event) => {
      const clearButton = event.target.closest("[data-clear-platform]");
      const removeButton = event.target.closest("[data-remove-app]");
      if (!clearButton && !removeButton) return;
      const card = event.target.closest("[data-app-id]");
      const app = additionalApps.find((entry) => entry.id === card?.dataset.appId);
      if (!app) return;
      try {
        if (clearButton) {
          const platform = clearButton.dataset.clearPlatform;
          const file = app.downloads[platform];
          if (file?.staged) await deleteUploadedFile(file.url);
          delete app.downloads[platform];
          renderAdditionalApps(additionalApps);
          setStatus(`تمت إزالة ملف ${platform} من المسودة.`);
          updateDraftState();
          return;
        }
        for (const [platform, file] of Object.entries(app.downloads || {})) {
          if (!file.staged) continue;
          await deleteUploadedFile(file.url);
          delete app.downloads[platform];
        }
        additionalApps = additionalApps.filter((entry) => entry.id !== app.id);
        renderAdditionalApps(additionalApps);
        setStatus("تم حذف التطبيق من المسودة.");
        updateDraftState();
      } catch (error) {
        renderAdditionalApps(additionalApps);
        setStatus(error.message, true);
      }
    });
    $("#add-additional-app")?.addEventListener("click", () => {
      if (additionalApps.length >= 40) {
        setStatus("وصلت إلى الحد الأقصى لعدد التطبيقات الإضافية.", true);
        return;
      }
      additionalApps.push({ id: createAppId(), name: "", description: "", downloads: {} });
      renderAdditionalApps(additionalApps);
      draftStatus?.classList.remove("is-error");
      updateDraftState();
      const lastCard = $(".additional-app-editor:last-child", additionalAppsEditor);
      $("input[data-app-field='name']", lastCard)?.focus();
    });
    const loadSettings = async () => {
      const [draftSettings, currentSettings] = await Promise.all([
        fetchJson("/api/admin/draft"),
        fetchJson("/api/settings"),
      ]);
      publishedSettings = currentSettings;
      savedDraftSettings = draftSettings;
      for (const [key, value] of Object.entries(draftSettings)) {
        const field = $(`[name="${key}"]`, settingsForm);
        if (field) field.value = value;
      }
      renderAdditionalApps(draftSettings.additionalApps);
      await Promise.all([renderAudit(), renderHistory()]);
      dashboard.hidden = false;
      if (sessionStatus) sessionStatus.hidden = true;
      updateDraftState();
      setActiveTab(location.hash.slice(1) || "overview", false);
    };
    const tabDetails = {
      overview: ["", "نظرة عامة"],
      home: ["admin-card-home", "الرئيسية والهوية"],
      about: ["admin-card-about", "عن عون"],
      contact: ["admin-card-contact", "التواصل والحسابات"],
      apps: ["admin-card-apps", "التطبيقات وباقي الصفحات"],
      theme: ["admin-card-theme", "ألوان الموقع"],
      history: ["", "النسخ السابقة"],
      audit: ["", "سجل النشاط"],
    };
    function setActiveTab(tab, updateLocation = true) {
      const selected = tabDetails[tab] ? tab : "overview";
      for (const [key, [cardId]] of Object.entries(tabDetails)) {
        const card = cardId ? $(`#${cardId}`, dashboard) : null;
        if (card) {
          card.hidden = key !== selected;
          card.open = key === selected;
        }
      }
      const isSettingsTab = !["overview", "history", "audit"].includes(selected);
      settingsForm.hidden = !isSettingsTab;
      if (overviewPanel) overviewPanel.hidden = selected !== "overview";
      if (historyPanel) historyPanel.hidden = selected !== "history";
      if (auditPanel) auditPanel.hidden = selected !== "audit";
      if (draftToolbar) draftToolbar.hidden = ["history", "audit"].includes(selected);
      const title = $("#dashboard-title");
      if (title) title.textContent = tabDetails[selected][1];
      for (const button of tabButtons) {
        const active = button.dataset.adminTab === selected;
        button.classList.toggle("is-active", active);
        if (active) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      }
      if (updateLocation) history.replaceState(null, "", `#${selected}`);
    }
    const renderAudit = async () => {
      const list = $("#audit-list");
      if (!list) return;
      list.replaceChildren();
      const events = await fetchJson("/api/admin/audit");
      auditEntries = events;
      if (!events.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "ماكو نشاط مسجل لحد الآن.";
        list.append(empty);
        return;
      }
      const labels = {
        "login.succeeded": "تسجيل دخول ناجح",
        "login.failed": "محاولة دخول فاشلة",
        "login.rate_limited": "إيقاف مؤقت لمحاولات الدخول",
        "app.uploaded": "رفع ملف تطبيق",
        "app.upload_removed": "حذف ملف تطبيق",
        logout: "تسجيل خروج",
        "settings.draft_saved": "حفظ مسودة",
        "settings.published": "نشر التغييرات",
        "settings.restored": "استعادة نسخة سابقة كمسودة",
      };
      for (const event of events) {
        const row = document.createElement("article");
        row.className = "audit-entry";
        const label = document.createElement("strong");
        label.textContent = labels[event.event] || event.event;
        const detail = document.createElement("small");
        detail.textContent = [event.username, event.ip, new Date(event.at).toLocaleString()].filter(Boolean).join(" · ");
        row.append(label, detail);
        list.append(row);
      }
      renderOverview();
    };
    const renderHistory = async () => {
      if (!historyList) return;
      const entries = await fetchJson("/api/admin/history");
      historyEntries = entries;
      historyList.replaceChildren();
      if (!entries.length) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "لا توجد نسخ منشورة سابقة بعد.";
        historyList.append(empty);
        renderOverview();
        return;
      }
      for (const entry of entries) {
        const row = document.createElement("article");
        row.className = "history-entry";
        const details = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = `نسخة منشورة في ${new Date(entry.createdAt).toLocaleString()}`;
        const editor = document.createElement("small");
        editor.textContent = `بواسطة ${entry.username || "المسؤول"}`;
        details.append(title, editor);
        const restore = document.createElement("button");
        restore.type = "button";
        restore.className = "text-button";
        restore.dataset.restoreRevision = entry.id;
        restore.textContent = "استعادة كمسودة";
        row.append(details, restore);
        historyList.append(row);
      }
      renderOverview();
    };

    const saveDraft = async () => {
      if (activeUploads) {
        setStatus("انتظر اكتمال رفع الملفات قبل حفظ المسودة.", true);
        return;
      }
      if (additionalApps.some((app) => !app.name.trim() || !Object.keys(app.downloads || {}).length)) {
        setStatus("أكمل اسم كل تطبيق وارفع له ملفاً واحداً على الأقل، أو احذفه من المسودة.", true);
        return;
      }
      const saveButton = $("#save-draft");
      if (saveButton) saveButton.disabled = true;
      try {
        const settings = await fetchJson("/api/admin/draft", {
          method: "PUT",
          body: JSON.stringify(getFormSettings()),
        });
        savedDraftSettings = settings;
        renderAdditionalApps(settings.additionalApps);
        setStatus("تم حفظ المسودة. التغييرات لم تُنشر بعد.");
        try {
          await renderAudit();
        } catch (error) {
          setStatus(`تم حفظ المسودة، لكن تعذر تحديث سجل النشاط: ${error.message}`, true);
        }
        updateDraftState();
      } catch (error) {
        setStatus(error.message, true);
      } finally {
        updateDraftState();
      }
    };

    settingsForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      await saveDraft();
    });
    $("#save-draft")?.addEventListener("click", () => settingsForm.requestSubmit());
    const handleFormChange = () => {
      draftStatus?.classList.remove("is-error");
      updateDraftState();
    };
    settingsForm.addEventListener("input", handleFormChange);
    settingsForm.addEventListener("change", handleFormChange);
    window.addEventListener("beforeunload", (event) => {
      if (allowNavigation || !savedDraftSettings) return;
      const isDirty = settingsSignature(getFormSettings()) !== settingsSignature(savedDraftSettings);
      if (!isDirty && !activeUploads) return;
      event.preventDefault();
      event.returnValue = "";
    });

    $("#publish-draft")?.addEventListener("click", async () => {
      const isDirty = savedDraftSettings
        && settingsSignature(getFormSettings()) !== settingsSignature(savedDraftSettings);
      if (activeUploads || isDirty || !savedDraftSettings
        || settingsSignature(savedDraftSettings) === settingsSignature(publishedSettings)) {
        setStatus("احفظ المسودة أولاً قبل النشر.", true);
        return;
      }
      if (!window.confirm("سيتم نشر هذه المسودة للزوار. هل تريد المتابعة؟")) return;
      const button = $("#publish-draft");
      button.disabled = true;
      try {
        const settings = await fetchJson("/api/admin/publish", {
          method: "POST",
          body: "{}",
        });
        publishedSettings = settings;
        savedDraftSettings = settings;
        renderAdditionalApps(settings.additionalApps);
        setStatus("تم نشر التغييرات بنجاح.");
        try {
          await Promise.all([renderAudit(), renderHistory()]);
        } catch (error) {
          setStatus(`تم النشر، لكن تعذر تحديث سجل النشاط والنسخ السابقة: ${error.message}`, true);
        }
      } catch (error) {
        setStatus(error.message, true);
      } finally {
        updateDraftState();
      }
    });

    $("#preview-draft")?.addEventListener("click", () => {
      if (activeUploads) {
        setStatus("انتظر اكتمال رفع الملفات قبل المعاينة.", true);
        return;
      }
      const previewPage = $("#preview-page")?.value || "/index.html";
      sessionStorage.setItem("aon-admin-preview-draft", JSON.stringify(getFormSettings()));
      const previewWindow = window.open(`${previewPage}?preview=draft`, "_blank");
      sessionStorage.removeItem("aon-admin-preview-draft");
      if (!previewWindow) setStatus("اسمح بفتح النوافذ المنبثقة لعرض المعاينة.", true);
    });

    historyList?.addEventListener("click", async (event) => {
      const button = event.target.closest("[data-restore-revision]");
      if (!button) return;
      if (!window.confirm("سيتم تحميل هذه النسخة كمسودة، ولن تُنشر حتى تضغط «نشر التغييرات». متابعة؟")) return;
      button.disabled = true;
      try {
        const settings = await fetchJson("/api/admin/restore", {
          method: "POST",
          body: JSON.stringify({ id: button.dataset.restoreRevision }),
        });
        savedDraftSettings = settings;
        for (const [key, value] of Object.entries(settings)) {
          const field = $(`[name="${key}"]`, settingsForm);
          if (field) field.value = value;
        }
        renderAdditionalApps(settings.additionalApps);
        setStatus("تم استعادة النسخة كمسودة. عاينها قبل النشر.");
        updateDraftState();
        setActiveTab("overview");
        try {
          await Promise.all([renderAudit(), renderHistory()]);
        } catch (error) {
          setStatus(`تمت الاستعادة، لكن تعذر تحديث السجلات: ${error.message}`, true);
        }
      } catch (error) {
        button.disabled = false;
        setStatus(error.message, true);
      }
    });

    $("#logout")?.addEventListener("click", async () => {
      try {
        if (activeUploads) throw new Error("انتظر اكتمال رفع الملفات قبل تسجيل الخروج.");
        const isDirty = savedDraftSettings
          && settingsSignature(getFormSettings()) !== settingsSignature(savedDraftSettings);
        if (isDirty && !window.confirm("لديك تغييرات غير محفوظة. هل تريد تسجيل الخروج وفقدانها؟")) return;
        await deleteStagedUploads();
        await fetchJson("/api/logout", { method: "POST", body: "{}" });
        allowNavigation = true;
        location.replace("/admin-login.html");
      } catch (error) {
        setStatus(error.message, true);
      }
    });
    $("#reset-settings")?.addEventListener("click", async () => {
      if (activeUploads) {
        setStatus("انتظر اكتمال رفع الملفات قبل استعادة الإعدادات.", true);
        return;
      }
      if (!window.confirm("سيتم استبدال محتوى المسودة بالإعدادات الأصلية. لن يتغير الموقع المنشور حتى تنشرها. متابعة؟")) return;
      for (const [key, value] of Object.entries(settingsDefaults)) {
        const field = $(`[name="${key}"]`, settingsForm);
        if (field) field.value = value;
      }
      renderAdditionalApps(settingsDefaults.additionalApps);
      setStatus("الإعدادات الأصلية جاهزة كمسودة. احفظها ثم انشرها عند الحاجة.");
      updateDraftState();
    });
    $("#refresh-audit")?.addEventListener("click", () => {
      renderAudit().catch((error) => {
        const list = $("#audit-list");
        if (list) list.textContent = error.message;
      });
    });
    $("#refresh-history")?.addEventListener("click", () => {
      renderHistory().catch((error) => {
        if (historyList) historyList.textContent = error.message;
      });
    });
    dashboard.querySelectorAll("[data-overview-tab]").forEach((button) => {
      button.addEventListener("click", () => setActiveTab(button.dataset.overviewTab));
    });
    tabButtons.forEach((button) => {
      button.addEventListener("click", () => setActiveTab(button.dataset.adminTab));
    });
    dashboard.hidden = true;
    fetchJson("/api/session")
      .then((session) => {
        if (!session.authenticated) {
          location.replace("/admin-login.html");
          return;
        }
        return loadSettings();
      })
      .catch((error) => {
        if (sessionStatus) {
          sessionStatus.hidden = false;
          sessionStatus.textContent = `تعذر تحميل لوحة الإدارة: ${error.message}`;
        }
      });
  }

  const revealElements = $$(".reveal");
  if (revealElements.length) {
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealElements.forEach((element) => revealObserver.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    }
  }

  const menuButton = $(".menu-toggle");
  const nav = $(".main-nav");
  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("form[data-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = $(".form-status", form);
      status.textContent = "هذه الصفحة غير متصلة بخدمة إرسال الرسائل بعد؛ لم يتم إرسال رسالتك.";
    });
  });

  if (page === "admin-login") {
    startAdminLogin();
  } else if (page === "admin") {
    startAdmin();
  } else {
    addLanguageToggle();
    if (new URLSearchParams(location.search).get("preview") === "draft") {
      const showPreviewBanner = (message, isError = false) => {
        const banner = document.createElement("div");
        banner.className = isError ? "draft-preview-banner is-error" : "draft-preview-banner";
        banner.setAttribute("role", isError ? "alert" : "status");
        const text = document.createElement("span");
        text.textContent = message;
        const back = document.createElement("a");
        back.href = "/admin.html";
        back.textContent = "العودة للوحة الإدارة";
        banner.append(text, back);
        document.body.prepend(banner);
      };
      const cachedDraft = sessionStorage.getItem("aon-admin-preview-draft");
      const loadPreview = cachedDraft
        ? Promise.resolve(JSON.parse(cachedDraft))
        : fetchJson("/api/admin/draft");
      loadPreview
        .then((settings) => {
          applySettings(settings);
          showPreviewBanner("معاينة المسودة — هذه التغييرات غير منشورة للزوار.");
        })
        .catch((error) => {
          showPreviewBanner(`تعذر تحميل معاينة المسودة: ${error.message}`, true);
        });
    } else {
      fetchJson("/api/settings")
        .then(applySettings)
        .catch((error) => {
          console.error("Unable to load site settings:", error);
          applySettings(settingsDefaults);
        })
        .finally(() => applyLanguage(localStorage.getItem("aon-language") || "ar"));
    }
  }
})();
