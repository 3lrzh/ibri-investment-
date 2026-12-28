"use strict";
const translations={
ar:{orgName:"المؤسسة العامة للمناطق الصناعية – مدائن",cityName:"مدينة عبري الصناعية",contactTitle:"خدمات المستثمرين",homeTitle:"خدمات مدينة عبري الصناعية",homeIntro:"اختر الخدمة التي تحتاجها",investTitle:"خدمات الاستثمار",investIntro:"إجراءات ومتطلبات تقديم طلب استثمار جديد.",investOpen:"استعراض خدمة الاستثمار",servicesTitle:"خدمات التسجيل والتصاريح",servicesIntro:"تسجيل مزودي الخدمات والتصاريح الهندسية.",servicesOpen:"استعراض الخدمات",backHome:"العودة إلى الصفحة الرئيسية",registrationGroup:"خدمات الشركات",permitGroup:"الخدمات الهندسية والتصاريح",registration:"تسجيل المؤسسات الخاصة",building:"طلبات إباحة البناء",work:"تصريح عمل داخل حدود القطعة",completion:"إصدار شهادة إتمام بناء",accessService:"الانتقال إلى الخدمة",accessMasar:"الانتقال إلى منصة مسار",loginTitle:"بيانات الدخول",loginText:"تتطلب هذه الخدمات تسجيل الدخول إلى منصة مسار باستخدام اسم المستخدم وكلمة المرور. للحصول على بيانات الدخول، يرجى التواصل مع خدمات المستثمرين بمدينة عبري الصناعية.",allServices:"جميع خدمات منصة مسار",shareLabel:"مشاركة الصفحة",copied:"تم نسخ رابط الصفحة.",copyFail:"يتوفر الرابط أدناه."},
en:{orgName:"Public Establishment for Industrial Estates – Madayn",cityName:"Ibri Industrial City",contactTitle:"Investor Services",homeTitle:"Ibri Industrial City Services",homeIntro:"Choose the service you need",investTitle:"Investment Services",investIntro:"Procedures and requirements for a new investment application.",investOpen:"View investment service",servicesTitle:"Registration & Permits",servicesIntro:"Service provider registration and engineering permits.",servicesOpen:"View services",backHome:"Back to home",registrationGroup:"Company Services",permitGroup:"Engineering Services & Permits",registration:"Private Establishment Registration",building:"Building Permit Applications",work:"Work Permit Within Plot Boundaries",completion:"Building Completion Certificate Issuance",accessService:"Access service",accessMasar:"Open in Masar",loginTitle:"Login Credentials",loginText:"These services require a Masar username and password. To obtain your login credentials, please contact Investor Services at Ibri Industrial City.",allServices:"All Masar E-Services",shareLabel:"Share Page",copied:"Page link copied.",copyFail:"The link is available below."}
};
let lang="ar";
try{const v=localStorage.getItem("ibri-card-lang");if(v==="ar"||v==="en")lang=v}catch{}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i18n]").forEach(el=>{const value=translations[lang][el.dataset.i18n];if(value!==undefined)el.textContent=value});
 document.querySelectorAll("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===lang)));
 const share=document.getElementById("shareServices");if(share){share.setAttribute("aria-label",translations[lang].shareLabel);share.title=translations[lang].shareLabel;document.getElementById("shareFeedback").textContent="";document.getElementById("shareFallback").hidden=true;}
}
document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>{lang=btn.dataset.lang;try{localStorage.setItem("ibri-card-lang",lang)}catch{}render()}));
const share=document.getElementById("shareServices");
if(share)share.addEventListener("click",async()=>{
 const url="https://ibri-investment.vercel.app/";
 const feedback=document.getElementById("shareFeedback");
 const fallback=document.getElementById("shareFallback");
 feedback.textContent="";fallback.hidden=true;
 if(typeof navigator.share==="function"){
  try{await navigator.share({title:translations[lang].homeTitle,url});return}catch(e){if(e.name==="AbortError")return}
 }
 try{await navigator.clipboard.writeText(url);feedback.textContent=translations[lang].copied}catch{fallback.hidden=false;feedback.textContent=translations[lang].copyFail}
});
render();
