import { useState } from "react";
import "./Boglanish.css";

const translations = {
  UZ: {
    heroTitle1: "Biz bilan ",
    heroTitle2: "bog'laning",
    heroDesc:
      "Savollaringiz yoki takliflaringiz bo'lsa biz bilan bog'laning.",

    infoTitle: "Kontakt ma'lumotlari",

    addressTitle: "Manzil",
    addressValue:
      "Surxondaryo viloyati, Sariosiyo tumani, Sangardak qishlog'i",

    phoneTitle: "Telefon",

    emailTitle: "Email",

    hoursTitle: "Ish vaqti",

    hoursValue: "Dushanba - Yakshanba\n08:00 - 20:00",

    formTitle: "Bizga xabar yuboring",

    name: "Ismingiz",

    phone: "Telefon",

    message: "Xabaringiz",

    btn: "Xabar yuborish",

    sending: "Yuborilmoqda...",

    success: "Xabaringiz yuborildi!"
  },

  RU: {
    heroTitle1: "Свяжитесь ",
    heroTitle2: "с нами",

    heroDesc:
      "Если у вас есть вопросы или предложения свяжитесь с нами.",

    infoTitle: "Контактная информация",

    addressTitle: "Адрес",

    addressValue:
      "Сурхандарьинская область, Сариасийский район, Сангардак",

    phoneTitle: "Телефон",

    emailTitle: "Email",

    hoursTitle: "Рабочее время",

    hoursValue: "Понедельник - Воскресенье\n08:00 - 20:00",

    formTitle: "Отправить сообщение",

    name: "Ваше имя",

    phone: "Телефон",

    message: "Сообщение",

    btn: "Отправить",

    sending: "Отправка...",

    success: "Сообщение отправлено!"
  }
};

function Boglanish() {

  const [lang, setLang] = useState("UZ");

  const t = translations[lang];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState("");

  function change(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function submit(e) {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {

      setLoading(false);

      setStatus(t.success);

      setFormData({
        name: "",
        phone: "",
        message: ""
      });

    },1500);

  }

  return (

<div className="contact-page">

<header className="contact-hero">

<h1>

{t.heroTitle1}

<span>{t.heroTitle2}</span>

</h1>

<p>{t.heroDesc}</p>

<select

className="lang"

value={lang}

onChange={(e)=>setLang(e.target.value)}

>

<option value="UZ">UZ</option>

<option value="RU">RU</option>

</select>

</header>

<section className="contact-container">

<div className="contact-grid">

<div className="info-card">

<h2>{t.infoTitle}</h2>

<div className="info">

<div>

<h3>📍 {t.addressTitle}</h3>

<p>{t.addressValue}</p>

</div>

<div>

<h3>📞 {t.phoneTitle}</h3>

<p>+998 99 239 83 09</p>

</div>

<div>

<h3>✉ Email</h3>

<p>

shahbozabduganiyev0@gmail.com

</p>

</div>

<div>

<h3>🕒 {t.hoursTitle}</h3>

<p style={{whiteSpace:"pre-line"}}>

{t.hoursValue}

</p>

</div>

</div>

</div>

<div className="form-card">

<h2>{t.formTitle}</h2>

<form onSubmit={submit}>

<div className="input-group">

<label>{t.name}</label>

<input

type="text"

name="name"

value={formData.name}

onChange={change}

required

/>

</div>

<div className="input-group">

<label>{t.phone}</label>

<input

type="text"

name="phone"

value={formData.phone}

onChange={change}

required

/>

</div>
<div className="input-group">

<label>{t.message}</label>

<textarea

name="message"

rows="6"

value={formData.message}

onChange={change}

required

></textarea>

</div>

<button
type="submit"
className="submit-btn"
disabled={loading}
>

{loading ? t.sending : t.btn}

</button>

{status && (
<p className="success">
{status}
</p>
)}

</form>

</div>

</div>

</section>

<section className="map">

<iframe
title="Sangardak Map"
src="https://maps.google.com/maps?q=Sangardak,%20Surxondaryo&t=&z=13&ie=UTF8&iwloc=&output=embed"
width="100%"
height="400"
style={{
border:"0",
borderRadius:"20px"
}}
loading="lazy"
allowFullScreen
></iframe>

</section>

</div>

);

}

export default Boglanish;