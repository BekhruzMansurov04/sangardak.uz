import "./Mehmonxonalar.css";

function Mehmonxonalar() {
  function bronQilish(xizmat) {
    const ism = prompt("👤 Ismingizni kiriting:");

    if (!ism) {
      alert("❌ Bron qilish bekor qilindi!");
      return;
    }

    const telefon = prompt("📞 Telefon raqamingizni kiriting:");

    if (!telefon) {
      alert("❌ Bron qilish bekor qilindi!");
      return;
    }

    alert(`✅ Rahmat, ${ism}!

Siz "${xizmat}" uchun buyurtma berdingiz.

📞 Telefon: ${telefon}

Tez orada operatorimiz siz bilan bog'lanadi.`);
  }

  return (
    <section className="mehmonxonalar">
      <h1>🏡 Mehmonxonalar va Dachalar</h1>

      <p className="subtitle">
        O'zingizga mos dachani tanlang va oldindan bron qiling.
      </p>

      <div className="cards">

        <div className="card">
          <img
            className="card-img"
            src="https://api.damda.uz/storage/images/residences/cottages/3034-1651673360.jpg"
            alt="Kichik dacha"
          />

          <div className="card-top">
            <h2>🏠 4–8 kishilik dachalar</h2>
            <span>800 000 – 1 200 000 so'm</span>
          </div>

          <ul>
            <li> 1–2 ta shinam xona</li>
            <li> Kichik ochiq hovuz</li>
            <li> Hovli topchani</li>
            <li>Mangal</li>
            <li> Oshxona jihozlari</li>
          </ul>

          <button onClick={() => bronQilish("4–8 kishilik dacha")}>
            Oldindan bron qilish
          </button>
        </div>

        <div className="card">
          <img
            className="card-img"
            src="https://frankfurt.apollo.olxcdn.com/v1/files/fftmf152frz63-UZ/image;s=1280x960"
            alt="Katta dacha"
          />

          <div className="card-top">
            <h2>🏡 10–15 kishilik dachalar</h2>
            <span>1 300 000 – 1 800 000 so'm</span>
          </div>

          <ul>
            <li>🛏️ 3–4 ta keng xona</li>
            <li>🛋️ Katta zal</li>
            <li>🏊 Filtrlangan basseyn</li>
            <li>🎱 Bilyard</li>
            <li>🔥 O'choq-qozon</li>
            <li>❄️ Konditsioner</li>
            <li>🔊 Audio tizim</li>
          </ul>

          <button onClick={() => bronQilish("10–15 kishilik dacha")}>
            Oldindan bron qilish
          </button>
        </div>

        <div className="card">
          <img
            className="card-img"
            src="https://frankfurt.apollo.olxcdn.com/v1/files/qss8vkqpntms2-UZ/image;s=1280x960"
            alt="Luxury villa"
          />

          <div className="card-top">
            <h2>🏘️ 20+ kishilik dachalar</h2>
            <span>2 000 000 – 3 500 000+ so'm</span>
          </div>

          <ul>
            <li>🛏️ 5 tadan ortiq yotoqxona</li>
            <li>🚿 Bir nechta sanuzel</li>
            <li>🏊 Katta basseyn</li>
            <li>🎤 Karaoke</li>
            <li>🎮 PlayStation</li>
            <li>🏓 Stol tennisi</li>
            <li>👨‍🍳 Professional yozgi oshxona</li>
          </ul>

          <button onClick={() => bronQilish("20+ kishilik dacha")}>
            Oldindan bron qilish
          </button>
        </div>

      </div>

      <h1 style={{ marginTop: "80px" }}>🎢 Yangi o'rnatilgan Atraksionlar</h1>

      <p className="subtitle">
        Sangardak dam olish maskanidagi eng mashhur attraksionlar.
      </p>

      <div className="cards">
                {/* Kanat yo'li */}
        <div className="card">
          <img
            className="card-img"
            src="https://surxontongi.uz/wp-content/uploads/2024/04/photo_2024-04-13_14-40-14.jpg"
            alt="Kanat yo'li"
          />

          <div className="card-top">
            <h2>🚠 Osma dor yo'li (Kanat yo'li)</h2>
            <span>10 000 – 80 000 so'm</span>
          </div>

          <ul>
            <li>📍 Uzunligi: 1.8 km</li>
            <li>👨 Kattalar: 80 000 so'm</li>
            <li>👴 Keksalar: 40 000 so'm</li>
            <li>♿ Nogironlar: 20 000 so'm</li>
            <li>👶 8 yoshgacha: 10 000 so'm</li>
          </ul>

          <button onClick={() => bronQilish("Osma dor yo'li (Kanat yo'li)")}>
            Buyurtma berish
          </button>
        </div>

        {/* Zipline */}
        <div className="card">
          <img
            className="card-img"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPQUS4F0AZ8pQW6i3RsmglBJFyRH0LvPdCVc_CKEFGfId5XfVxIXLjRco&s=10"
            alt="Zipline"
          />

          <div className="card-top">
            <h2>🪂 Ziplayn (Zipline)</h2>
            <span>40 000 – 60 000 so'm</span>
          </div>

          <ul>
            <li>🏔 Ikki tog' oralig'ida uchish</li>
            <li>⚡ Ekstremal attraksion</li>
            <li>🦺 Xavfsizlik jihozlari mavjud</li>
            <li>❤️ Adrenalin sevuvchilar uchun</li>
          </ul>

          <button onClick={() => bronQilish("Ziplayn")}>
            Buyurtma berish
          </button>
        </div>

        {/* Tog' halinchagi */}
        <div className="card">
          <img
            className="card-img"
            src="https://estaticos-cdn.prensaiberica.es/clip/291f7300-9778-4788-9644-a630ed22f4ab_16-9-aspect-ratio_default_1299165.jpg"
            alt="Tog' halinchagi"
          />

          <div className="card-top">
            <h2>🎡 Tog' halinchagi</h2>
            <span>30 000 – 50 000 so'm</span>
          </div>

          <ul>
            <li>🏔 Tog' cho'qqisida joylashgan</li>
            <li>🦺 Xavfsizlik kamarlari mavjud</li>
            <li>🌄 Ajoyib manzara</li>
            <li>📸 Suratga tushish mumkin</li>
          </ul>

          <button onClick={() => bronQilish("Tog' halinchagi")}>
            Buyurtma berish
          </button>
        </div>

        {/* Qayiq sayri */}
        <div className="card">
          <img
            className="card-img"
            src="https://uz.lawadayachts.com/upload/8190/21-8m-luxury-sightseeing-boat-235255.webp"
            alt="Qayiq sayri"
          />

          <div className="card-top">
            <h2>🚣 Qayiq sayri</h2>
            <span>30 000 so'mdan</span>
          </div>

          <ul>
            <li>🌊 Sun'iy ko'l bo'ylab sayr</li>
            <li>👨‍👩‍👧 Oila uchun qulay</li>
            <li>🌿 Tinch va osuda dam olish</li>
            <li>📸 Chiroyli suratlar olish imkoniyati</li>
          </ul>

          <button onClick={() => bronQilish("Qayiq sayri")}>
            Buyurtma berish
          </button>
        </div>

      </div>

    </section>
  );
}

export default Mehmonxonalar;