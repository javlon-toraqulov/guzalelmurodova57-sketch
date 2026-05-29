const models = {
  m5: {
    key: "m5",
    image: "assets/models/bmw-m5.jpg",
    hp: 617,
    acc: 3.3,
    price: 120000,
    name: {
      uz: "BMW M5 Competition",
      ru: "BMW M5 Competition",
      en: "BMW M5 Competition"
    },
    shortDesc: {
      uz: "Quvvat, aniqlik va kundalik premium komfort uchun yaratilgan sport sedan.",
      ru: "Спортивный седан для максимальной мощности, точности и ежедневного премиального комфорта.",
      en: "A high-performance sedan built for power, precision, and everyday luxury."
    },
    details: {
      uz: "M5 Competition tezkor dinamika, aniq rul boshqaruvi va yuqori darajadagi salon qulayligini birlashtiradi.",
      ru: "M5 Competition сочетает мгновенную динамику, точное рулевое управление и высокий уровень комфорта салона.",
      en: "M5 Competition blends rapid dynamics, precise handling, and premium cabin comfort."
    }
  },
  m8: {
    key: "m8",
    image: "assets/models/bmw-m8.jpg",
    hp: 617,
    acc: 3.2,
    price: 138000,
    name: {
      uz: "BMW M8 Competition",
      ru: "BMW M8 Competition",
      en: "BMW M8 Competition"
    },
    shortDesc: {
      uz: "Gran turismo xarakterini M darajasidagi tezlik va dizayn bilan birlashtiradi.",
      ru: "Объединяет характер gran turismo с M-уровнем скорости и выразительным дизайном.",
      en: "Combines grand touring character with M-level speed and striking design."
    },
    details: {
      uz: "M8 Competition yuqori tezlik, sport ruhidagi kupening nafisligi va ilgor texnologiyalarni bir platformada beradi.",
      ru: "M8 Competition предлагает высокую скорость, элегантность спортивного купе и передовые технологии в одной платформе.",
      en: "M8 Competition delivers high speed, coupe elegance, and advanced technology in one platform."
    }
  },
  xm: {
    key: "xm",
    image: "assets/models/bmw-xm.jpg",
    hp: 644,
    acc: 4.3,
    price: 159000,
    name: {
      uz: "BMW XM",
      ru: "BMW XM",
      en: "BMW XM"
    },
    shortDesc: {
      uz: "Elektrifikatsiya va performance falsafasini premium SUV platformasida namoyish etadi.",
      ru: "Показывает философию электрификации и производительности в формате премиального SUV.",
      en: "Showcases electrified performance in a premium SUV format."
    },
    details: {
      uz: "BMW XM yuqori quvvatli gibrid yuritma, salobatli dizayn va innovatsion interyerni bitta modelda jamlaydi.",
      ru: "BMW XM объединяет мощный гибридный привод, выразительный дизайн и инновационный интерьер.",
      en: "BMW XM combines a powerful hybrid drivetrain, bold design, and an innovative interior."
    }
  }
};

