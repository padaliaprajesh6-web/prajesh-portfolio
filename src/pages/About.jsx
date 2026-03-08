import { useState, useEffect } from "react";

function About() {
  const flyingWords = [
    "Full Stack Developer",
    "React Enthusiast",
    "Node.js Explorer",
    "Problem Solver",
    "UI/UX Lover",
    "Code Creator",
    "Tech Passionate"
  ];

  const [currentWord, setCurrentWord] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(false); // trigger out animation
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % flyingWords.length);
        setAnimate(true); // trigger in animation
      }, 500);
    }, 2500);
    return () => clearInterval(interval);
  }, [flyingWords.length]);

  return (
    <div className="about-container">

      <div className="about-hero">

        <div className="about-text">
          <h1>
            Hi, I'm <span className="highlight">Prajesh Satish Padalia</span>
          </h1>

          <p className="hero-subtitle">
            Passionate about building web apps, solving problems, and creating tech that people enjoyI focus on creating fast, scalable, and responsive web applications that users love. 
  I enjoy learning new JavaScript frameworks, experimenting with Node.js backend solutions, and optimizing MongoDB databases. 
  Building seamless UI/UX experiences is something I deeply care about. 
  I constantly challenge myself with new projects, hackathons, and side experiments. 
  Writing clean, maintainable code is my habit. 
  I mentor junior developers and enjoy sharing knowledge with the community. 
  I actively contribute to open-source projects. 
  I enjoy turning complex problems into simple, elegant solutions. 
  I track web performance metrics to ensure applications are lightning fast. 
  Learning new APIs and integrating third-party services excites me. 
  I follow tech blogs, YouTube tutorials, and documentation religiously. 
  I design responsive layouts that look perfect on all devices. 
  I enjoy testing and debugging to make software robust and reliable. I love experimenting with animations, transitions, and interactive UI elements. 
  Security and accessibility are always on my mind. 
  I practice agile methodologies and enjoy collaborating with teams. 
  I keep my GitHub and portfolio updated with fresh projects. 
  I constantly improve my problem-solving and algorithm skills. 
  I enjoy prototyping new ideas and turning them into real apps. 
  I track emerging tech trends and learn about AI, ML, and web3. 
  I enjoy reading about software architecture patterns. 
  I write documentation to make my projects understandable to others. 
  I love automating repetitive tasks with scriptsI love creating small side-projects to test new ideas. 
  I enjoy exploring progressive web apps and offline functionality. 
  I am passionate about creating beautiful and functional designs. 
  I enjoy crafting intuitive navigation and seamless workflows. 
  I follow best practices for performance optimization. 
 
  I explore functional programming concepts in JavaScript. 
  I focus on writing modular and reusable components..Based in <strong>Nikol, Ahmedabad, India</strong>.{" "}
            <span className={`flying-word ${animate ? "in" : "out"}`}>
              {flyingWords[currentWord]}
            </span>
          </p>

          <div className="skills">
            <span className="skill">React</span>
            <span className="skill">JavaScript</span>
            <span className="skill">Node.js</span>
            <span className="skill">MongoDB</span>
            <span className="skill">Express.js</span>
            <span className="skill">HTML & CSS</span>
            <span className="skill">Git & GitHub</span>
            <span className="skill">REST APIs</span>
            <span className="skill">UI/UX Design</span>
          </div>
        </div>

      </div>

      {/* Inline CSS */}
      <style>{`
        .about-container { padding: 50px 20px; max-width: 900px; margin: auto; }
        .about-hero { display: flex; justify-content: center; text-align: center; flex-direction: column; gap: 30px; }
        .about-text h1 { font-size: 36px; margin-bottom: 20px; color: #00d8ff; }
        .highlight { color: #00d8ff; }
        .hero-subtitle { font-size: 18px; line-height: 1.6; color: #555; margin-bottom: 25px, font-family: 'big-stroke', sans-serif ,font style: italic; }
        .flying-word {
          display: inline-block;
          color: #d76cd0;
          opacity: 0;
          transform: translateY(90px) rotate(1deg);
          transition: all 0.8s ease-in-out;
          font-size: 50px;
          font-weight: 900;
          font-family: 'big-stroke', sans-serif;
        }
        .flying-word.in { opacity: 1; transform: translateY(0) rotate(0deg); }
        .flying-word.out { opacity: 0; transform: translateY(-30px) rotate(-5deg); }

        .skills { margin-top: 25px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
        .skill { background: #111; color: #00d8ff; padding: 8px 14px; border-radius: 6px; font-size: 14px; font-weight: 500; transition: 0.3s; }
        .skill:hover { background: #00d8ff; color: #111; transform: translateY(-3px); }

        @media(max-width: 768px) { .about-text h1 { font-size: 28px; } .hero-subtitle { font-size: 16px; } }
      `}</style>
    </div>
  );
}

export default About;