import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-box">
          <h2>Sangardak</h2>

          <p>
            Surxondaryoning eng go'zal tabiat
            maskanlaridan biri.
          </p>
        </div>

        <div className="footer-box">
          <h3>Bo'limlar</h3>

          <ul>
            <li><Link to="/">Bosh sahifa</Link></li>
            <li><Link to="/mehmonxonalar">Mehmonxonalar</Link></li>
            <li><Link to="/ovqatlanish">Ovqatlanish</Link></li>
            <li><Link to="/boglanish">Bog'lanish</Link></li>
          </ul>
        </div>

        <div className="footer-box">
          <h3>Bog'lanish</h3>

          <p>📍 Sangardak, Surxondaryo</p>
          <p>📞 +998 90 123 45 67</p>
          <p>✉ info@sangardak.uz</p>
        </div>

      </div>

      <hr />

      <div className="copy">
        © 2026 Sangardak. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
}

export default Footer;