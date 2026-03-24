import React, { useMemo, useState } from "react";

const whatsappNumber = "201002291068";
const phoneNumber = "+201002291068";
const officeName = "مكتب أبو يوسف للعقارات";
const city = "المنيا - مصر";

const services = [
  "بيع وشراء الشقق السكنية بمختلف المساحات",
  "تسويق وبيع العمارات السكنية والاستثمارية",
  "توفير أراضٍ مميزة للبناء والاستثمار داخل المنيا",
  "مساعدة في اختيار العقار المناسب حسب الميزانية والموقع",
  "معاينات وترشيحات في مناطق مميزة داخل المنيا",
  "متابعة جادة وسريعة مع العملاء حتى إتمام الاتفاق",
];

const reasons = [
  "خبرة في سوق العقارات داخل المنيا",
  "عروض متنوعة ومحدثة باستمرار",
  "سهولة التواصل السريع عبر الهاتف وواتساب",
  "اهتمام بتوفير خيارات مناسبة لكل عميل",
];

const highlights = [
  {
    title: "شقق سكنية",
    text: "خيارات متعددة بمساحات وأسعار مناسبة للسكن أو الاستثمار.",
  },
  {
    title: "عمارات",
    text: "فرص مناسبة للبيع والاستثمار بعوائد قوية في مناطق مختلفة.",
  },
  {
    title: "أراضٍ",
    text: "قطع أراضٍ مناسبة للبناء أو الاستثمار داخل المنيا.",
  },
];

function normalizeWhatsAppNumber(raw) {
  return String(raw).replace(/[^\d]/g, "");
}

