import Card from "./card";
import "../index.css";

function About() {
  return (
    <section id="about" className="container about">
      <Card tag="<curriculum />" title="Full-stack curriculum">
        Work through MongoDB, Express, React and Node with real projects,
        not toy examples — then deploy what you build.
      </Card>
      <Card tag="<mentorship />" title="1:1 mentorship">
        Weekly live sessions and direct code reviews, so you get unstuck
        fast and learn the habits that stick.
      </Card>
      <Card tag="<portfolio />" title="Portfolio projects">
        Leave with shipped, production-style projects you can talk through
        confidently in interviews.
      </Card>
    </section>
  );
}
export default About;
