// ===============================
// تبديل اللغة + تبديل الثيم
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const langToggleBtn = document.getElementById("langToggleBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  const htmlEl = document.documentElement;
  const bodyEl = document.body;

  let currentLang = "ar"; // اللغة الافتراضية
  let currentTheme = "dark"; // الثيم الافتراضي

  // --------- دالة تحديث اللغة ---------
  function updateLanguage() {
    const arElements = document.querySelectorAll(".lang-ar");
    const enElements = document.querySelectorAll(".lang-en");

    if (currentLang === "ar") {
      // إظهار العربي
      arElements.forEach((el) => el.classList.remove("d-none"));
      // إخفاء الإنجليزي
      enElements.forEach((el) => el.classList.add("d-none"));

      // اتجاه الصفحة عربي
      htmlEl.setAttribute("lang", "ar");
      htmlEl.setAttribute("dir", "rtl");
      bodyEl.classList.add("lang-ar-active");
      bodyEl.classList.remove("lang-en-active");
    } else {
      // إظهار الإنجليزي
      enElements.forEach((el) => el.classList.remove("d-none"));
      // إخفاء العربي
      arElements.forEach((el) => el.classList.add("d-none"));

      // اتجاه الصفحة إنجليزي
      htmlEl.setAttribute("lang", "en");
      htmlEl.setAttribute("dir", "ltr");
      bodyEl.classList.add("lang-en-active");
      bodyEl.classList.remove("lang-ar-active");
    }

    // تحديث نصوص خيارات نوع الموقع في الفورم
    if (contactTypeSelect) {
      const map = contactTypeLabels[currentLang];
      Array.from(contactTypeSelect.options).forEach((opt) => {
        const key = opt.value;
        if (map[key]) opt.textContent = map[key];
      });
    }
  }

  // --------- دالة تحديث الثيم ---------
  function updateTheme() {
    if (currentTheme === "light") {
      bodyEl.classList.add("theme-light");
      bodyEl.classList.remove("theme-dark");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "🌙"; // إشارة إن الضغط سيحوّل إلى دارك
      }
    } else {
      bodyEl.classList.add("theme-dark");
      bodyEl.classList.remove("theme-light");
      if (themeToggleBtn) {
        themeToggleBtn.textContent = "☀️"; // إشارة إن الضغط سيحوّل إلى لايت
      }
    }
  }

  // --------- حدث زر تغيير اللغة ---------
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", function () {
      currentLang = currentLang === "ar" ? "en" : "ar";
      updateLanguage();
    });
  }

  // ---------  تغيير اللغة للخيارات ---------
    const contactTypeSelect = document.getElementById("contactType");
  const contactTypeLabels = {
    ar: {
      portfolio: "بورتفوليو شخصي",
      landing: "موقع تعريفي لمشروع صغير",
      improve: "تحسين موقع موجود",
    },
    en: {
      portfolio: "Personal portfolio",
      landing: "Landing page for a project",
      improve: "Improve an existing site",
    },
  };

  // --------- حدث زر تغيير الثيم ---------
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      updateTheme();
    });
  }

  // --------- إغلاق قائمة الجوال عند الضغط خارجها أو على رابط ---------
  const navbarCollapse = document.getElementById("mainNavbar");
  const navbarToggler = document.querySelector(".navbar-toggler");

  if (navbarCollapse && navbarToggler && typeof bootstrap !== "undefined") {
    // الضغط خارج القائمة
    document.addEventListener("click", function (e) {
      const clickInsideMenu = navbarCollapse.contains(e.target);
      const clickOnToggler = navbarToggler.contains(e.target);

      if (!clickInsideMenu && !clickOnToggler && navbarCollapse.classList.contains("show")) {
        const bsCollapse =
          bootstrap.Collapse.getInstance(navbarCollapse) ||
          new bootstrap.Collapse(navbarCollapse, { toggle: false });
        bsCollapse.hide();
      }
    });

    // الضغط على أي رابط داخل القائمة
    navbarCollapse.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992 && navbarCollapse.classList.contains("show")) {
          const bsCollapse =
            bootstrap.Collapse.getInstance(navbarCollapse) ||
            new bootstrap.Collapse(navbarCollapse, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }

  // ضبط سنة الفوتر تلقائياً
  const yearNow = new Date().getFullYear();
  const footerYear = document.getElementById("footerYear");
  const footerYearEn = document.getElementById("footerYearEn");
  if (footerYear) footerYear.textContent = yearNow;
  if (footerYearEn) footerYearEn.textContent = yearNow;

  // --------- تهيئة أولية ---------
  updateLanguage();
  updateTheme();

  const form = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  const submitBtn = document.getElementById('cf_submit');

  if (form && submitBtn && success) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      // تعطيل الزر أثناء الإرسال
      submitBtn.disabled = true;
      const oldText = submitBtn.textContent;
      submitBtn.textContent = 'جارٍ الإرسال...';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          success.classList.remove('d-none');
          form.reset();
          success.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          alert('تعذر إرسال الرسالة حالياً. جرّبي لاحقًا أو تواصلي عبر واتساب.');
        }
      } catch (err) {
        alert('حدث خطأ غير متوقع. تواصلي عبر واتساب مؤقتًا.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = oldText;
      }
    });
  }
});