function buildWhatsAppLink(rawNumber, message = "مرحباً، أريد الاستفسار عن العقارات المتاحة") {
  const normalized = normalizeWhatsAppNumber(rawNumber);
  const text = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${text}`;
}

function buildPhoneLink(rawNumber) {
  return `tel:${String(rawNumber).replace(/\s+/g, "")}`;
}

function buildContactMessage({ name, phone, requestType, message }) {
  return [
    "مرحباً، عندي استفسار جديد من موقع مكتب أبو يوسف للعقارات:",
    "",
    `الاسم: ${name || "غير مذكور"}`,
    `رقم الهاتف: ${phone || "غير مذكور"}`,
    `نوع الطلب: ${requestType || "غير محدد"}`,
    `التفاصيل: ${message || "لا توجد تفاصيل إضافية"}`,
  ].join("\n");
}

function isValidEgyptMobileLocal(value) {
  return /^01[0125]\d{8}$/.test(String(value).trim());
}

function isValidEgyptMobileIntl(value) {
  return /^\+201[0125]\d{8}$/.test(String(value).trim());
}

function PhoneIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.61a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6.09 6.09l1.47-1.29a2 2 0 0 1 2.11-.45c.84.3 1.71.51 2.61.63A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.85 11.85 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.35 11.91-11.91 0-3.18-1.24-6.16-3.47-8.43Zm-8.45 18.3h-.01a9.86 9.86 0 0 1-5.02-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.83 9.83 0 0 1-1.52-5.25c0-5.42 4.41-9.84 9.84-9.84 2.63 0 5.1 1.03 6.96 2.89a9.79 9.79 0 0 1 2.88 6.96c0 5.42-4.42 9.84-9.84 9.84Zm5.4-7.37c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.66.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.66-.5h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.31 1.27.5 1.7.64.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function LocationIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 21s-6-5.33-6-11a6 6 0 0 1 12 0c0 5.67-6 11-6 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function CheckIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m20 6-11 11-5-5" />
    </svg>
  );
}

function ArrowIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

const phoneHref = buildPhoneLink(phoneNumber);
const whatsappHref = buildWhatsAppLink(whatsappNumber);
const phoneIsValid = isValidEgyptMobileIntl(phoneNumber);
const whatsappIsValid = normalizeWhatsAppNumber(whatsappNumber) === "201002291068";

export default function AbouYoussefLandingPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    requestType: "",
    message: "",
  });

  const [error, setError] = useState("");

  const quickWhatsAppLink = useMemo(() => buildWhatsAppLink(whatsappNumber), []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("من فضلك اكتب الاسم.");
      return;
    }

    if (!isValidEgyptMobileLocal(formData.phone)) {
      setError("من فضلك اكتب رقم موبايل مصري صحيح يبدأ بـ 010 أو 011 أو 012 أو 015.");
      return;
    }

    if (!formData.requestType.trim()) {
      setError("من فضلك اكتب نوع الطلب.");
      return;
    }

    const message = buildContactMessage(formData);
    const link = buildWhatsAppLink(whatsappNumber, message);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div dir="rtl" className="min-h-screen bg-white text-slate-900">
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-700 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_30%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
              <LocationIcon className="h-4 w-4" />
              {city}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href={phoneHref}>
                <button className="rounded-2xl bg-white px-5 py-3 font-medium text-emerald-900 transition hover:bg-white/90">
                  اتصال الآن
                </button>
              </a>
              <a href={quickWhatsAppLink} target="_blank" rel="noreferrer">
                <button className="rounded-2xl border border-white/30 bg-transparent px-5 py-3 font-medium text-white transition hover:bg-white/10">
                  واتساب
                </button>
              </a>
            </div>
          </div>

          <div className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                {officeName}
                <span className="mt-3 block text-emerald-200">بيع العمارات والشقق والأراضي في المنيا</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/85">
                نوفر لك فرصًا متنوعة في العمارات والشقق والأراضي داخل المنيا، مع متابعة سريعة، تواصل مباشر،
                ومساعدة في اختيار العقار المناسب حسب احتياجك وميزانيتك.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#contact">
                  <button className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-medium text-emerald-900 transition hover:bg-white/90">
                    احجز استفسارك الآن
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                </a>
                <a href={quickWhatsAppLink} target="_blank" rel="noreferrer">
                  <button className="rounded-2xl border border-white/30 bg-transparent px-6 py-3 font-medium text-white transition hover:bg-white/10">
                    تواصل واتساب
                  </button>
                </a>
              </div>
              <div className="grid max-w-xl grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold">شقق</div>
                  <div className="text-sm text-white/80">سكني واستثماري</div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold">عمارات</div>
                  <div className="text-sm text-white/80">فرص قوية</div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                  <div className="text-2xl font-bold">أراضٍ</div>
                  <div className="text-sm text-white/80">بناء واستثمار</div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-lg sm:col-span-2">
                  <div className="mb-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
                    خبرة محلية
                  </div>
                  <h3 className="mb-2 text-2xl font-bold">اختيارات مناسبة للسكن والاستثمار</h3>
                  <p className="text-slate-600">
                    نقدم ترشيحات متنوعة في مناطق مختلفة داخل المنيا، سواء كنت تبحث عن شقة أو عمارة أو قطعة أرض.
                  </p>
                </div>
                {highlights.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-white/95 p-6 text-slate-900 shadow-lg">
                    <h4 className="mb-2 text-lg font-bold">{item.title}</h4>
                    <p className="text-sm leading-7 text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {(!phoneIsValid || !whatsappIsValid) && (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              يوجد تنبيه في أرقام التواصل. راجع الإعدادات قبل النشر.
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, index) => (
            <div key={index} className="rounded-3xl bg-white p-6 shadow-md shadow-slate-200/70">
              <div className="mb-4 inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-800">
                <CheckIcon className="h-6 w-6" />
              </div>
              <p className="text-base font-medium leading-7">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div className="space-y-5">
            <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800">
              من نحن
            </div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">مكتب أبو يوسف شريكك لاختيار العقار المناسب</h2>
            <p className="text-lg leading-8 text-slate-600">
              نساعدك في الوصول إلى أفضل الفرص العقارية داخل المنيا، سواء كنت تبحث عن شقة للسكن أو عمارة للاستثمار أو قطعة أرض للبناء.
              هدفنا أن نسهّل عليك البحث ونوفر لك خيارات مناسبة وواضحة.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <h3 className="mb-2 font-bold">خدمة شخصية</h3>
                <p className="text-sm leading-7 text-slate-600">نتابع مع كل عميل حسب احتياجه ونوفر له أفضل الخيارات المتاحة.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <h3 className="mb-2 font-bold">عروض متنوعة</h3>
                <p className="text-sm leading-7 text-slate-600">نوفر عمارات وشقق وأراضي بمساحات وأسعار مختلفة لتناسب احتياجات متعددة.</p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service, index) => (
              <div key={index} className="rounded-3xl bg-white p-6 shadow-md shadow-slate-200/70">
                <div className="flex items-start gap-4">
                  <div className="mt-1 rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                    <CheckIcon className="h-5 w-5" />
                  </div>
                  <p className="leading-7 text-slate-700">{service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-3 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">ليه تختارنا</div>
              <h2 className="text-3xl font-bold sm:text-4xl">نساعدك تختار بثقة وسرعة</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
                سواء كنت تبحث عن شقة للسكن، أو عمارة للاستثمار، أو أرض للبناء، مكتب أبو يوسف يوفر لك تواصل مباشر وخيارات متعددة داخل المنيا.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "استشارات عقارية", value: "مباشرة" },
                { label: "تواصل واتساب", value: "سريع" },
                { label: "خيارات متنوعة", value: "متوفرة" },
                { label: "دعم حتى الاتفاق", value: "مستمر" },
              ].map((item, index) => (
                <div key={index} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <div className="text-sm text-white/70">{item.label}</div>
                  <div className="mt-2 text-2xl font-bold">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-800">
                تواصل معنا
              </div>
              <h2 className="text-3xl font-bold sm:text-4xl">ابعت استفسارك وسنرد عليك في أسرع وقت</h2>
              <p className="text-lg leading-8 text-slate-600">
                لو عندك استفسار عن شقة أو عمارة أو أرض ومحتاج عرض مناسب حسب ميزانيتك، تواصل معنا مباشرة عبر الهاتف أو واتساب.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <a href={phoneHref}>
                  <div className="rounded-3xl bg-white p-6 shadow-md shadow-slate-200/70 transition hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                        <PhoneIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-500">اتصال مباشر</div>
                        <div className="font-bold">01002291068</div>
                      </div>
                    </div>
                  </div>
                </a>

                <a href={quickWhatsAppLink} target="_blank" rel="noreferrer">
                  <div className="rounded-3xl bg-white p-6 shadow-md shadow-slate-200/70 transition hover:-translate-y-1">
                    <div className="flex items-center gap-4">
                      <div className="rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                        <WhatsAppIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-500">واتساب</div>
                        <div className="font-bold">01002291068</div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-slate-200/70 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium">الاسم</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="اكتب اسمك"
                      className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium">رقم الهاتف</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="مثال: 01002291068"
                      className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">نوع الطلب</label>
                  <input
                    name="requestType"
                    value={formData.requestType}
                    onChange={handleChange}
                    placeholder="شقة / عمارة / أرض / استفسار عام"
                    className="h-12 w-full rounded-2xl border border-slate-200 px-4 outline-none transition focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium">الرسالة</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="اكتب تفاصيل طلبك مثل المنطقة المطلوبة، المساحة، أو الميزانية"
                    className="min-h-[140px] w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
                  />
                </div>

                {error ? (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" className="h-12 flex-1 rounded-2xl bg-emerald-700 px-4 font-medium text-white transition hover:bg-emerald-800">
                    إرسال الطلب
                  </button>
                  <a href={quickWhatsAppLink} target="_blank" rel="noreferrer" className="flex-1">
                    <button type="button" className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 px-4 font-medium text-slate-800 transition hover:bg-slate-50">
                      <WhatsAppIcon className="h-4 w-4" />
                      تواصل عبر واتساب
                    </button>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-center sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <div className="text-lg font-bold">{officeName}</div>
            <div className="text-sm text-white/65">بيع عمارات وشقق وأراضٍ في المنيا - مصر</div>
          </div>
          <div className="flex items-center justify-center gap-3">
            <a href={phoneHref}>
              <button className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-transparent px-4 py-3 text-white transition hover:bg-white/10">
                <PhoneIcon className="h-4 w-4" />
                01002291068
              </button>
            </a>
            <a href={quickWhatsAppLink} target="_blank" rel="noreferrer">
              <button className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-white transition hover:bg-emerald-700">
                <WhatsAppIcon className="h-4 w-4" />
                واتساب
              </button>
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-3">
        <a href={quickWhatsAppLink} target="_blank" rel="noreferrer" aria-label="واتساب">
          <button className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xl transition hover:bg-emerald-700">
            <WhatsAppIcon className="h-6 w-6" />
          </button>
        </a>
        <a href={phoneHref} aria-label="اتصال">
          <button className="flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-emerald-700 shadow-2xl transition hover:bg-slate-50">
            <PhoneIcon className="h-6 w-6" />
          </button>
        </a>
      </div>
    </div>
  );
}

export function __testables() {
  return {
    normalizeWhatsAppNumber,
    buildWhatsAppLink,
    buildPhoneLink,
    buildContactMessage,
    isValidEgyptMobileLocal,
    isValidEgyptMobileIntl,
  };
}
