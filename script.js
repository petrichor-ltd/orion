const DEMO_EMAIL = "toby.liao.software@gmail.com";
const SHOW_DEMO_BOOKING = 0;

const translations = {
  zh: {
    meta: {
      title: "Orion AI｜香氣與腦波的感官體驗",
      description:
        "戴上輕巧頭帶，跟著引導感受不同香氣。Orion 記錄當下的腦波反應，讓你多一個認識感受的角度，留下一份可以回看的體驗紀錄。",
    },
    aria: {
      home: "Orion 首頁",
      primaryNav: "主要導覽",
      mobileNav: "行動版導覽",
      openMenu: "開啟選單",
      closeMenu: "關閉選單",
      language: "語言切換",
      demoIntents: "預約目的",
      leadForm: "Orion 展示預約表單",
      enlargeReport: "放大查看體驗紀錄範例",
      closeReport: "關閉體驗紀錄",
    },
    nav: {
      workflow: "體驗方式",
      report: "體驗紀錄",
      questions: "常見問題",
      skip: "跳至主要內容",
    },
    cta: {
      demo: "預約展示",
      workflow: "探索體驗方式",
      report: "查看紀錄範例",
      enlargeReport: "放大查看紀錄",
    },
    hero: {
      kicker: "香氣 × 腦波體驗",
      title: "Orion AI",
      tagline: "從一縷香氣，\n多認識自己一點。",
      body:
        "戴上頭帶，跟著引導感受香氣。\n用腦波紀錄，回看當下的反應。",
    },
    thesis: {
      kicker: "把體驗留下來",
      title: "體驗之後，留下什麼？",
      body:
        "體驗紀錄整理當下的腦波變化，讓你回看不同香氣的反應，和自己的感受一起理解。",
      point1: "回看體驗當下的變化",
      point2: "比較不同香氣的反應",
      point3: "留存一份完整體驗報告",
      previewLabel: "一份可以留存的體驗紀錄",
      example: "畫面為模擬資料示意，非實際體驗結果。",
      caption: "Orion 體驗紀錄範例",
      dialogTitle: "體驗紀錄範例",
    },
    workflow: {
      kicker: "認識 Orion",
      title: "三步開始，體驗香氣。",
      body: "不需要懂腦波。跟著現場人員與畫面引導，感受香氣，回看自己的體驗。",
      caption: "輕巧配戴，讓注意力回到當下。",
    },
    step1: {
      title: "戴上頭帶",
      body: "由現場人員協助配戴，跟著畫面完成準備。",
    },
    step2: {
      title: "感受香氣",
      body: "依照畫面與語音引導，依序嗅聞與休息。",
    },
    step3: {
      title: "回看體驗",
      body: "看看不同香氣的反應紀錄，也保留自己的感受。",
    },
    team: {
      kicker: "關於團隊",
      title: "Orion AI Lab",
      body:
        "Orion AI Lab 由跨領域的夥伴共同打造，持續打磨配戴、引導與紀錄的每個細節，讓香氣體驗清楚、自然。",
      partner: "關於產品與體驗，歡迎洽詢我們的合作夥伴。",
    },
    faq: {
      kicker: "開始之前",
      title: "關於體驗，你可能想知道。",
      q1: "需要懂腦波，才能體驗嗎？",
      a1: "不需要。現場人員會協助準備，再跟著畫面與語音引導，感受香氣即可。",
      q2: "這份紀錄能告訴我什麼？",
      a2: "它呈現當次體驗中，不同香氣相對於起始狀態的腦波反應，提供感受之外的參考，不代表喜好、療效或最適合你的香氣。",
      q3: "這是醫療檢測嗎？",
      a3: "不是。Orion 用於研究與產品體驗評估，不作為醫療診斷或治療依據。",
    },
    contact: {
      kicker: "預約展示",
      title: "預約 Orion 展示。",
      body:
        "留下資訊，我們會安排展示、測試體驗或合作討論。送出後會開啟預填郵件。",
      intent1: "產品展示",
      intent2: "測試體驗",
      intent3: "研究合作",
      intent4: "資金與策略合作",
      emailFallback: "或直接寄信至 toby.liao.software@gmail.com",
    },
    form: {
      name: "姓名",
      namePlaceholder: "你的姓名",
      email: "電子郵件",
      emailPlaceholder: "name@company.com",
      role: "你的身分",
      intent: "預約目的",
      message: "備註",
      messagePlaceholder: "簡短說明你想了解的展示、測試或合作情境。",
      selectPlaceholder: "請選擇",
      rolePartner: "資金與策略合作方",
      roleResearch: "研究單位",
      roleBrand: "香氛品牌",
      roleWellness: "身心健康與診所場域",
      roleOther: "其他",
      intentDemo: "產品展示",
      intentTest: "測試體驗",
      intentCollab: "研究合作",
      intentStrategy: "資金與策略合作",
      submit: "產生預約郵件",
      helper: "送出後會開啟你的電子郵件應用程式，內容已預填給 Orion 團隊。",
      status: "正在開啟電子郵件應用程式。如果沒有跳出視窗，請確認瀏覽器是否封鎖郵件連結。",
      blank: "未填寫",
      mailSubject: "Orion 展示與合作洽談",
      mailIntro: "你好，Orion 團隊：",
      mailRequest: "我想預約 Orion 的產品展示 / 測試體驗 / 合作洽談，以下是我的資訊：",
      mailName: "姓名",
      mailEmail: "電子郵件",
      mailRole: "身分",
      mailIntent: "預約目的",
      mailMessage: "備註",
      mailClosing: "謝謝，期待與你們聯絡。",
    },
    footer: {
      product: "香氣，感受，多一點了解。",
      summary: "僅用於研究與產品評估，不作為醫療診斷工具。",
    },
    alt: {
      hero: "Orion 香氣體驗產品情境，包含頭帶、香氣組與平板",
      eegDevice: "輕巧的腦波頭帶",
      reportScreen: "Orion 體驗紀錄完整範例，使用模擬資料",
      reportPreview: "Orion 體驗紀錄摘要範例，使用模擬資料",
      kit: "香氣體驗套組，包含頭帶、香氣組與平板",
    },
  },
  en: {
    meta: {
      title: "Orion AI | A New Way to Experience Scent",
      description:
        "Explore scents with a lightweight headband and gentle guidance. Orion records your brainwave responses, creating a personal experience record to revisit.",
    },
    aria: {
      home: "Orion home",
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language switch",
      demoIntents: "Reason for booking",
      leadForm: "Orion demo request form",
      enlargeReport: "Enlarge the sample experience record",
      closeReport: "Close experience record",
    },
    nav: {
      workflow: "The experience",
      report: "Your record",
      questions: "Questions",
      skip: "Skip to main content",
    },
    cta: {
      demo: "Book a demo",
      workflow: "Explore the experience",
      report: "View a sample record.",
      enlargeReport: "Enlarge the record.",
    },
    hero: {
      kicker: "Scent meets brainwaves",
      title: "Orion AI",
      tagline: "Discover scent.\nNotice your response.",
      body:
        "Wear the headband. Explore scents.\nRevisit your brainwave responses.",
    },
    thesis: {
      kicker: "A moment to revisit",
      title: "What can you take away?",
      body:
        "Your record brings together brainwave changes during the experience, so you can revisit responses to different scents alongside your own impressions.",
      point1: "Look back at changes during your experience",
      point2: "Compare responses to different scents",
      point3: "Keep a complete report of your experience",
      previewLabel: "A record to keep.",
      example: "Illustration with simulated data, not actual experience results.",
      caption: "Sample Orion experience record",
      dialogTitle: "Sample experience record",
    },
    workflow: {
      kicker: "Meet Orion",
      title: "Three steps to experience Orion.",
      body: "No brainwave knowledge needed. Follow the on-site team and screen guidance, explore scents, and look back on your experience.",
      caption: "A lightweight fit, so you can focus on the moment.",
    },
    step1: {
      title: "Put on the headband",
      body: "Our on-site team will help you put it on. Follow the screen to get ready.",
    },
    step2: {
      title: "Explore the scents",
      body: "Follow the screen and voice guidance, with a pause to rest between scents.",
    },
    step3: {
      title: "Look back on your experience",
      body: "Review your responses to different scents, alongside your own impressions.",
    },
    team: {
      kicker: "The team.",
      title: "Orion AI Lab",
      body:
        "Orion AI Lab brings together a multidisciplinary team to refine every detail, from fit and guidance to records you can revisit.",
      partner: "For product and experience enquiries, speak with an Orion partner.",
    },
    faq: {
      kicker: "Before you begin.",
      title: "A few things to know.",
      q1: "Do I need to understand brainwaves to take part?",
      a1: "No. Our on-site team will help you get ready. Then just follow the screen and voice guidance as you explore the scents.",
      q2: "What can this record tell me?",
      a2: "It shows your brainwave responses to different scents during that experience, compared with your starting state. It offers another perspective alongside your impressions, not a measure of preference, health benefits, or which scent suits you best.",
      q3: "Is this a medical test?",
      a3: "No. Orion is for research and product experience evaluation, not for medical diagnosis or treatment decisions.",
    },
    contact: {
      kicker: "Book a demo",
      title: "Book an Orion demo.",
      body:
        "Leave your information and we will arrange a demo, test experience, or partnership conversation. Submitting opens a pre-filled email.",
      intent1: "Product demo",
      intent2: "Test experience",
      intent3: "Research partnership",
      intent4: "Funding and strategy",
      emailFallback: "Or email toby.liao.software@gmail.com directly",
    },
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "name@company.com",
      role: "Your role",
      intent: "Request type",
      message: "Notes",
      messagePlaceholder: "Briefly describe the demo, test, or partnership context you want to discuss.",
      selectPlaceholder: "Select one",
      rolePartner: "Funding or strategic partner",
      roleResearch: "Research team",
      roleBrand: "Fragrance brand",
      roleWellness: "Wellness or clinic setting",
      roleOther: "Other",
      intentDemo: "Product demo",
      intentTest: "Test experience",
      intentCollab: "Research partnership",
      intentStrategy: "Funding and strategic partnership",
      submit: "Create demo email",
      helper: "Submitting opens your email app with a pre-filled message to the Orion team.",
      status: "Opening your email app. If nothing appears, check whether your browser blocks mailto links.",
      blank: "Not provided",
      mailSubject: "Orion demo and partnership request",
      mailIntro: "Hello Orion team,",
      mailRequest: "I would like to request an Orion product demo / test experience / partnership conversation. Here is my information:",
      mailName: "Name",
      mailEmail: "Email",
      mailRole: "Role",
      mailIntent: "Request type",
      mailMessage: "Notes",
      mailClosing: "Thank you. I look forward to speaking with you.",
    },
    footer: {
      product: "Scent. Senses. A little more understanding.",
      summary: "Research and product evaluation only. Not for medical diagnosis.",
    },
    alt: {
      hero: "Orion scent experience setup with a headband, scent set, and tablet",
      eegDevice: "Lightweight brainwave headband",
      reportScreen: "Complete sample Orion experience record with simulated data",
      reportPreview: "Sample Orion experience record overview with simulated data",
      kit: "Scent experience kit with a headband, scent set, and tablet",
    },
  },
};

