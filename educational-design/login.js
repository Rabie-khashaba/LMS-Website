"use strict";

const copy = {
  ar: {
    brand: "مَدار", tagline: "مساحة تعلّمك", eyebrow: "مساحتك للنمو، كل يوم",
    headline: "خطوتك القادمة،<br><em>تبدأ من هنا.</em>",
    story: "كل معرفة جديدة تفتح لك أفقًا أوسع. عُد إلى مسارك، وأكمل ما بدأت، واقترب أكثر من طموحك.",
    journey: "رحلة تعلّم على طريقتك", journeyDetail: "مسارات واضحة. تقدّم ملموس. طموح بلا حدود.",
    footerBrand: "مَدار · لكل طموح، مسار", studentPortal: "بوابة الطالب", welcome: "أهلًا بعودتك",
    loginTitle: "سجّل دخولك إلى مدار", description: "مسارك بانتظارك. أدخل بياناتك وأكمل رحلة تعلّمك.",
    adminNotice: "استخدم البريد الإلكتروني وكلمة المرور اللذين استلمتهما من إدارة المنصة.",
    email: "البريد الإلكتروني", password: "كلمة المرور", passwordPlaceholder: "أدخل كلمة المرور الخاصة بك",
    caps: "تنبيه: مفتاح الأحرف الكبيرة Caps Lock مفعّل.", forgot: "نسيت كلمة المرور؟",
    helpTitle: "إدارة المنصة هنا لمساعدتك",
    helpText: "إذا نسيت كلمة المرور أو لم تستلم بياناتك، تواصل مع الأدمن أو مسؤول التسجيل عبر وسيلة التواصل التي استخدمتها عند الاشتراك، لطلب بيانات الدخول أو إعادة تعيين كلمة المرور.",
    submit: "تسجيل الدخول", noAccount: "ليس لديك بيانات دخول؟", contactAdmin: "تواصل مع إدارة المنصة لتفعيل حسابك.",
    privacy: "بيانات دخولك خاصة بك، لا تشاركها مع الآخرين.",
    signedOut: "تم تسجيل الخروج بأمان. يسعدنا أن نراك مجددًا.",
    emailRequired: "أدخل البريد الإلكتروني الذي استلمته من الإدارة.", emailInvalid: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.",
    passwordRequired: "أدخل كلمة المرور التي استلمتها من الإدارة.", showPassword: "إظهار كلمة المرور", hidePassword: "إخفاء كلمة المرور",
    unavailable: "تسجيل الدخول غير متاح حاليًا. يُرجى التواصل مع إدارة المنصة أو المحاولة لاحقًا.", title: "تسجيل الدخول | مدار"
  },
  en: {
    brand: "Madar", tagline: "Your learning space", eyebrow: "Your space to grow, every day",
    headline: "Your next chapter<br><em>starts here.</em>",
    story: "Every new skill opens a world of possibilities. Return to your path, pick up where you left off, and get closer to your ambitions.",
    journey: "A learning journey of your own", journeyDetail: "Clear paths. Real progress. Endless possibilities.",
    footerBrand: "Madar · A path for every ambition", studentPortal: "Student portal", welcome: "Welcome back",
    loginTitle: "Sign in to Madar", description: "Your path is waiting. Sign in and continue your learning journey.",
    adminNotice: "Use the email address and password provided by your platform administrator.",
    email: "Email address", password: "Password", passwordPlaceholder: "Enter your password",
    caps: "Heads up: Caps Lock is on.", forgot: "Forgot your password?",
    helpTitle: "Your administrator can help",
    helpText: "If you have forgotten your password or haven't received your credentials, contact your administrator or registration coordinator through the channel you used to enroll. They can provide your login details or reset your password.",
    submit: "Sign in", noAccount: "Haven't received your login details?", contactAdmin: "Contact your administrator to activate your account.",
    privacy: "Keep your login details private. Never share them with others.",
    signedOut: "You have been signed out securely. We look forward to seeing you again.",
    emailRequired: "Enter the email address provided by your administrator.", emailInvalid: "Enter a valid email address, such as name@example.com.",
    passwordRequired: "Enter the password provided by your administrator.", showPassword: "Show password", hidePassword: "Hide password",
    unavailable: "Sign-in is currently unavailable. Please contact your administrator or try again later.", title: "Sign in | Madar"
  }
};

