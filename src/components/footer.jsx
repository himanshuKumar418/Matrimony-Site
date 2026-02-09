import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">

        <div className="footer-col brand">
          <h3>❤️ Silicon Matrimony</h3>
          <p>
            Find your perfect life partner with trust, privacy
            and verified profiles across India.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Search</li>
            <li>Stories</li>
            <li>Membership</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Help & Support</h4>
          <ul>
            <li>FAQ</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Safety Tips</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li>📞 +91 98765 43210</li>
            <li>✉ support@siliconmatrimony.com</li>
            <li>🌍 India | USA</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Silicon Matrimony. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

