
// Three-language interface: Pashto (default), Dari and English.
const siteTranslations = {"سکون د بدلون په لور": {"fa": "سکون به سوی تغییر", "en": "Sakoon — Towards Change"}, "مېنو": {"fa": "فهرست", "en": "Menu"}, "تازه خبرونه": {"fa": "خبرهای تازه", "en": "Latest News"}, "افغانستان": {"fa": "افغانستان", "en": "Afghanistan"}, "سیمه": {"fa": "منطقه", "en": "Region"}, "نړۍ": {"fa": "جهان", "en": "World"}, "لوبې": {"fa": "ورزش", "en": "Sports"}, "ویډیويي خبرونه": {"fa": "گزارش‌های ویدیویی", "en": "Video Reports"}, "ژوندۍ راډیو": {"fa": "رادیوی زنده", "en": "Live Radio"}, "کابل · افغانستان": {"fa": "کابل · افغانستان", "en": "Kabul · Afghanistan"}, "د افغانستان له پلازمېنې تازه انځوریز راپورونه": {"fa": "گزارش‌های تصویری تازه از پایتخت افغانستان", "en": "Latest visual reports from Afghanistan’s capital"}, "د کابل او د هېواد د نورو سیمو له مهمو پېښو خبر شئ.": {"fa": "از رویدادهای مهم کابل و دیگر مناطق کشور باخبر شوید.", "en": "Stay informed about major events in Kabul and other regions."}, "بشپړ خبر ولولئ ←": {"fa": "متن کامل خبر ←", "en": "Read full story →"}, "بامیان · افغانستان": {"fa": "بامیان · افغانستان", "en": "Bamyan · Afghanistan"}, "بند امیر؛ د افغانستان طبیعي ښکلا": {"fa": "بند امیر؛ زیبایی طبیعی افغانستان", "en": "Band-e Amir: Afghanistan’s natural beauty"}, "د افغانستان د طبیعي سیمو، خلکو او کلتور کیسې.": {"fa": "روایت‌هایی از طبیعت، مردم و فرهنگ افغانستان.", "en": "Stories about Afghanistan’s landscapes, people and culture."}, "بلخ · مزار شریف": {"fa": "بلخ · مزار شریف", "en": "Balkh · Mazar-i-Sharif"}, "د افغانستان تاریخي ښارونه او کلتوري میراث": {"fa": "شهرهای تاریخی و میراث فرهنگی افغانستان", "en": "Afghanistan’s historic cities and cultural heritage"}, "د تاریخي ځایونو او د خلکو د ژوند انځوریزې کیسې.": {"fa": "روایت‌های تصویری از مکان‌های تاریخی و زندگی مردم.", "en": "Visual stories of historic places and everyday life."}, "ننګرهار · افغانستان": {"fa": "ننگرهار · افغانستان", "en": "Nangarhar · Afghanistan"}, "د افغانستان له ختیځ څخه تازه راپورونه": {"fa": "گزارش‌های تازه از شرق افغانستان", "en": "Latest reports from eastern Afghanistan"}, "د سیمې خبرونه، ټولنیزې موضوعګانې او د خلکو غږ.": {"fa": "خبرهای منطقه، موضوعات اجتماعی و صدای مردم.", "en": "Regional news, social issues and people’s voices."}, "مخکینی خبر": {"fa": "خبر قبلی", "en": "Previous story"}, "راتلونکی خبر": {"fa": "خبر بعدی", "en": "Next story"}, "د خبرونو ټاکل": {"fa": "انتخاب خبرها", "en": "Choose stories"}, "لومړی خبر": {"fa": "خبر اول", "en": "First story"}, "دوهم خبر": {"fa": "خبر دوم", "en": "Second story"}, "درېیم خبر": {"fa": "خبر سوم", "en": "Third story"}, "څلورم خبر": {"fa": "خبر چهارم", "en": "Fourth story"}, "SAKOON FM ژوندۍ راډیو": {"fa": "رادیوی زنده SAKOON FM", "en": "SAKOON FM Live Radio"}, "له موږ سره واوسئ": {"fa": "با ما همراه باشید", "en": "Stay with us"}, "د اورېدو لپاره Play کېکاږئ": {"fa": "برای شنیدن روی پخش بزنید", "en": "Press Play to listen"}, "له سکون سره": {"fa": "با سکون", "en": "With Sakoon"}, "د افغانستان او نړۍ وروستي خبرونه او انځوریز راپورونه": {"fa": "آخرین خبرها و گزارش‌های تصویری از افغانستان و جهان", "en": "Latest news and visual reports from Afghanistan and the world"}, "کابل": {"fa": "کابل", "en": "Kabul"}, "افغانستان · کابل": {"fa": "افغانستان · کابل", "en": "Afghanistan · Kabul"}, "د کابل ښار؛ د ژوند او بدلونونو انځور": {"fa": "کابل؛ تصویری از زندگی و دگرگونی‌ها", "en": "Kabul: A picture of life and change"}, "بند امیر، بامیان": {"fa": "بند امیر، بامیان", "en": "Band-e Amir, Bamyan"}, "بامیان": {"fa": "بامیان", "en": "Bamyan"}, "افغانستان · بامیان": {"fa": "افغانستان · بامیان", "en": "Afghanistan · Bamyan"}, "مزار شریف": {"fa": "مزار شریف", "en": "Mazar-i-Sharif"}, "افغانستان · بلخ": {"fa": "افغانستان · بلخ", "en": "Afghanistan · Balkh"}, "د مزار شریف تاریخي او کلتوري ښکلا": {"fa": "زیبایی تاریخی و فرهنگی مزار شریف", "en": "The historic and cultural beauty of Mazar-i-Sharif"}, "ننګرهار": {"fa": "ننگرهار", "en": "Nangarhar"}, "افغانستان · ختیځ": {"fa": "افغانستان · شرق", "en": "Afghanistan · East"}, "ننګرهار؛ د سیندونو او شنو سیمو ښکلا": {"fa": "ننگرهار؛ زیبایی رودخانه‌ها و مناطق سرسبز", "en": "Nangarhar: Rivers and green landscapes"}, "هرات": {"fa": "هرات", "en": "Herat"}, "افغانستان · هرات": {"fa": "افغانستان · هرات", "en": "Afghanistan · Herat"}, "هرات؛ د هنر او معمارۍ تاریخي ښار": {"fa": "هرات؛ شهر تاریخی هنر و معماری", "en": "Herat: A historic city of art and architecture"}, "کندهار": {"fa": "قندهار", "en": "Kandahar"}, "افغانستان · کندهار": {"fa": "افغانستان · قندهار", "en": "Afghanistan · Kandahar"}, "کندهار؛ د سوېل تاریخي او فرهنګي مرکز": {"fa": "قندهار؛ مرکز تاریخی و فرهنگی جنوب", "en": "Kandahar: The historic and cultural centre of the south"}, "یادونه: دا د ډیزاین لپاره نمونه‌ییز خبرونه دي. د خپرېدو مخکې باید حقیقي خبر، نېټه او سرچینه ورزیاته شي.": {"fa": "یادداشت: این خبرها نمونه‌های نمایشی برای طراحی هستند. پیش از نشر، خبر واقعی، تاریخ و منبع را اضافه کنید.", "en": "Note: These are sample stories for layout purposes. Add verified news, dates and sources before publishing."}, "له سکون سره وګورئ": {"fa": "با سکون تماشا کنید", "en": "Watch with Sakoon"}, "ویډیويي راپورونه": {"fa": "گزارش‌های ویدیویی", "en": "Video Reports"}, "ټولې ویډیوګانې په یوټیوب کې وګورئ ↗": {"fa": "همه ویدیوها را در یوتیوب ببینید ↗", "en": "Watch all videos on YouTube ↗"}, "د SAKOON FM ټول ویډیويي راپورونه": {"fa": "همه گزارش‌های ویدیویی SAKOON FM", "en": "All SAKOON FM video reports"}, "دلته به د سکون راډیو د همدې Playlist ویډیوګانې ښکاره شي. د ویډیو د بدلولو لپاره د پلیر له لست څخه بله ویډیو وټاکئ.": {"fa": "ویدیوهای این فهرست پخش از رادیو سکون در اینجا نمایش داده می‌شود. برای تغییر ویدیو، ویدیوی دیگری را از فهرست پخش انتخاب کنید.", "en": "Videos from this Sakoon Radio playlist appear here. Select another video from the player’s playlist to switch."}, "واورئ": {"fa": "بشنوید", "en": "Listen"}, "راډیويي خپرونې": {"fa": "برنامه‌های رادیویی", "en": "Radio Programmes"}, "تحلیلي خپرونه": {"fa": "برنامه تحلیلی", "en": "Analysis programme"}, "د ورځې بحث": {"fa": "بحث روز", "en": "Daily Discussion"}, "د ورځې پر مهمو موضوعاتو خبرې او شننې.": {"fa": "گفت‌وگو و تحلیل درباره موضوعات مهم روز.", "en": "Discussion and analysis of the day’s key issues."}, "ټولنیزه خپرونه": {"fa": "برنامه اجتماعی", "en": "Community programme"}, "د خلکو غږ": {"fa": "صدای مردم", "en": "People’s Voice"}, "د خلکو کیسې، نظرونه او ټولنیزې مسئلې.": {"fa": "داستان‌ها، دیدگاه‌ها و مسائل اجتماعی مردم.", "en": "People’s stories, views and social issues."}, "کلتوري خپرونه": {"fa": "برنامه فرهنگی", "en": "Cultural programme"}, "کلتور او هنر": {"fa": "فرهنگ و هنر", "en": "Culture and Arts"}, "ادب، هنر، کلتور او د نوښتګرو پېژندنه.": {"fa": "ادبیات، هنر، فرهنگ و معرفی خلاقان.", "en": "Literature, arts, culture and creative voices."}, "یادونه: دا نمونه‌ییز متن دی؛ د حقیقي خبر متن، نېټه او سرچینه باید ورزیاته شي.": {"fa": "یادداشت: این متن نمونه است؛ متن واقعی خبر، تاریخ و منبع باید اضافه شود.", "en": "Note: This is sample copy; add the actual story, date and source."}, "ژوندۍ راډیو · Live Radio · رادیو زنده": {"fa": "رادیوی زنده · Live Radio", "en": "Live Radio · رادیوی زنده"}, "ژوندۍ راډیو چالانول": {"fa": "روشن کردن رادیوی زنده", "en": "Play live radio"}, "خپلواکې رسنۍ، د خلکو غږ.": {"fa": "رسانه مستقل، صدای مردم.", "en": "Independent media, the people’s voice."}, "ویډیويي راپور": {"fa": "گزارش ویدیویی", "en": "Video report"}, "ځانګړی راپور": {"fa": "گزارش ویژه", "en": "Special report"}, "د سکون ځانګړی راپور": {"fa": "گزارش ویژه سکون", "en": "Sakoon Special Report"}, "ژوندۍ راډیو ژوندۍ ده — ښه اورېدنه!": {"fa": "رادیو زنده است — شنیدن خوش!", "en": "Radio is live — enjoy listening!"}, "راډیو نښلول کېږي...": {"fa": "در حال اتصال به رادیو...", "en": "Connecting to radio..."}, "راډیو ونه چلېده؛ انټرنېټ وګورئ": {"fa": "رادیو پخش نشد؛ اتصال اینترنت را بررسی کنید", "en": "Radio did not play; check your internet connection"}, "د راډیو په اتصال کې ستونزه ده": {"fa": "در اتصال رادیو مشکل وجود دارد", "en": "There is a problem connecting to the radio"}, "راډیو بنده ده.": {"fa": "رادیو خاموش است.", "en": "Radio is off."}, "له نړۍ څخه": {"fa": "از جهان", "en": "From around the world"}, "د نړۍ پېښې": {"fa": "رویدادهای جهان", "en": "World Events"}, "د نړۍ مهمې پېښې، نړیوال بدلونونه او تازه پرمختګونه": {"fa": "رویدادهای مهم جهان، دگرگونی‌های بین‌المللی و تازه‌ترین تحولات", "en": "Major world events, international changes and latest developments"}, "د نړۍ لوی ښارونه": {"fa": "شهرهای بزرگ جهان", "en": "Major world cities"}, "نړیوال خبرونه": {"fa": "خبرهای بین‌المللی", "en": "International News"}, "د نړۍ په لویو ښارونو کې مهم بدلونونه": {"fa": "دگرگونی‌های مهم در شهرهای بزرگ جهان", "en": "Major changes in the world’s major cities"}, "د نړیوالو ښارونو، اقتصاد او ټولنیزو بدلونونو په اړه راپورونه.": {"fa": "گزارش‌هایی درباره شهرهای بین‌المللی، اقتصاد و دگرگونی‌های اجتماعی.", "en": "Reports on global cities, economies and social change."}, "د چاپېریال او اقلیم بدلون": {"fa": "محیط زیست و تغییرات اقلیمی", "en": "Environment and Climate Change"}, "چاپېریال": {"fa": "محیط زیست", "en": "Environment"}, "اقلیم او چاپېریال": {"fa": "اقلیم و محیط زیست", "en": "Climate and Environment"}, "د اقلیم بدلون؛ نړیوالې اندېښنې او هڅې": {"fa": "تغییرات اقلیمی؛ نگرانی‌ها و تلاش‌های جهانی", "en": "Climate change: Global concerns and efforts"}, "د چاپېریال ساتنې او د اقلیمي بدلونونو په اړه مهم معلومات.": {"fa": "اطلاعات مهم درباره حفاظت از محیط زیست و تغییرات اقلیمی.", "en": "Key information about environmental protection and climate change."}, "نړیوالې غونډې": {"fa": "نشست‌های بین‌المللی", "en": "International Summits"}, "نړیوالې اړیکې": {"fa": "روابط بین‌الملل", "en": "International Relations"}, "سیاست او نړیوالې اړیکې": {"fa": "سیاست و روابط بین‌الملل", "en": "Politics and International Relations"}, "نړیوالې غونډې او د هېوادونو اړیکې": {"fa": "نشست‌های جهانی و روابط کشورها", "en": "Global summits and relations between countries"}, "د نړۍ د مهمو سیاسي او ډیپلوماټیکو پرمختګونو څارنه.": {"fa": "پیگیری تحولات مهم سیاسی و دیپلماتیک جهان.", "en": "Coverage of major political and diplomatic developments worldwide."}, "له لوبو سره": {"fa": "با ورزش", "en": "With Sports"}, "د کرکټ، فوټبال او نورو لوبو خبرونه او انځوریز راپورونه": {"fa": "خبرها و گزارش‌های تصویری کریکت، فوتبال و سایر ورزش‌ها", "en": "Cricket, football and other sports news and visual reports"}, "کرکټ لوبه": {"fa": "بازی کریکت", "en": "Cricket match"}, "کرکټ": {"fa": "کریکت", "en": "Cricket"}, "د کرکټ له نړۍ تازه خبرونه": {"fa": "خبرهای تازه از دنیای کریکت", "en": "Latest from the world of cricket"}, "د لوبډلو، لوبغاړو او سیالیو مهم خبرونه او راپورونه.": {"fa": "خبرها و گزارش‌های مهم درباره تیم‌ها، بازیکنان و رقابت‌ها.", "en": "Key news and reports about teams, players and competitions."}, "فوټبال لوبغالی": {"fa": "ورزشگاه فوتبال", "en": "Football stadium"}, "فوټبال": {"fa": "فوتبال", "en": "Football"}, "د فوټبال سیالۍ او پایلې": {"fa": "رقابت‌ها و نتایج فوتبال", "en": "Football matches and results"}, "د کورنیو او نړیوالو فوټبال سیالیو تازه معلومات.": {"fa": "تازه‌ترین اطلاعات رقابت‌های داخلی و بین‌المللی فوتبال.", "en": "Latest updates from domestic and international football."}, "منډې او اتلتیک": {"fa": "دویدن و دوومیدانی", "en": "Running and Athletics"}, "نورې لوبې": {"fa": "سایر ورزش‌ها", "en": "Other Sports"}, "د ورزش او اتلتیک مهمې پېښې": {"fa": "رویدادهای مهم ورزش و دوومیدانی", "en": "Major sports and athletics events"}, "د بېلابېلو ورزشي څانګو، اتلانو او سیالیو راپورونه.": {"fa": "گزارش‌هایی از رشته‌های گوناگون ورزشی، قهرمانان و رقابت‌ها.", "en": "Reports on different sports, athletes and competitions."}, "موږ په ټولنیزو رسنیو کې": {"fa": "ما را در شبکه‌های اجتماعی دنبال کنید", "en": "Follow us on social media"}, "فېسبوک": {"fa": "فیسبوک", "en": "Facebook"}, "ایکس / ټویټر": {"fa": "ایکس / توییتر", "en": "X / Twitter"}, "انسټاګرام": {"fa": "اینستاگرام", "en": "Instagram"}, "یوټیوب": {"fa": "یوتیوب", "en": "YouTube"}, "ټیک ټاک": {"fa": "تیک‌تاک", "en": "TikTok"}, "واټس‌اپ چینل": {"fa": "کانال واتساپ", "en": "WhatsApp Channel"}, "ټېلېګرام": {"fa": "تلگرام", "en": "Telegram"}, "د سکون ټولنیزې رسنۍ": {"fa": "شبکه‌های اجتماعی سکون", "en": "Sakoon social media"}};
const storyTranslations = {"lead": {"fa": ["گزارش ویژه", "خبرهای تازه افغانستان و جهان، گزارش‌ها و تحلیل‌ها", "این متن نمونه برای خبر ویژه است. متن کامل خبر، محل رویداد، تاریخ، منابع گزارش و نام خبرنگار را در اینجا اضافه کنید. پیش از نشر، همه اطلاعات را از منابع معتبر تأیید کنید."], "en": ["Special Report", "Latest news, reports and analysis from Afghanistan and the world", "This is sample copy for the featured story. Add the full story, location, date, reporting sources and journalist’s name here. Verify all information with reliable sources before publication."]}, "kabul": {"fa": ["افغانستان · کابل", "کابل؛ تصویری از زندگی و دگرگونی‌ها", "کابل پایتخت افغانستان و یکی از مراکز مهم سیاسی، اقتصادی و فرهنگی کشور است. این متن نمونه است؛ جزئیات گزارش واقعی، دیدگاه مردم، تاریخ و منابع باید اضافه شود."], "en": ["Afghanistan · Kabul", "Kabul: A picture of life and change", "Kabul is the capital of Afghanistan and an important political, economic and cultural centre. This is sample copy; add verified report details, public views, date and sources."]}, "bamyan": {"fa": ["افغانستان · بامیان", "بند امیر؛ زیبایی طبیعی افغانستان", "بند امیر از مناطق طبیعی مشهور بامیان است. این متن نمونه است؛ برای خبر واقعی، اطلاعات دقیق، دیدگاه مردم محل و منابع را اضافه کنید."], "en": ["Afghanistan · Bamyan", "Band-e Amir: Afghanistan’s natural beauty", "Band-e Amir is one of Bamyan’s well-known natural attractions. This is sample copy; add verified information, local perspectives and sources for a real report."]}, "mazar": {"fa": ["افغانستان · بلخ", "زیبایی تاریخی و فرهنگی مزار شریف", "مزار شریف مرکز ولایت بلخ و شهری تاریخی است. این متن نمونه است؛ اطلاعات تازه و تأییدشده را برای گزارش اصلی اضافه کنید."], "en": ["Afghanistan · Balkh", "The historic and cultural beauty of Mazar-i-Sharif", "Mazar-i-Sharif is the capital of Balkh province and a historic city. Add current, verified information for the published report."]}, "nangarhar": {"fa": ["افغانستان · ننگرهار", "ننگرهار؛ زیبایی رودخانه‌ها و مناطق سرسبز", "ننگرهار در شرق افغانستان قرار دارد. این متن نمونه است؛ جزئیات خبر اصلی و منابع را اضافه کنید."], "en": ["Afghanistan · Nangarhar", "Nangarhar: Rivers and green landscapes", "Nangarhar is in eastern Afghanistan. This is sample copy; add the real report details and sources."]}, "herat": {"fa": ["افغانستان · هرات", "هرات؛ شهر تاریخی هنر و معماری", "هرات از شهرهای تاریخی و فرهنگی افغانستان است. این متن نمونه است؛ پیش از نشر آن را با منابع معتبر تکمیل کنید."], "en": ["Afghanistan · Herat", "Herat: A historic city of art and architecture", "Herat is one of Afghanistan’s historic and cultural cities. Complete this sample with reliable sources before publication."]}, "kandahar": {"fa": ["افغانستان · قندهار", "قندهار؛ مرکز تاریخی و فرهنگی جنوب", "قندهار شهری مهم تاریخی و فرهنگی در جنوب افغانستان است. این متن نمونه است؛ اطلاعات تازه و منابع معتبر را اضافه کنید."], "en": ["Afghanistan · Kandahar", "Kandahar: The historic and cultural centre of the south", "Kandahar is an important historic and cultural city in southern Afghanistan. Add current information and reliable sources."]}};
let currentLanguage = "ps";
function normalizedText(value) { return value.replace(/\\s+/g," ").trim(); }
function applyLanguage(lang) {
  if (!["ps","fa","en"].includes(lang)) return;
  currentLanguage = lang;
  const isEnglish = lang === "en";
  document.documentElement.lang = lang === "fa" ? "fa" : lang;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.body.classList.toggle("english-mode", isEnglish);
  document.querySelectorAll("[data-lang]").forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const original = node.__pashtoOriginal || node.nodeValue;
    if (!node.__pashtoOriginal) node.__pashtoOriginal = original;
    const trimmed = normalizedText(original);
    const item = siteTranslations[trimmed];
    if (!item) return;
    const leading = original.match(/^\\s*/)?.[0] || "";
    const trailing = original.match(/\\s*$/)?.[0] || "";
    node.nodeValue = leading + (lang === "ps" ? trimmed : item[lang]) + trailing;
  });
  // Translate useful image and accessibility labels too.
  document.querySelectorAll("[alt]").forEach(el => {
    if (!el.dataset.psAlt) el.dataset.psAlt = el.getAttribute("alt");
    const item = siteTranslations[el.dataset.psAlt];
    if (item && lang !== "ps") el.setAttribute("alt", item[lang]);
    else el.setAttribute("alt", el.dataset.psAlt);
  });
  document.querySelectorAll("[data-label-ps]").forEach(el => {
    const key = lang === "ps" ? el.dataset.labelPs : lang === "fa" ? el.dataset.labelFa : el.dataset.labelEn;
    if (key) el.setAttribute("aria-label", key);
    if (key) el.setAttribute("title", key);
  });
  const menu = document.querySelector(".menu-toggle");
  if (menu) menu.setAttribute("aria-label", lang === "en" ? "Menu" : lang === "fa" ? "فهرست" : "مېنو");
  const modal = document.getElementById("article-modal");
  if (modal && modal.classList.contains("open") && window.currentStoryKey) translateOpenStory(window.currentStoryKey, lang);
}
function translateOpenStory(key, lang) {
  const entry = storyTranslations[key];
  if (!entry || lang === "ps") return;
  const data = entry[lang];
  document.getElementById("modal-category").textContent = data[0];
  document.getElementById("modal-title").textContent = data[1];
  document.getElementById("modal-text").textContent = data[2];
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
  // Apply current language to dynamically opened article content.
  document.querySelectorAll("[data-article]").forEach(button => button.addEventListener("click", () => {
    window.currentStoryKey = button.dataset.article;
    if (currentLanguage !== "ps") setTimeout(() => translateOpenStory(window.currentStoryKey, currentLanguage), 0);
  }));
});

