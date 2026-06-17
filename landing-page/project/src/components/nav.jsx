import "../index.css";

function Nav() {
  return (
    <header className="nav">
      <div className="container">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">{"{ }"}</div>
          <div className="brand-name">
            <strong>Thaheer Shaik</strong>
            <span>MERN Stack Mentor</span>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-cta">Get in touch</a>
        </nav>
      </div>
    </header>
  );
}
export default Nav;