const translations = {
  uz: {
    brand_region: "Uzbekistan",
    nav_models: "Models",
    nav_innovation: "Innovation",
    nav_compare: "Compare",
    nav_gallery: "Gallery",
    nav_booking: "Booking",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    hero_kicker: "BMW M Performance",
    hero_title: "BMW M: PURE PASSION",
    hero_desc: "Premium tezlik, aniq boshqaruv va haydovchilik zavqini bir sahifada his qiling.",
    hero_cta_models: "Modellarni ko'rish",
    hero_cta_booking: "Test-drive bron qilish",
    models_kicker: "M Collection",
    models_title: "BMW M Models",
    models_desc: "Har bir model maksimum quvvat va nafis komfort uchun yaratilgan.",
    label_hp: "Horsepower",
    label_acc: "0-100 km/h",
    label_price: "Narx",
    discover: "Discover",
    innovation_kicker: "Technology",
    innovation_title: "Innovation",
    feature_1_title: "xDrive Intelligent AWD",
    feature_1_desc: "Har qanday yolda maksimal tortish, nazorat va ishonchni ta'minlaydigan ilgor toliq yuritma tizimi.",
    feature_2_title: "BMW Laserlight",
    feature_2_desc: "Korinishni kuchaytiradigan va old qismga futuristik imzo beradigan aniq yoritish texnologiyasi.",
    feature_3_title: "Live Cockpit Professional",
    feature_3_desc: "Navigatsiya, performance malumotlari va aqlli ulanishni birlashtirgan toliq raqamli boshqaruv muhiti.",
    compare_kicker: "Comparison",
    compare_title: "Compare Models",
    compare_desc: "Ikki modelni tanlang va asosiy korsatkichlarni yonma-yon solishtiring.",
    compare_model_a: "Model A",
    compare_model_b: "Model B",
    compare_summary_win: "Performance bo'yicha ustun model: {model}.",
    compare_summary_tie: "{modelA} va {modelB} ko'rsatkichlari bir-biriga juda yaqin.",
    gallery_kicker: "Visual Experience",
    gallery_title: "Gallery",
    booking_kicker: "Test Drive",
    booking_title: "Booking Form",
    booking_desc: "Qulay vaqtni tanlang va test-drive uchun ariza qoldiring. Siz bilan tez orada bog'lanamiz.",
    form_name: "Ism",
    form_phone: "Telefon",
    form_email: "Email",
    form_model: "Model",
    form_date: "Sana",
    form_message: "Izoh",
    form_submit_booking: "Booking yuborish",
    form_submit_contact: "Xabar yuborish",
    form_name_ph: "Ismingiz",
    form_phone_ph: "+998 90 123 45 67",
    form_email_ph: "you@example.com",
    form_message_ph: "Qulay vaqt yoki qo'shimcha izoh",
    contact_message_ph: "Xabaringizni yozing",
    faq_kicker: "Support",
    faq_title: "FAQ",
    faq_1_q: "Test-drive qancha vaqt davom etadi?",
    faq_1_a: "Odatda 20-40 daqiqa davom etadi va oldindan tanlangan marshrut bo'yicha o'tkaziladi.",
    faq_2_q: "Narxlar yakuniymi?",
    faq_2_a: "Narxlar konfiguratsiya, opsiyalar va joriy aksiyalarga qarab o'zgarishi mumkin.",
    faq_3_q: "Qaysi hujjatlar kerak bo'ladi?",
    faq_3_a: "Shaxsni tasdiqlovchi hujjat va amaldagi haydovchilik guvohnomasi talab etiladi.",
    contact_kicker: "Connection",
    contact_title: "Contact",
    contact_desc: "Savollaringiz uchun biz bilan bog'laning yoki qisqa xabar qoldiring.",
    contact_phone_label: "Telefon:",
    contact_email_label: "Email:",
    contact_telegram_label: "Telegram:",
    contact_city_label: "Manzil:",
    contact_city_value: "Tashkent, Uzbekistan",
    back_to_top: "Yuqoriga qaytish",
    modal_kicker: "Model Details",
    price_from: "{price} dan boshlab"
  },
  ru: {
    brand_region: "Узбекистан",
    nav_models: "Модели",
    nav_innovation: "Инновации",
    nav_compare: "Сравнение",
    nav_gallery: "Галерея",
    nav_booking: "Бронирование",
    nav_faq: "FAQ",
    nav_contact: "Контакты",
    hero_kicker: "BMW M Performance",
    hero_title: "BMW M: PURE PASSION",
    hero_desc: "Почувствуйте премиальную скорость, точное управление и настоящее удовольствие от вождения.",
    hero_cta_models: "Смотреть модели",
    hero_cta_booking: "Записаться на тест-драйв",
    models_kicker: "M Collection",
    models_title: "BMW M Models",
    models_desc: "Каждая модель создана для максимальной мощности и утонченного комфорта.",
    label_hp: "Мощность",
    label_acc: "0-100 км/ч",
    label_price: "Цена",
    discover: "Подробнее",
    innovation_kicker: "Technology",
    innovation_title: "Innovation",
    feature_1_title: "xDrive Intelligent AWD",
    feature_1_desc: "Продвинутая система полного привода, обеспечивающая отличное сцепление, контроль и уверенность на любой дороге.",
    feature_2_title: "BMW Laserlight",
    feature_2_desc: "Точная технология освещения, улучшающая видимость и придающая передней части футуристичный характер.",
    feature_3_title: "Live Cockpit Professional",
    feature_3_desc: "Полностью цифровая среда водителя, объединяющая навигацию, данные производительности и интеллектуальную связь.",
    compare_kicker: "Comparison",
    compare_title: "Compare Models",
    compare_desc: "Выберите две модели и сравните ключевые характеристики в одном блоке.",
    compare_model_a: "Модель A",
    compare_model_b: "Модель B",
    compare_summary_win: "Лидер по динамике: {model}.",
    compare_summary_tie: "Показатели {modelA} и {modelB} очень близки.",
    gallery_kicker: "Visual Experience",
    gallery_title: "Gallery",
    booking_kicker: "Test Drive",
    booking_title: "Booking Form",
    booking_desc: "Выберите удобное время и оставьте заявку на тест-драйв. Мы скоро свяжемся с вами.",
    form_name: "Имя",
    form_phone: "Телефон",
    form_email: "Email",
    form_model: "Модель",
    form_date: "Дата",
    form_message: "Комментарий",
    form_submit_booking: "Отправить заявку",
    form_submit_contact: "Отправить сообщение",
    form_name_ph: "Ваше имя",
    form_phone_ph: "+998 90 123 45 67",
    form_email_ph: "you@example.com",
    form_message_ph: "Удобное время или дополнительный комментарий",
    contact_message_ph: "Напишите ваше сообщение",
    faq_kicker: "Support",
    faq_title: "FAQ",
    faq_1_q: "Сколько длится тест-драйв?",
    faq_1_a: "Обычно тест-драйв длится 20-40 минут по заранее согласованному маршруту.",
    faq_2_q: "Цены окончательные?",
    faq_2_a: "Стоимость может меняться в зависимости от комплектации, опций и текущих предложений.",
    faq_3_q: "Какие документы нужны?",
    faq_3_a: "Требуются документ, удостоверяющий личность, и действующее водительское удостоверение.",
    contact_kicker: "Connection",
    contact_title: "Contact",
    contact_desc: "Свяжитесь с нами по любым вопросам или оставьте короткое сообщение.",
    contact_phone_label: "Телефон:",
    contact_email_label: "Email:",
    contact_telegram_label: "Telegram:",
    contact_city_label: "Адрес:",
    contact_city_value: "Ташкент, Узбекистан",
    back_to_top: "Наверх",
    modal_kicker: "Детали модели",
    price_from: "от {price}"
  },
  en: {
    brand_region: "Uzbekistan",
    nav_models: "Models",
    nav_innovation: "Innovation",
    nav_compare: "Compare",
    nav_gallery: "Gallery",
    nav_booking: "Booking",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    hero_kicker: "BMW M Performance",
    hero_title: "BMW M: PURE PASSION",
    hero_desc: "Experience premium speed, precise handling, and pure driving emotion in one place.",
    hero_cta_models: "View Models",
    hero_cta_booking: "Book Test Drive",
    models_kicker: "M Collection",
    models_title: "BMW M Models",
    models_desc: "Each model is engineered for maximum power and refined comfort.",
    label_hp: "Horsepower",
    label_acc: "0-100 km/h",
    label_price: "Price",
    discover: "Discover",
    innovation_kicker: "Technology",
    innovation_title: "Innovation",
    feature_1_title: "xDrive Intelligent AWD",
    feature_1_desc: "An advanced all-wheel-drive system that delivers exceptional traction, control, and confidence on every road.",
    feature_2_title: "BMW Laserlight",
    feature_2_desc: "Precision lighting technology designed to improve visibility while giving the front design a futuristic signature look.",
    feature_3_title: "Live Cockpit Professional",
    feature_3_desc: "A fully digital driving interface that combines navigation, performance data, and intelligent connectivity in one elegant display.",
    compare_kicker: "Comparison",
    compare_title: "Compare Models",
    compare_desc: "Choose two models and compare key performance metrics side by side.",
    compare_model_a: "Model A",
    compare_model_b: "Model B",
    compare_summary_win: "Best performance pick: {model}.",
    compare_summary_tie: "{modelA} and {modelB} are very close in performance.",
    gallery_kicker: "Visual Experience",
    gallery_title: "Gallery",
    booking_kicker: "Test Drive",
    booking_title: "Booking Form",
    booking_desc: "Choose your preferred time and submit a test-drive request. We will contact you shortly.",
    form_name: "Name",
    form_phone: "Phone",
    form_email: "Email",
    form_model: "Model",
    form_date: "Date",
    form_message: "Comment",
    form_submit_booking: "Send Booking",
    form_submit_contact: "Send Message",
    form_name_ph: "Your name",
    form_phone_ph: "+998 90 123 45 67",
    form_email_ph: "you@example.com",
    form_message_ph: "Preferred time or additional note",
    contact_message_ph: "Write your message",
    faq_kicker: "Support",
    faq_title: "FAQ",
    faq_1_q: "How long does a test drive take?",
    faq_1_a: "A test drive usually lasts 20-40 minutes on a pre-selected route.",
    faq_2_q: "Are prices final?",
    faq_2_a: "Prices can change depending on configuration, options, and active offers.",
    faq_3_q: "Which documents are required?",
    faq_3_a: "A valid ID and a valid driving license are required.",
    contact_kicker: "Connection",
    contact_title: "Contact",
    contact_desc: "Reach out for any questions or leave us a short message.",
    contact_phone_label: "Phone:",
    contact_email_label: "Email:",
    contact_telegram_label: "Telegram:",
    contact_city_label: "Location:",
    contact_city_value: "Tashkent, Uzbekistan",
    back_to_top: "Back to top",
    modal_kicker: "Model Details",
    price_from: "From {price}"
  }
};