let language = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ar";
const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const passwordToggle = document.querySelector("#password-toggle");
const status = document.querySelector("#form-status");
const signedOutNotice = document.querySelector("#signed-out-notice");

function fieldError(input) {
  if (!input.value.trim()) return input === email ? "emailRequired" : "passwordRequired";
  if (input === email && input.validity.typeMismatch) return "emailInvalid";
  return "";
}

function validateField(input) {
  const error = document.querySelector(`#${input.id}-error`);
  const key = fieldError(input);
  error.textContent = key ? copy[language][key] : "";
  error.hidden = !key;
  input.setAttribute("aria-invalid", String(Boolean(key)));
  return !key;
}

function applyLanguage() {
  const en = language === "en";
  signedOutNotice.hidden = new URLSearchParams(location.search).get("signedOut") !== "1";
  document.documentElement.lang = language;
  document.documentElement.dir = en ? "ltr" : "rtl";
  document.title = copy[language].title;
  document.querySelectorAll("[data-copy]").forEach(element => {
    if (element.dataset.copy === "headline") element.innerHTML = copy[language].headline;
    else element.textContent = copy[language][element.dataset.copy];
  });
  password.placeholder = copy[language].passwordPlaceholder;
  passwordToggle.setAttribute("aria-label", copy[language][password.type === "password" ? "showPassword" : "hidePassword"]);
  const toggle = document.querySelector("#language-toggle");
  toggle.firstChild.textContent = en ? "عربي " : "EN ";
  toggle.setAttribute("aria-label", en ? "التبديل إلى العربية" : "Switch to English");
  document.querySelector(".brand").setAttribute("aria-label", en ? "Madar, home" : "مدار، الصفحة الرئيسية");
  document.querySelector(".brand").href = en ? "./?lang=en" : "./";
  for (const input of [email, password]) if (input.hasAttribute("aria-invalid")) validateField(input);
  if (!status.hidden) status.textContent = copy[language].unavailable;
}

document.querySelector("#language-toggle").addEventListener("click", () => {
  language = language === "ar" ? "en" : "ar";
  const url = new URL(location.href);
  url.searchParams.set("lang", language);
  history.replaceState(null, "", url);
  applyLanguage();
});

passwordToggle.addEventListener("click", () => {
  const reveal = password.type === "password";
  password.type = reveal ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(reveal));
  passwordToggle.setAttribute("aria-label", copy[language][reveal ? "hidePassword" : "showPassword"]);
  passwordToggle.querySelector("use").setAttribute("href", reveal ? "#eye-off" : "#eye");
});

document.querySelector("#help-toggle").addEventListener("click", event => {
  const help = document.querySelector("#account-help");
  help.hidden = !help.hidden;
  event.currentTarget.setAttribute("aria-expanded", String(!help.hidden));
});

for (const input of [email, password]) {
  input.addEventListener("blur", () => { if (input.value || input.hasAttribute("aria-invalid")) validateField(input); });
  input.addEventListener("input", () => {
    status.hidden = true;
    if (input.hasAttribute("aria-invalid")) validateField(input);
  });
}
for (const eventName of ["keydown", "keyup"]) password.addEventListener(eventName, event => {
  document.querySelector("#caps-warning").hidden = !event.getModifierState("CapsLock");
});
password.addEventListener("blur", () => { document.querySelector("#caps-warning").hidden = true; });

form.addEventListener("submit", event => {
  event.preventDefault();
  status.hidden = true;
  email.value = email.value.trim();
  const emailValid = validateField(email);
  const passwordValid = validateField(password);
  if (!emailValid || !passwordValid) {
    (emailValid ? password : email).focus();
    return;
  }
  // This workspace is a static design preview. A real authentication service
  // must be connected here before accepting credentials or granting access.
  // Never store passwords or treat client-side validation as authentication.
  status.textContent = copy[language].unavailable;
  status.hidden = false;
});

applyLanguage();
