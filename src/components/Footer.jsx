function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* About */}
        <div className="footer-section about">
          <h3>About Me</h3>
          <p>Hi, I’m <strong>Prajesh Satish Padalia</strong>, a Full Stack Developer passionate about creating modern, fast, and responsive web apps. I love coding, problem solving, and building products that users love.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Skills */}
        <div className="footer-section skills">
          <h3>Skills</h3>
          <p>React, Node.js, MongoDB, Express, JavaScript, HTML & CSS, REST APIs, Git & GitHub, Responsive Design</p>
        </div>

        {/* Contact & Social */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: <a href="mailto:prajesh@example.com">prajesh@example.com</a></p>
          <p>Phone: +91 98765 43210</p>
          <div className="social-links">
            <a href="https://github.com/yourgithub" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://twitter.com/yourtwitter" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Prajesh Satish Padalia. All rights reserved.</p>
      </div>

      {/* Inline CSS */}
      <style>{`
        .footer {
          background: #111;
          color: #00d8ff;
          padding: 60px 20px 20px 20px;
          position: relative;
          font-family: sans-serif;
          overflow: hidden;
        }

        .footer::before {
          content: "";
          position: absolute;
          top: 0; left: 50%;
          width: 100%;
          height: 2px;
          background: linear-gradient(to right, transparent, #00d8ff, transparent);
          transform: translateX(-50%);
          animation: shine 3s linear infinite;
        }

        @keyframes shine {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 30px;
          margin-bottom: 80px;
        
          position: relative;
          z-index: 1;
        }

        .footer-section h3 {
          color: #00d8ff;
          margin-bottom: 15px;
          font-size: 18px;
        }

        .footer-section p, .footer-section ul, .footer-section li, .footer-section a {
          color: #ccc;
          font-size: 14px;
          margin: 5px 0;
          text-decoration: none;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section li a:hover {
          color: #fff;
          text-shadow: 0 0 10px #00d8ff, 0 0 15px #00d8ff;
        }

        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 10px;
          flex-wrap: wrap;
        }

        .social-links a {
          color: #00d8ff;
          font-weight: bold;
          transition: all 0.3s;
        }

        .social-links a:hover {
          color: #fff;
          transform: scale(1.1);
          text-shadow: 0 0 10px #00d8ff, 0 0 15px #00d8ff;
        }

        .footer-bottom {
          text-align: center;
          border-top: 1px solid #00d8ff33;
          padding-top: 15px;
          font-size: 13px;
          color: #888;
        }

        @media(max-width:768px) {
          .footer { padding: 50px 15px 20px 15px; }
          .footer-section h3 { font-size: 16px; }
          .footer-section p, .footer-section ul, .footer-section li, .footer-section a { font-size: 13px; }
        }
      `}</style>
    </footer>
  );
}

export default Footer;