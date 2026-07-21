import "./Contact.css";


const Contact = () => {
  return (
    <div className="contact" id="contact">
      <h1>Contact</h1>

      <div className="contact-container">

        <div className="contact-left">
          <h2>Let's Connect</h2>

          <p>
            I am currently seeking internship and full-time opportunities in
            Software Development, Frontend Development, MERN Stack, and
            AI/ML. If you have an opportunity, project, or collaboration
            in mind, feel free to reach out. I would love to connect with you.
          </p>

          <p>📧 nishita.pundir.cs.2023@mitmeerut.ac.in</p>

          <p>📞 +91 XXXXXXXXXX</p>

          <p>📍 Uttar Pradesh, India</p>
        </div>

        <form className="contact-right">

          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <input
            type="email"
            placeholder="Enter your email address"
            required
          />

          <textarea
            rows="7"
            placeholder="Write your message..."
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
};

export default Contact;