const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const leadForm = document.querySelector("[data-lead-form]");
const formStatus = document.querySelector("[data-form-status]");
const demoBookingElements = document.querySelectorAll("[data-demo-booking]");

const getValue = (language, key) =>
  key.split(".").reduce((value, part) => (value ? value[part] : undefined), translations[language]);

const getCurrentLanguage = () => (document.documentElement.lang === "en" ? "en" : "zh");

const getLanguageFromUrl = () =>
  new URL(window.location.href).searchParams.get("lang") === "en" ? "en" : "zh";

const applyDemoBookingVisibility = () => {
  const isVisible = SHOW_DEMO_BOOKING === 1;
  document.documentElement.dataset.demoBookingEnabled = isVisible ? "1" : "0";
  demoBookingElements.forEach((element) => {
    element.hidden = !isVisible;
  });
};

const optionLabelKeys = {
  role: {
    partner: "form.rolePartner",
    research: "form.roleResearch",
    brand: "form.roleBrand",
    wellness: "form.roleWellness",
    other: "form.roleOther",
  },
  intent: {
    demo: "form.intentDemo",
    test: "form.intentTest",
    collab: "form.intentCollab",
    strategy: "form.intentStrategy",
  },
};

const getOptionLabel = (group, value, language) => {
  const key = optionLabelKeys[group]?.[value];
  return key ? getValue(language, key) : value;
};

