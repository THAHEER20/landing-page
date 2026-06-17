import "../index.css";

function Hero() {
  return (
    <div className="hero" id="home">
      <div className="hero-section">
        <span className="eyebrow">{"<MernStackTraining />"}</span>

        <h1>
          Learn to ship full-stack products with the{" "}
          <span className="accent-word">MERN stack</span>.
        </h1>

        <p className="lede">
          Hands-on, project-based training in MongoDB, Express, React and
          Node — with live mentorship and real deployments, not just slides.
        </p>

        <div className="hero-cta">
          <a className="btn" href="#contact">Start learning</a>
          <a className="btn secondary" href="#about">View curriculum</a>
        </div>

        <div className="hero-meta">
          <div className="hero-metadata">Live 1:1 mentorship</div>
          <div className="hero-metadata">Real deployed projects</div>
          <div className="hero-metadata">Weekly code reviews</div>
        </div>
      </div>

      <div className="code-window" aria-hidden="true">
        <div className="code-window-bar">
          <span className="code-window-dot"></span>
          <span className="code-window-dot"></span>
          <span className="code-window-dot"></span>
          <span className="code-window-filename">App.jsx</span>
        </div>
        <pre>
          <span className="tok-com">{"// what you'll learn to build"}</span>{"\n"}
          <span className="tok-kw">import</span> Hero <span className="tok-kw">from</span> <span className="tok-str">'./Hero'</span>{"\n"}
          <span className="tok-kw">import</span> About <span className="tok-kw">from</span> <span className="tok-str">'./About'</span>{"\n"}
          {"\n"}
          <span className="tok-kw">function</span> App() {"{"}{"\n"}
          {"  "}<span className="tok-kw">return</span> ({"\n"}
          {"    "}<span className="tok-tag">{"<>"}</span>{"\n"}
          {"      "}<span className="tok-tag">{"<Hero />"}</span>{"\n"}
          {"      "}<span className="tok-tag">{"<About />"}</span>{"\n"}
          {"    "}<span className="tok-tag">{"</>"}</span>{"\n"}
          {"  "});{"\n"}
          {"}"}<span className="cursor-blink"></span>
        </pre>
      </div>
    </div>
  );
}
export default Hero;
