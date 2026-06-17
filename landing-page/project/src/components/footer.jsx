import "../index.css";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          © {year} Thaheer Shaik — MERN Stack Training
        </div>
        <div>
          <a href="mailto:thaheershaik2020@gmail.com">
            thaheershaik2020@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