const buildLeadMailto = (formData, language = getCurrentLanguage()) => {
  const copy = translations[language].form;
  const name = String(formData.get("name") || "").trim() || copy.blank;
  const email = String(formData.get("email") || "").trim() || copy.blank;
  const roleValue = String(formData.get("role") || "").trim();
  const intentValue = String(formData.get("intent") || "").trim();
  const message = String(formData.get("message") || "").trim() || copy.blank;
  const role = roleValue ? getOptionLabel("role", roleValue, language) : copy.blank;
  const intent = intentValue ? getOptionLabel("intent", intentValue, language) : copy.blank;
  const body = [
    copy.mailIntro,
    "",
    copy.mailRequest,
    "",
    `${copy.mailName}: ${name}`,
    `${copy.mailEmail}: ${email}`,
    `${copy.mailRole}: ${role}`,
    `${copy.mailIntent}: ${intent}`,
    `${copy.mailMessage}: ${message}`,
    "",
    copy.mailClosing,
  ].join("\n");

  return `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(body)}`;
};

window.OrionConfig = { showDemoBooking: SHOW_DEMO_BOOKING === 1 };
window.OrionLead = { buildMailto: buildLeadMailto };

const updateMenuLabel = () => {
  if (!menuButton) return;
  const language = getCurrentLanguage();
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-label", getValue(language, isOpen ? "aria.closeMenu" : "aria.openMenu"));
};

