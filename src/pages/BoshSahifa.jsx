import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./BoshSahifa.css";

function BoshSahifa() {

  // Statistika animatsiyasi
  const [tourists, setTourists] = useState(0);
  const [hotels, setHotels] = useState(0);
  const [height, setHeight] = useState(0);
  const [nature, setNature] = useState(0);

  // Video oynasi
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {

    const timer = setInterval(() => {

      setTourists((old) => (old < 10000 ? old + 100 : 10000));
      setHotels((old) => (old < 20 ? old + 1 : 20));
      setHeight((old) => (old < 1800 ? old + 20 : 1800));
      setNature((old) => (old < 100 ? old + 1 : 100));

    }, 25);

    return () => clearInterval(timer);

  }, []);

  // Google Maps
  const openMap = () => {
    window.open(
      "https://www.google.com/maps/search/Sangardak+Waterfall",
      "_blank"
    );
  };

  return (
    <div className="app-container">

      {/* HERO */}

      <header className="hero-section">

        <div className="hero-content">

          <h1>
            Sangardakka
            <br />
            xush kelibsiz!
          </h1>

          <p className="hero-subtitle">
            Hisor tog'lari bag'rida joylashgan
            go'zal maskan.
            <br />
            Musaffo havo, sharsharalar,
            tog'lar va mehmondo'st insonlar
            sizni kutmoqda.
          </p>

          <div className="hero-buttons">

            <button
              className="btn btn-primary"
              onClick={openMap}
            >
              📍 Qanday borish mumkin?
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => setShowVideo(true)}
            >
              ▶ Video tomosha qilish
            </button>

          </div>

        </div>

      </header>

      {/* CARDLAR */}

      <section className="cards-section">

        <div className="card">

          <div className="card-image-wrapper">

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Sangardak_sharsharasi_-_15.jpg/1280px-Sangardak_sharsharasi_-_15.jpg"
              alt="Sharshara"
            />

            <div className="card-badge">
              🌊
            </div>

          </div>

          <h3>Sangardak sharsharasi</h3>

          <p>
            Sangardak sharsharasi
            Surxondaryoning eng mashhur
            sayyohlik maskanlaridan biridir.
          </p>

          <Link to="/mehmonxonalar">
            Batafsil →
          </Link>

        </div>

        <div className="card">

          <div className="card-image-wrapper">

            <img
              src="https://frankfurt.apollo.olxcdn.com/v1/files/fftmf152frz63-UZ/image;s=1280x960"
              alt="Hotel"
            />

            <div className="card-badge">
              🏡
            </div>

          </div>

          <h3>Mehmonxonalar</h3>

          <p>
            Zamonaviy va qulay
            mehmonxonalar hamda
            oilaviy dam olish maskanlari.
          </p>

          <Link to="/mehmonxonalar">
            Batafsil →
          </Link>

        </div>
                <div className="card">

          <div className="card-image-wrapper">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlf5Gboug1R-uEPMmuUl42nwEOjXdS-8rb-rL-Zz8t-A&s=10"
              alt="Ovqat"
            />

            <div className="card-badge">
              🍽️
            </div>

          </div>

          <h3>Ovqatlanish joylari</h3>

          <p>
            Milliy taomlar, tandir go'sht,
            osh, somsa va boshqa mazali
            taomlar sizni kutmoqda.
          </p>

          <Link to="/ovqatlanish">
            Batafsil →
          </Link>

        </div>

        <div className="card">

          <div className="card-image-wrapper">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKcdrASJh0XqiwaytMeUhL539yIm7HIZburTnss2OMTyH6Ws29URdycAI&s=10"
              alt="Mahsulot"
            />

            <div className="card-badge">
              🛍️
            </div>

          </div>

          <h3>Biz bilan bog'laning</h3>

          <p>
           Uzoq masofada turib ham biz bilan bog'lanishingiz mumkin.
          </p>

          <Link to="/boglanish">
            Batafsil →
          </Link>

        </div>

      </section>

      {/* ABOUT */}

      <section className="info-section">

        <h2>Sangardak haqida</h2>

        <p className="info-description">
          Sangardak Surxondaryo viloyatining
          eng go'zal tabiat maskanlaridan biri
          bo'lib, har yili minglab sayyohlarni
          o'ziga jalb qiladi.
        </p>

        <div className="stats-grid">

          <div className="stat-item">
            <div className="stat-icon">
              👥
            </div>

            <h3>{tourists.toLocaleString()}+</h3>

            <p>Yillik sayyohlar</p>

          </div>

          <div className="stat-item">

            <div className="stat-icon">
              🏨
            </div>

            <h3>{hotels}+</h3>

            <p>Mehmonxonalar</p>

          </div>

          <div className="stat-item">

            <div className="stat-icon">
              ⛰️
            </div>

            <h3>{height} m</h3>

            <p>Dengiz sathidan balandligi</p>

          </div>

          <div className="stat-item">

            <div className="stat-icon">
              🌿
            </div>

            <h3>{nature}%</h3>

            <p>Toza va tabiiy muhit</p>

          </div>

        </div>

      </section>

      {/* GALLERY */}

      <section className="footer-gallery">

        <div className="gallery-item">
          <img
            src="https://avatars.mds.yandex.net/get-altay/4432502/2a00000180c80133a78286e42f68235c5bd5/orig"
            alt="Gallery"
          />
        </div>

        <div className="gallery-item">
          <img
            src="https://xabar.uz/static/crop/8/1/920__95_811939933.jpg"
            alt="Gallery"
          />
        </div>

      </section>
           {/* VIDEO MODAL */}
{/* VIDEO MODAL */}

{showVideo && (
  <div
    className="video-modal"
    onClick={() => setShowVideo(false)}
  >
    <div
      className="video-content"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-btn"
        onClick={() => setShowVideo(false)}
      >
        ✖
      </button>

      <iframe
        width="100%"
        height="500"
        src="https://www.youtube.com/embed/jKlHY6PCGZo?autoplay=1"
        title="Sangardak sharsharasi"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>

    </div>
  </div>
)}
    </div>
  );
}

export default BoshSahifa;