document.addEventListener("DOMContentLoaded",()=>{
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.textContent="☰"}))}
// Featured news carousel: rotates every five seconds, with manual controls.
const slides=[...document.querySelectorAll(".hero-slide")];
const dots=[...document.querySelectorAll("[data-go-slide]")];
const progress=document.getElementById("slider-progress");
const slider=document.querySelector(".hero-slider");
let currentSlide=0, slideTimer=null, progressTimer=null, progressStart=0;
const slideDuration=5000;
function showSlide(index){
  if(!slides.length)return;
  currentSlide=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>slide.classList.toggle("active",i===currentSlide));
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===currentSlide));
  if(progress)progress.style.width="0%";
  progressStart=Date.now();
}
function stopCarousel(){clearInterval(slideTimer);clearInterval(progressTimer)}
function startCarousel(){
  stopCarousel();
  if(slides.length<2)return;
  progressStart=Date.now();
  progressTimer=setInterval(()=>{if(progress)progress.style.width=Math.min(100,((Date.now()-progressStart)/slideDuration)*100)+"%"},50);
  slideTimer=setInterval(()=>showSlide(currentSlide+1),slideDuration);
}
if(slides.length){
  document.getElementById("slide-prev")?.addEventListener("click",()=>{showSlide(currentSlide-1);startCarousel()});
  document.getElementById("slide-next")?.addEventListener("click",()=>{showSlide(currentSlide+1);startCarousel()});
  dots.forEach(dot=>dot.addEventListener("click",()=>{showSlide(Number(dot.dataset.goSlide));startCarousel()}));
  slider?.addEventListener("mouseenter",stopCarousel);
  slider?.addEventListener("mouseleave",startCarousel);
  slider?.addEventListener("focusin",stopCarousel);
  slider?.addEventListener("focusout",startCarousel);
  showSlide(0);startCarousel();
}
const stories={
lead:{title:"د افغانستان او نړۍ تازه خبرونه، راپورونه او شننې",category:"ځانګړی راپور",image:"https://static.dw.com/image/63943716_605.jpg",text:"دا د مخکیني ځانګړي خبر نمونه‌ییز متن دی. دلته د خبر بشپړ متن، د پېښې ځای، نېټه، د راپور سرچینې او د خبریال نوم ولیکئ. د خپرېدو مخکې ټول معلومات له باوري سرچینو تایید کړئ."},
kabul:{title:"د کابل ښار؛ د ژوند او بدلونونو انځور",category:"افغانستان · کابل",image:"https://static.dw.com/image/63943716_605.jpg",text:"کابل د افغانستان پلازمېنه او د هېواد مهم سیاسي، اقتصادي او کلتوري مرکز دی. دا د مقالې نمونه ده؛ د حقیقي راپور جزئیات، د خلکو نظرونه، نېټه او سرچینې باید ورزیاتې شي."},
bamyan:{title:"بند امیر؛ د افغانستان طبیعي ښکلا",category:"افغانستان · بامیان",image:"https://c2.staticflickr.com/8/7353/11177318405_04c2bdcc9e_b.jpg",text:"بند امیر د بامیان له مشهورو طبیعي سیمو څخه دی. دا نمونه‌ییز متن دی؛ د حقیقي خبر لپاره کره معلومات، د سیمې د خلکو خبرې او سرچینې ورزیاتې کړئ."},
mazar:{title:"د مزار شریف تاریخي او کلتوري ښکلا",category:"افغانستان · بلخ",image:"https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/01/Blue-Mosque-in-Afghanistan.jpg",text:"مزار شریف د بلخ ولایت مرکز او تاریخي ښار دی. دا نمونه‌ییز متن دی؛ د اصلي راپور لپاره تازه او تایید شوي معلومات ورزیات کړئ."},
nangarhar:{title:"ننګرهار؛ د سیندونو او شنو سیمو ښکلا",category:"افغانستان · ننګرهار",image:"https://gdb.voanews.com/efabb082-2e2b-471f-aa60-8f928b370087_w1080_r0_s.jpg",text:"ننګرهار د افغانستان په ختیځ کې پروت ولایت دی. دا د راپور نمونه ده؛ د اصلي خبر جزئیات او سرچینې باید ورزیاتې شي."},
herat:{title:"هرات؛ د هنر او معمارۍ تاریخي ښار",category:"افغانستان · هرات",image:"https://www.viaggitribali.it/sites/default/files/images/2024/07/viaggio-afghanistan-viaggitribali-moschea-blu.jpg",text:"هرات د افغانستان له تاریخي او فرهنګي ښارونو څخه دی. دا نمونه‌ییز متن دی؛ د خپرېدو لپاره یې د کره سرچینو له مخې بشپړ کړئ."},
kandahar:{title:"کندهار؛ د سوېل تاریخي او فرهنګي مرکز",category:"افغانستان · کندهار",image:"https://tourweek.ru/file/image?path=uploads%2Fgallery_media%2FwLjMMe7slUlGIE_9Mjv_Hv247g5lhiQV.jpg&s=1604154903d793ad4fd6b9b0d33381a7",text:"کندهار د افغانستان په سوېل کې مهم تاریخي او فرهنګي ښار دی. دا نمونه‌ییز متن دی؛ د حقیقي راپور لپاره سرچینې او تازه معلومات ورزیات کړئ."}
};
const modal=document.getElementById("article-modal");
document.querySelectorAll("[data-article]").forEach(btn=>btn.addEventListener("click",()=>{const s=stories[btn.dataset.article];if(!s)return;document.getElementById("modal-title").textContent=s.title;document.getElementById("modal-category").textContent=s.category;document.getElementById("modal-text").textContent=s.text;document.getElementById("modal-image").src=s.image;document.getElementById("modal-image").alt=s.title;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}));
function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(x=>x.addEventListener("click",close));document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal.classList.contains("open"))close()});
const audio=document.getElementById("radio-audio"),play=document.getElementById("play-button"),status=document.getElementById("radio-status");
const floatingPlay=document.getElementById("floating-play");
function syncRadioButtons(playing){if(play)play.textContent=playing?"Ⅱ":"▶";if(floatingPlay)floatingPlay.textContent=playing?"Ⅱ":"▶";}
floatingPlay?.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();syncRadioButtons(true);if(status)status.textContent="راډیو ژوندۍ ده — ښه اورېدنه!"}catch{if(status)status.textContent="راډیو ونه چلېده؛ انټرنېټ وګورئ"}}else{audio.pause();syncRadioButtons(false);if(status)status.textContent="راډیو بنده ده."}});
audio.addEventListener("play",()=>syncRadioButtons(true));
audio.addEventListener("pause",()=>syncRadioButtons(false));

play.addEventListener("click",async()=>{if(audio.paused){status.textContent="راډیو نښلول کېږي...";try{await audio.play();syncRadioButtons(true);status.textContent="راډیو ژوندۍ ده — ښه اورېدنه!"}catch{status.textContent="راډیو ونه چلېده؛ انټرنېټ وګورئ"}}else{audio.pause();syncRadioButtons(false);status.textContent="راډیو بنده ده."}});
audio.addEventListener("error",()=>{status.textContent="د راډیو په اتصال کې ستونزه ده";play.textContent="▶"});
document.getElementById("year").textContent=new Date().getFullYear();
});