const state = {
  lang: "uz"
};

function getTranslation(key) {
  return translations[state.lang][key] ?? translations.en[key] ?? key;
}

function formatPrice(value) {
  const locale = state.lang === "ru" ? "ru-RU" : "en-US";
  const amount = `$${new Intl.NumberFormat(locale).format(value)}`;
  return getTranslation("price_from").replace("{price}", amount);
}

function applyTextTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    element.textContent = getTranslation(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    element.placeholder = getTranslation(key);
  });
}

function renderModelCards() {
  document.querySelectorAll(".model-card").forEach((card) => {
    const modelKey = card.getAttribute("data-model");
    const model = models[modelKey];
    if (!model) return;

    const nameEl = card.querySelector('[data-model-field="name"]');
    const hpEl = card.querySelector('[data-model-field="hp"]');
    const accEl = card.querySelector('[data-model-field="acc"]');
    const priceEl = card.querySelector('[data-model-field="price"]');
    const descEl = card.querySelector('[data-model-field="shortDesc"]');

    if (nameEl) nameEl.textContent = model.name[state.lang];
    if (hpEl) hpEl.textContent = `${model.hp} hp`;
    if (accEl) accEl.textContent = `${model.acc}s`;
    if (priceEl) priceEl.textContent = formatPrice(model.price);
    if (descEl) descEl.textContent = model.shortDesc[state.lang];
  });
}

