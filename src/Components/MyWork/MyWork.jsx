  import "./MyWork.css";
 


  const MyWork = () => {
    return (
      <div className="mywork" id="portfolio">

        <h1>My Skills & Education</h1>

        <div className="mywork-container">

          <div className="work-card">
            <h2>🎓 Education</h2>
            <p><strong>10th:</strong> 70%</p>
            <p><strong>12th:</strong> 76%</p>
            <p><strong>B.Tech:</strong> Computer Science & Engineering</p>
            <p><strong>College:</strong> Merit Institute of Technology</p>
            <p><strong>Current Percentage:</strong> 87%</p>
            <p><strong>CGPA:</strong> 8.2</p>
          </div>

          <div className="work-card">
            <h2>💻 Technical Skills</h2>
            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
              <li>React.js</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>MERN Stack</li>
            </ul>
          </div>

          <div className="work-card">
            <h2>⭐ Strengths</h2>
            <ul>
              <li>Leadership</li>
              <li>Teamwork</li>
              <li>Communication Skills</li>
              <li>Time Management</li>
              <li>Adaptability</li>
            </ul>
          </div>

          <div className="work-card">
            <h2>🚀 Career Objective</h2>
            <p>
              Passionate Computer Science student with strong Frontend and MERN
              Stack development skills. I enjoy building responsive websites,
              learning modern technologies, and solving real-world problems.
              Looking for an opportunity where I can contribute, learn, and grow
              as a Software Developer.
            </p>
          </div>

        </div>

      </div>
    );
  };

  export default MyWork;