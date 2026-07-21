import "./Hero.css";
import profile from "../../assets/MEE.jpeg";


const Hero = () => {
  return (
    <section className="hero" id="home">

      <div className="hero-image">
        <img src={profile} alt="Nishita" />
      </div>

      <div className="hero-content">
        

        <p className="hello">👋 Hello, I'm</p>

        <h1>
          <span>Nishita</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p className="description">
          Passionate Frontend Developer skilled in HTML, CSS, JavaScript,
          React.js, Node.js, Express.js, and MongoDB. I enjoy building
          responsive, user-friendly, and modern web applications.
        </p>

        {/* ✅ Fixed div syntax */}
        <div className="hero-buttons">
          <a href="#contact" className="btn1">Connect with me</a>
         <a
  href="/resume.pdf"
  download="Nishita_Pundir_Resume.pdf"
  className="hero-resume"
>
  Download CV
</a>
        </div>

      </div>

    </section>
  );
};


export default Hero;
