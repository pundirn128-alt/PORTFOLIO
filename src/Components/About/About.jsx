import "./About.css";
import about_img from "../../assets/MEE.jpeg";

const About = () => {
  return (
    <div className="about" id="about">

      <h1>About Me</h1>

      <div className="about-section-column">

        <div className="about-left">
          <img src={about_img} alt="About" />
        </div>

        <div className="about-right">

          <div className="about-para">
            <p><h4>
              I am a passionate Frontend Web Developer with experience in
              building responsive and user-friendly websites using modern web
              technologies.</h4>
            </p>

            <p><h4>
              I enjoy creating clean UI designs, solving real-world problems,
              and continuously learning new technologies to improve my
              development skills.</h4>
            </p>
          </div>

          <div className="about-skills">

            <div className="about-skill">
              <p>HTML & CSS</p>
              <hr style={{ width: "95%" }} />
            </div>

            <div className="about-skill">
              <p>JavaScript</p>
              <hr style={{ width: "85%" }} />
            </div>

            <div className="about-skill">
              <p>React JS</p>
              <hr style={{ width: "90%" }} />
            </div>

            <div className="about-skill">
              <p>Node JS</p>
              <hr style={{ width: "75%" }} />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};


export default About;