function fillSelectWithModels(selectElement, selectedValue) {
  const options = Object.values(models).map((model) => {
    const option = document.createElement("option");
    option.value = model.key;
    option.textContent = model.name[state.lang];
    return option;
  });

  selectElement.innerHTML = "";
  options.forEach((option) => selectElement.append(option));

  if (selectedValue && models[selectedValue]) {
    selectElement.value = selectedValue;
  }
}

function renderCompareCards() {
  const firstSelect = document.getElementById("compare-first");
  const secondSelect = document.getElementById("compare-second");
  if (!firstSelect || !secondSelect) return;

  const firstModel = models[firstSelect.value];
  const secondModel = models[secondSelect.value];
  if (!firstModel || !secondModel) return;

  const cards = document.querySelectorAll(".compare-card");
  const firstCard = cards[0];
  const secondCard = cards[1];

  populateCompareCard(firstCard, firstModel);
  populateCompareCard(secondCard, secondModel);

  const summary = document.getElementById("compare-summary");
  if (!summary) return;

  let firstScore = 0;
  let secondScore = 0;

  if (firstModel.hp > secondModel.hp) firstScore += 1;
  if (firstModel.hp < secondModel.hp) secondScore += 1;
  if (firstModel.acc < secondModel.acc) firstScore += 1;
  if (firstModel.acc > secondModel.acc) secondScore += 1;
  if (firstModel.price < secondModel.price) firstScore += 1;
  if (firstModel.price > secondModel.price) secondScore += 1;

  if (firstScore === secondScore) {
    summary.textContent = getTranslation("compare_summary_tie")
      .replace("{modelA}", firstModel.name[state.lang])
      .replace("{modelB}", secondModel.name[state.lang]);
    return;
  }

  const winner = firstScore > secondScore ? firstModel : secondModel;
  summary.textContent = getTranslation("compare_summary_win").replace("{model}", winner.name[state.lang]);
}

