(() => {
  "use strict";

  // IlmPath Free Study Mode: local, curated learning cards.
  // This version makes no paid API calls and works without an API balance.
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const messages = document.getElementById("chatMessages");
  const sendButton = form?.querySelector('button[type="submit"]');
  const conversation = [];

  if (!form || !input || !messages) return;

  const cards = [
    {
      id: "tawheed",
      keys: /tawheed|tawhid|shirk|oneness of allah|توحيد|التوحيد|الشرك|شرك/,
      en: "TAWHEED AND SHIRK\n\nTawheed means affirming that Allah alone is the Lord, the only One worthy of worship, and that His names and attributes belong to Him in a manner befitting His majesty. Worship, such as du'a, sacrifice and ultimate reliance, must be directed to Allah alone.\n\nShirk is associating a partner with Allah in what belongs exclusively to Him, including worship. Calling upon a created being for something only Allah can do is an example that requires careful explanation of the circumstances and belief involved; do not label individuals hastily.\n\nSimple example: praying to Allah is worship of Allah. Directing an act of worship to another being is shirk.\n\nEvidence for study: Qur'an 112:1–4 and 4:36. Review the meanings with a qualified teacher.",
      ar: "التوحيد والشرك\n\nالتوحيد هو إفراد الله تعالى بما يختص به من الربوبية والألوهية والأسماء والصفات، وإفراده بالعبادة كالدعاء والصلاة والذبح.\n\nوالشرك هو جعل شريك لله فيما يختص به، ومن ذلك صرف عبادة لغير الله. ولا يجوز التسرع في الحكم على شخص معين؛ فالحكم على الأعيان له شروط وموانع ويرجع فيه إلى أهل العلم.\n\nمثال مبسط: دعاء الله عبادة لله، وصرف عبادة لغيره من الشرك.\n\nللمراجعة: سورة الإخلاص، والنساء: ٣٦."
    },
    {
      id: "missed-salah",
      keys: /miss(ed)? (a |the )?(salah|salat|prayer)|make up.*prayer|qada.*salah|forgot.*prayer|overslept.*prayer|فاتتني الصلاة|قضاء الصلاة|نسي.*الصلاة|نام عن الصلاة/,
      en: "MAKING UP A MISSED OBLIGATORY PRAYER\n\nFirst distinguish why the prayer was missed:\n\n1. If you slept through a prayer or genuinely forgot it, pray it as soon as you remember or wake up. The Prophet ﷺ taught that whoever forgets a prayer should pray it when he remembers (Sahih al-Bukhari 597; Sahih Muslim 684).\n\n2. If you deliberately allowed a prayer to pass, make sincere tawbah: regret the neglect, stop the sin, and resolve not to repeat it. The majority of classical jurists hold that the missed obligatory prayer must also be made up. There is a known minority scholarly position that deliberate omission is not made up in the same way, but requires sincere repentance and abundant voluntary worship.\n\n3. If you missed several prayers, estimate them carefully and arrange a realistic plan to make them up according to the guidance of a trusted qualified scholar. Do not let shame prevent you from returning to prayer.\n\nThe five daily prayers are prescribed at appointed times (Qur'an 4:103). This is general learning guidance, not a personal fatwa; details can depend on your circumstances and the school of law you follow.",
      ar: "قضاء الصلاة الفائتة\n\nينبغي أولا التفريق بين سبب فوات الصلاة:\n\n١. من نام عن الصلاة أو نسيها، فإنه يصليها إذا استيقظ أو تذكر؛ لقول النبي ﷺ: «من نسي صلاة فليصلها إذا ذكرها» (صحيح البخاري ٥٩٧، وصحيح مسلم ٦٨٤).\n\n٢. من ترك الصلاة عمدا حتى خرج وقتها فعليه التوبة الصادقة: الندم، والإقلاع عن الذنب، والعزم على عدم العودة. وجمهور الفقهاء يرون وجوب قضاء الصلاة الفائتة، وهناك قول لبعض أهل العلم بأن المتعمد لا يقضيها على هذا الوجه، بل يتوب ويكثر من النوافل.\n\n٣. إذا فاتتك صلوات كثيرة، فضع خطة واقعية للقضاء واستفت عالما موثوقا مع بيان حالتك والمذهب الذي تتبعه. لا تجعل الندم يمنعك من المحافظة على الصلاة من الآن.\n\nقال الله تعالى: ﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا﴾ [النساء: ١٠٣]. وهذا بيان تعليمي عام وليس فتوى شخصية."
    },
    {
      id: "pillars",
      keys: /five pillars|pillars of islam|اركان الاسلام|أركان الإسلام/,
      en: "THE FIVE PILLARS OF ISLAM\n\n1. Shahadah: bearing witness that none is worthy of worship except Allah and that Muhammad is the Messenger of Allah.\n2. Salah: performing the five obligatory daily prayers.\n3. Zakah: giving the obligatory alms when its conditions are met.\n4. Sawm: fasting the month of Ramadan.\n5. Hajj: pilgrimage to Makkah once in a lifetime for those who are able to undertake it.\n\nStudy prompt: Can you explain each pillar in your own words? The five pillars are mentioned in the well-known Hadith of Ibn Umar (Sahih al-Bukhari 8; Sahih Muslim 16).",
      ar: "أركان الإسلام الخمسة\n\n١. الشهادتان: شهادة أن لا إله إلا الله وأن محمدا رسول الله.\n٢. الصلاة: إقامة الصلوات الخمس المفروضة.\n٣. الزكاة: إخراج الزكاة الواجبة عند تحقق شروطها.\n٤. الصوم: صيام شهر رمضان.\n٥. الحج: حج بيت الله الحرام مرة في العمر على المستطيع.\n\nللمراجعة: حديث ابن عمر في أركان الإسلام (صحيح البخاري ٨، وصحيح مسلم ١٦)."
    },
    {
      id: "salah",
      keys: /salah|salat|prayer|الصلاة|الصلاة/,
      en: "SALAH (THE PRAYER)\n\nSalah is the prescribed act of worship performed by Muslims at five appointed times each day. It includes standing, recitation, bowing and prostration, with remembrance and humility before Allah.\n\nA learner should study the conditions of prayer, purification, its essential pillars, and what invalidates it with a qualified teacher. The Qur'an describes prayer as an obligation at appointed times (4:103).\n\nPractice: Learn the names and times of the five prayers, then study wudu and the practical sequence of salah.",
      ar: "الصلاة\n\nالصلاة عبادة مفروضة على المسلم في أوقات معلومة، وتشتمل على القيام والقراءة والركوع والسجود وذكر الله تعالى والخشوع له.\n\nينبغي للمتعلم دراسة شروط الصلاة والطهارة وأركانها ومبطلاتها على يد معلم مؤهل. قال الله تعالى: ﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا﴾ [النساء: ١٠٣].\n\nتدرب على معرفة أسماء الصلوات الخمس وأوقاتها، ثم تعلم الوضوء وصفة الصلاة."
    },
    {
      id: "wudu",
      keys: /wudu|ablution|وضوء|الوضوء|purification|طهارة/,
      en: "WUDU (ABLUTION)\n\nWudu is the prescribed purification before salah and certain acts of worship. The Qur'an explains the main washing and wiping actions in Surah al-Ma'idah 5:6.\n\nStudy the obligations and recommended actions of wudu according to the school you are learning, and practise in order with a teacher. Avoid assuming that every small doubt invalidates your purification.",
      ar: "الوضوء\n\nالوضوء طهارة شرعية تكون قبل الصلاة وغيرها مما تشترط له الطهارة. وقد بين الله تعالى أحكام الوضوء في سورة المائدة، الآية ٦.\n\nتعلم فرائض الوضوء وسننه وصفته العملية وفق المذهب الذي تدرسه، وتدرب عليها مع معلم. ولا تلتفت إلى الوساوس والشكوك المتكررة بلا دليل."
    },
    {
      id: "fasting",
      keys: /fast(ing)?|sawm|ramadan|صوم|الصيام|رمضان/,
      en: "FASTING IN RAMADAN\n\nFasting Ramadan is one of the five pillars of Islam. From dawn until sunset, the fasting person abstains from food, drink and marital relations, while seeking Allah's pleasure and guarding the tongue and behaviour. Qur'an 2:183 establishes the obligation of fasting.\n\nThere are exemptions and detailed rulings for illness, travel, menstruation, pregnancy and other circumstances. Ask a qualified scholar about your personal situation.",
      ar: "الصيام في رمضان\n\nصيام شهر رمضان ركن من أركان الإسلام. ويمتنع الصائم من طلوع الفجر إلى غروب الشمس عن المفطرات، محتسبا الأجر عند الله، مع حفظ اللسان والجوارح. قال الله تعالى في وجوب الصيام: [البقرة: ١٨٣].\n\nوللمريض والمسافر وغيرهما أحكام ورخص وتفصيلات؛ فاسأل عالما مؤهلا عن حالتك الخاصة."
    },
    {
      id: "quran",
      keys: /qur'?an|quran|قرآن|القرآن|tajweed|تجويد/,
      en: "STUDYING THE QUR'AN\n\nThe Qur'an is the revelation of Allah to Prophet Muhammad ﷺ. A sound learning path includes: (1) learning to recite accurately with a qualified teacher, (2) studying vocabulary and meanings, (3) reading reliable tafsir, and (4) reflecting on how its guidance should shape conduct.\n\nTajweed is the study and practice of giving the Qur'anic letters their proper articulation and characteristics. Do not rely on text alone for correcting pronunciation; listen to and recite to a competent teacher.",
      ar: "دراسة القرآن الكريم\n\nالقرآن كلام الله المنزل على نبيه محمد ﷺ. ومنهج دراسته يشمل: تصحيح التلاوة على معلم متقن، وتعلم المفردات والمعاني، والرجوع إلى كتب التفسير الموثوقة، والعمل بهداياته.\n\nوالتجويد هو إعطاء الحروف حقها ومستحقها من المخارج والصفات. ولا يكفي النص وحده لتصحيح النطق؛ بل ينبغي التلقي والمشافهة على معلم متقن."
    },
    {
      id: "hadith",
      keys: /hadith|sunnah|حديث|السنة|الحديث/,
      en: "INTRODUCTION TO HADITH\n\nHadith reports describe the sayings, actions, approvals and characteristics of Prophet Muhammad ﷺ. Hadith studies examine the chain of narrators (isnad) and the text (matn), including narrator reliability and continuity.\n\nWhen studying a narration, check its wording, source and grading in recognised references. A quotation circulating online should not automatically be attributed to the Prophet ﷺ.",
      ar: "مقدمة في علم الحديث\n\nالحديث ما أضيف إلى النبي ﷺ من قول أو فعل أو تقرير أو صفة. ويدرس المحدثون الإسناد والمتن، واتصال السند وأحوال الرواة.\n\nعند دراسة حديث، تحقق من لفظه ومصدره وحكم أهل الاختصاص عليه، ولا تنسب كل عبارة منتشرة إلى النبي ﷺ دون تثبت."
    },
    {
      id: "arabic",
      keys: /arabic|nahw|grammar|نحو|النحو|لغة عربية|اللغة العربية/,
      en: "ARABIC GRAMMAR (NAHW)\n\nNahw studies the function of words in a sentence and the grammatical endings that may change according to their role. Begin with the three broad word classes: ism (noun), fi'l (verb) and harf (particle). Then study nominal and verbal sentences, subject and predicate, and basic i'rab.\n\nExample: زيدٌ قائمٌ — Zayd is standing. زيدٌ is the subject (mubtada') and قائمٌ is the predicate (khabar).",
      ar: "مقدمة في النحو\n\nالنحو علم يبحث في أحوال أواخر الكلمات العربية من حيث الإعراب والبناء، ووظائف الكلمات في الجملة. وأقسام الكلمة ثلاثة: اسم وفعل وحرف.\n\nمثال: زيدٌ قائمٌ. زيدٌ مبتدأ، وقائمٌ خبر. ابدأ بدراسة الجملة الاسمية والفعلية، ثم الفاعل والمفعول به وعلامات الإعراب."
    },
    {
      id: "sarf",
      keys: /sarf|morphology|صرف|الصرف/,
      en: "ARABIC MORPHOLOGY (SARF)\n\nSarf studies how Arabic word forms are built and how a root changes to express related meanings. For example, the root ك ت ب is connected with writing: كَتَبَ (he wrote), كِتَاب (book), كَاتِب (writer), مَكْتُوب (written).\n\nBegin with past and present verbs, the basic triliteral patterns, and the active and passive participles.",
      ar: "مقدمة في علم الصرف\n\nالصرف علم يبحث في بنية الكلمة وما يطرأ عليها من تغيير لبيان المعاني. مثال الجذر ك ت ب: كَتَبَ، كِتَاب، كَاتِب، مَكْتُوب.\n\nابدأ بالفعل الماضي والمضارع، وأوزان الفعل الثلاثي، واسم الفاعل واسم المفعول."
    },
    {
      id: "zakah",
      keys: /zakah|zakat|charity|زكاة|الزكاة/,
      en: "ZAKAH\n\nZakah is an obligatory act of worship and one of the five pillars of Islam. It is due on qualifying wealth when the relevant conditions are met, and it is distributed to the categories identified in Qur'an 9:60.\n\nThe calculation depends on the type of wealth, amount, ownership period and other details. Use a reliable local scholar or qualified zakah adviser for a personal calculation.",
      ar: "الزكاة\n\nالزكاة عبادة مالية واجبة وركن من أركان الإسلام، وتجب في الأموال التي تحققت فيها شروطها. وقد بين الله مصارفها في سورة التوبة، الآية ٦٠.\n\nوتختلف طريقة الحساب باختلاف نوع المال ومقداره وشروط الوجوب؛ فاستعن بعالم موثوق أو مختص لحساب زكاتك."
    },
    {
      id: "hajj",
      keys: /hajj|pilgrimage|حج|الحج|مكة/,
      en: "HAJJ\n\nHajj is the pilgrimage to the Sacred House in Makkah, obligatory once in a lifetime for a Muslim who is able to perform it. Its rites include ihram, standing at Arafah, tawaf and other prescribed acts. Qur'an 3:97 mentions the duty of pilgrimage for those able to find a way.\n\nHajj has detailed practical rulings. Learn its sequence from a qualified teacher or a reliable official Hajj guide before travelling.",
      ar: "الحج\n\nالحج قصد بيت الله الحرام لأداء مناسك مخصوصة، وهو واجب مرة في العمر على المسلم المستطيع. ومن أعماله الإحرام والوقوف بعرفة والطواف وغيرها من المناسك. قال الله تعالى: [آل عمران: ٩٧].\n\nوللحج أحكام تفصيلية؛ فتعلم صفة المناسك من معلم مؤهل أو دليل موثوق قبل السفر."
    }
  ];

  function setLabels() {
    const ar = document.documentElement.lang === "ar";
    const mode = document.querySelector('[data-i18n="demoAssistant"]');
    const note = document.querySelector(".demo-note");
    if (mode) mode.textContent = ar ? "مدرس مباشر من Groq · مكتبة احتياطية" : "Groq live tutor · Local library backup";
    if (note) note.textContent = ar
      ? "يستخدم المدرس المباشر حدود Groq المجانية عند توفرها. عند تعذر الخدمة، يبحث التطبيق في مكتبة الدروس المحلية. الإجابات التعليمية ليست فتوى."
      : "Live answers use Groq's available free-tier limits. If the service is unavailable or its limit is reached, IlmPath searches its local study library. Educational support, not a fatwa.";
  }

  function addMessage(type, content, label) {
    const row = document.createElement("div");
    row.className = "message " + (type === "user" ? "user" : "assistant");
    const avatar = document.createElement("span");
    avatar.className = "message-avatar";
    avatar.textContent = type === "user" ? "S" : "✧";
    const body = document.createElement("div");
    const small = document.createElement("small");
    small.textContent = label || (type === "user" ? (document.documentElement.lang === "ar" ? "أنت" : "YOU") : "ILMPATH AI");
    const p = document.createElement("p");
    p.textContent = content;
    body.append(small, p);
    row.append(avatar, body);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  }

  function findCard(question) {
    return cards.find(card => card.keys.test(question));
  }

  function answerQuestion(question) {
    const ar = document.documentElement.lang === "ar";
    const card = findCard(question);
    if (card) return ar ? card.ar : card.en;
    const words = question.toLowerCase().split(/[^\\p{L}\\p{N}]+/u).filter(word => word.length > 2);
    const related = cards.filter(card => words.some(word => card.keys.test(word))).slice(0, 3);
    if (related.length) {
      return (ar ? "وجدت موضوعات قريبة في مكتبة التعلم:\\n" : "I found related topics in the study library:\\n") +
        related.map(card => "• " + (ar ? card.ar.split("\\n")[0] : card.en.split("\\n")[0])).join("\\n") +
        (ar ? "\\n\\nاكتب اسم الموضوع بوضوح لأعرض ملخصه." : "\\n\\nType one of these topic names more specifically to open its study note.");
    }
    return ar
      ? "لم أجد بعد مادة مناسبة لهذا السؤال في المكتبة التعليمية المجانية. جرّب: التوحيد، الصلاة، الوضوء، الصيام، القرآن، الحديث، النحو أو الصرف."
      : "This topic is not yet covered in the local study library. Try Tawheed, Salah, Wudu, fasting, Qur'an, Hadith, Nahw or Sarf. The live tutor may still be able to answer it.";
  }

  async function sendQuestion(question) {
    const language = document.documentElement.lang === "ar" ? "ar" : "en";
    const level = document.getElementById("levelSelect")?.value || "General learner";
    const history = conversation.slice(-8);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, language, level, history })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.answer) throw new Error(data.error || "Groq is unavailable");
      conversation.push({ role: "user", content: question }, { role: "assistant", content: data.answer });
      addMessage("assistant", data.answer, "ILMPATH AI · GROQ");
    } catch (error) {
      const fallback = answerQuestion(question);
      conversation.push({ role: "user", content: question }, { role: "assistant", content: fallback });
      addMessage("assistant", fallback, language === "ar" ? "مكتبة التعلم المحلية · وضع احتياطي" : "LOCAL STUDY LIBRARY · FALLBACK");
    }
  }

  setLabels();
  document.getElementById("langBtn")?.addEventListener("click", () => setTimeout(setLabels, 0));

  document.addEventListener("submit", async event => {
    if (event.target !== form) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    addMessage("user", question);
    if (sendButton) sendButton.disabled = true;
    const loading = addMessage("assistant", document.documentElement.lang === "ar" ? "جارٍ الاتصال بمدرس IlmPath..." : "Connecting to the IlmPath tutor...");
    try {
      await sendQuestion(question);
    } finally {
      loading.remove();
      if (sendButton) sendButton.disabled = false;
      input.focus();
    }
  }, true);
})();