const applyLanguage = (language) => {
  const nextLanguage = language === "en" ? "en" : "zh";
  document.documentElement.lang = nextLanguage === "zh" ? "zh-Hant" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getValue(nextLanguage, element.dataset.i18n);
    if (value !== undefined) element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((pair) => {
      const [attribute, key] = pair.split(":");
      const value = getValue(nextLanguage, key);
      if (attribute && value !== undefined) element.setAttribute(attribute, value);
    });
  });

  document.querySelectorAll("[data-localized-image]").forEach((picture) => {
    picture.querySelectorAll("source").forEach((source) => {
      const srcset = source.getAttribute(`data-${nextLanguage}-srcset`);
      if (srcset) source.setAttribute("srcset", srcset);
    });
    const image = picture.matches("img") ? picture : picture.querySelector("img");
    if (!image) return;
    const src = image.getAttribute(`data-${nextLanguage}-src`);
    const srcset = image.getAttribute(`data-${nextLanguage}-srcset`);
    if (src) image.setAttribute("src", src);
    if (srcset) image.setAttribute("srcset", srcset);
    ["width", "height"].forEach((dimension) => {
      const value = image.getAttribute(`data-${nextLanguage}-${dimension}`);
      if (value) image.setAttribute(dimension, value);
    });
    if (src && picture.dataset.localizedImage === "report-detail") {
      document.querySelectorAll("a[data-report-open]").forEach((link) => {
        link.setAttribute("href", src);
      });
    }
  });

  const canonicalUrl = new URL("https://orion.petrichors.xyz/");
  canonicalUrl.searchParams.set("lang", nextLanguage);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl.href);
  document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonicalUrl.href);
  document
    .querySelector('meta[property="og:locale"]')
    ?.setAttribute("content", nextLanguage === "zh" ? "zh_TW" : "en_US");

  document.querySelectorAll("[data-contact-link]").forEach((link) => {
    link.href = `mailto:${DEMO_EMAIL}`;
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langOption === nextLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  updateMenuLabel();
};

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.langOption === "en" ? "en" : "zh";
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    if (url.href !== window.location.href) window.history.pushState(window.history.state, "", url);
    applyLanguage(language);
  });
});

window.addEventListener("popstate", () => applyLanguage(getLanguageFromUrl()));

if (SHOW_DEMO_BOOKING === 1 && leadForm) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const mailto = buildLeadMailto(new FormData(leadForm), getCurrentLanguage());
    leadForm.dataset.lastMailto = mailto;
    if (formStatus) formStatus.textContent = getValue(getCurrentLanguage(), "form.status");
    window.location.href = mailto;
  });
}

if (menuButton && mobileNav) {
  const mobileMenuQuery = window.matchMedia("(max-width: 980px)");
  const setMenuOpen = (isOpen, restoreFocus = false) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    mobileNav.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    updateMenuLabel();
    if (restoreFocus) menuButton.focus();
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(mobileMenuQuery.matches && menuButton.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menuButton.getAttribute("aria-expanded") !== "true") return;
    event.preventDefault();
    setMenuOpen(false, true);
  });

  document.addEventListener("click", (event) => {
    if (menuButton.contains(event.target) || mobileNav.contains(event.target)) return;
    setMenuOpen(false, mobileNav.contains(document.activeElement));
  });

  document.addEventListener("focusin", (event) => {
    if (menuButton.contains(event.target) || mobileNav.contains(event.target)) return;
    if (menuButton.getAttribute("aria-expanded") === "true") setMenuOpen(false);
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link) return;
    setMenuOpen(false);

    const url = new URL(link.href, window.location.href);
    const currentUrl = new URL(window.location.href);
    if (url.origin !== currentUrl.origin || url.pathname !== currentUrl.pathname || url.search !== currentUrl.search || !url.hash) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
  });

  mobileMenuQuery.addEventListener("change", () => setMenuOpen(false));
  setMenuOpen(false);
  document.documentElement.classList.add("js-ready");
}

const reportDialog = document.querySelector("[data-report-dialog]");

if (reportDialog && typeof reportDialog.showModal === "function" && typeof reportDialog.close === "function") {
  document.querySelectorAll("[data-report-open]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!reportDialog.open) reportDialog.showModal();
    });
  });

  reportDialog.querySelectorAll("[data-report-close]").forEach((button) => {
    button.addEventListener("click", () => reportDialog.close());
  });

  reportDialog.addEventListener("click", (event) => {
    if (event.target !== reportDialog) return;
    const rect = reportDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      reportDialog.close();
    }
  });
}

applyDemoBookingVisibility();
applyLanguage(getLanguageFromUrl());