function populateCompareCard(cardElement, model) {
  if (!cardElement || !model) return;
  cardElement.querySelector(".compare-model-name").textContent = model.name[state.lang];
  cardElement.querySelector(".compare-hp").textContent = `${model.hp} hp`;
  cardElement.querySelector(".compare-acc").textContent = `${model.acc}s`;
  cardElement.querySelector(".compare-price").textContent = formatPrice(model.price);
}

function syncSelects() {
  const firstSelect = document.getElementById("compare-first");
  const secondSelect = document.getElementById("compare-second");
  if (!firstSelect || !secondSelect) return;

  if (firstSelect.value === secondSelect.value) {
    const modelKeys = Object.keys(models);
    const fallback = modelKeys.find((key) => key !== firstSelect.value);
    if (fallback) secondSelect.value = fallback;
  }
}

function initializeCompareAndBooking() {
  const firstSelect = document.getElementById("compare-first");
  const secondSelect = document.getElementById("compare-second");
  const bookingSelect = document.getElementById("booking-model");
  if (!firstSelect || !secondSelect || !bookingSelect) return;

  fillSelectWithModels(firstSelect, firstSelect.value || "m5");
  fillSelectWithModels(secondSelect, secondSelect.value || "m8");
  fillSelectWithModels(bookingSelect, bookingSelect.value || "m5");
  syncSelects();
  renderCompareCards();

  firstSelect.addEventListener("change", () => {
    syncSelects();
    renderCompareCards();
  });

  secondSelect.addEventListener("change", () => {
    syncSelects();
    renderCompareCards();
  });
}

function openModelModal(modelKey) {
  const model = models[modelKey];
  const modal = document.getElementById("model-modal");
  if (!model || !modal) return;

  const modalImage = document.getElementById("modal-image");
  const modalTitle = document.getElementById("modal-title");
  const modalHp = document.getElementById("modal-hp");
  const modalAcc = document.getElementById("modal-acc");
  const modalPrice = document.getElementById("modal-price");
  const modalDescription = document.getElementById("modal-description");

  modalImage.src = model.image;
  modalImage.alt = model.name[state.lang];
  modalTitle.textContent = model.name[state.lang];
  modalHp.textContent = `${model.hp} hp`;
  modalAcc.textContent = `${model.acc}s`;
  modalPrice.textContent = formatPrice(model.price);
  modalDescription.textContent = model.details[state.lang];

  if (typeof modal.showModal === "function") {
    modal.showModal();
  } else {
    modal.setAttribute("open", "open");
  }
}

function initializeModal() {
  const modal = document.getElementById("model-modal");
  if (!modal) return;

  document.querySelectorAll(".js-open-modal").forEach((button) => {
    button.addEventListener("click", () => {
      const modelKey = button.getAttribute("data-model");
      openModelModal(modelKey);
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal && typeof modal.close === "function") {
      modal.close();
    }
  });
}

function initializeLanguageSwitcher() {
  const buttons = Array.from(document.querySelectorAll(".lang-btn"));
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLang = button.getAttribute("data-lang");
      if (!translations[selectedLang]) return;

      state.lang = selectedLang;
      buttons.forEach((langButton) => {
        langButton.classList.toggle("active", langButton === button);
      });

      applyTextTranslations();
      renderModelCards();

      const firstSelect = document.getElementById("compare-first");
      const secondSelect = document.getElementById("compare-second");
      const bookingSelect = document.getElementById("booking-model");

      if (firstSelect && secondSelect && bookingSelect) {
        const selectedFirst = firstSelect.value;
        const selectedSecond = secondSelect.value;
        const selectedBooking = bookingSelect.value;

        fillSelectWithModels(firstSelect, selectedFirst);
        fillSelectWithModels(secondSelect, selectedSecond);
        fillSelectWithModels(bookingSelect, selectedBooking);
      }

      syncSelects();
      renderCompareCards();
    });
  });
}

function initializeMobileNav() {
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  if (!nav || !toggle) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initializeDateLimit() {
  const dateInput = document.querySelector('input[type="date"]');
  if (!dateInput) return;

  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

function initializeYear() {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}

function initialize() {
  applyTextTranslations();
  renderModelCards();
  initializeCompareAndBooking();
  initializeLanguageSwitcher();
  initializeModal();
  initializeMobileNav();
  initializeDateLimit();
  initializeYear();
}

initialize();
