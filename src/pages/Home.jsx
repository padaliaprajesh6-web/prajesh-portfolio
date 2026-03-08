import { useState, useEffect } from "react";
import Slider from "../components/Slider";

// Floating AI Chat Component (same as before)
function FloatingChat() { 
  /*...keep your previous FloatingChat code...*/ 
}


function Home() {
  const words = [
    "Full Stack Developer",
    "React Expert",
    "Node.js Enthusiast",
    "Problem Solver",
    "Tech Lover",
    "Code Creator"
  ];

  const [currentWord,setCurrentWord] = useState(0);
  const [animate,setAnimate] = useState(true);

  useEffect(()=>{
    const interval = setInterval(()=>{
      setAnimate(false);
      setTimeout(()=>{
        setCurrentWord((prev)=>(prev+1)%words.length);
        setAnimate(true);
      },500)
    },2500);
    return ()=>clearInterval(interval);
  },[words.length]);

  return (
    <div className="home-container">

      {/* Hero */}
      <section className="hero">
        <h1>Hi, I'm <span className="highlight">Prajesh Satish Padalia</span></h1>
        <p className="tagline">
          Passionate <span className={`flying-word ${animate ? "in":"out"}`}>{words[currentWord]}</span>
        </p>

        <Slider />

        <div className="hero-buttons">
          <a href="/projects" className="btn primary">View Projects</a>
          <a href="/contact" className="btn secondary">Contact Me</a>
        </div>
      </section>

      {/* 3D Skills Cubes */}
      <section className="skills-3d">
        <h2>Technologies I Love</h2>
        <div className="cube-container">
          <div className="cube">
            <div className="face front">React</div>
            <div className="face back">Node.js</div>
            <div className="face top">MongoDB</div>
            <div className="face bottom">Express</div>
            <div className="face left">JS</div>
            <div className="face right">HTML/CSS</div>
          </div>
        </div>
      </section>

      {/* Highlights Cards */}
      <section className="highlights">
        <h2>Quick Highlights</h2>
        <div className="cards">
          <div className="card"><h3>📍 Location</h3><p>Nikol, Ahmedabad, India</p></div>
          <div className="card"><h3>💻 Technologies</h3><p>React, Node.js, MongoDB, Express, JavaScript, HTML & CSS</p></div>
          <div className="card"><h3>🚀 Experience</h3><p>2+ years building modern web apps</p></div>
          <div className="card"><h3>🎯 Projects</h3><p>12+ delivered successfully</p></div>
          <div className="card"><h3>🏆 Clients</h3><p>Worked with startups & small businesses</p></div>
        </div>
      </section>

      {/* Floating Chat */}
      <FloatingChat />

      {/* Inline CSS */}
      <style>{`
        .home-container{max-width:1100px;margin:auto;padding:30px 20px; font-family:sans-serif;}
        .hero{text-align:center;margin-bottom:50px;}
        .hero h1{font-size:40px;margin-bottom:15px;}
        .highlight{color:#00d8ff;}
        .tagline{font-size:20px;color:#555;margin-bottom:25px;line-height:1.6;min-height:30px;}
        .flying-word{display:inline-block;opacity:0;transform:translateY(20px) rotate(5deg);transition:all 0.5s ease-in-out;color:#00d8ff;font-weight:600;}
        .flying-word.in{opacity:1;transform:translateY(0) rotate(0deg);}
        .flying-word.out{opacity:0;transform:translateY(-20px) rotate(-5deg);}
        .hero-buttons{margin-top:20px;display:flex;justify-content:center;gap:15px;flex-wrap:wrap;}
        .btn{padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:600;transition:0.3s;}
        .btn.primary{background:#00d8ff;color:#111;}
        .btn.primary:hover{background:#0097a7;color:#fff;}
        .btn.secondary{background:#111;color:#00d8ff;border:2px solid #00d8ff;}
        .btn.secondary:hover{background:#00d8ff;color:#111;}

        /* 3D Cube Styles */
        .skills-3d{margin:50px auto;text-align:center;}
        .skills-3d h2{color:#00d8ff;margin-bottom:30px;font-size:28px;}
        .cube-container{perspective:800px; display:flex; justify-content:center;}
        .cube{
          width:150px;height:150px;
          position:relative;
          transform-style: preserve-3d;
          animation: rotateCube 10s infinite linear;
        }
        .cube .face{
          position:absolute;
          width:150px;height:150px;
          display:flex;justify-content:center;align-items:center;
          font-weight:bold;color:#111;background:#00d8ff;
          border:2px solid #fff; border-radius:10px;
        }
        .cube .front { transform: rotateY(0deg) translateZ(75px);}
        .cube .back { transform: rotateY(180deg) translateZ(75px);}
        .cube .right { transform: rotateY(90deg) translateZ(75px);}
        .cube .left { transform: rotateY(-90deg) translateZ(75px);}
        .cube .top { transform: rotateX(90deg) translateZ(75px);}
        .cube .bottom { transform: rotateX(-90deg) translateZ(75px);}
        @keyframes rotateCube { 0%{transform:rotateX(0deg) rotateY(0deg);} 100%{transform:rotateX(360deg) rotateY(360deg);} }

        /* Highlights Cards */
        .highlights{text-align:center;margin-top:50px;}
        .highlights h2{font-size:28px;color:#00d8ff;margin-bottom:25px;}
        .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;}
        .card{background:#111;color:#fff;padding:20px;border-radius:10px;transition:0.3s;transform-style:preserve-3d;}
        .card:hover{transform:rotateY(10deg) translateY(-5px);box-shadow:0 10px 20px rgba(0,216,255,0.3);}
        .card h3{margin-bottom:10px;font-size:18px;color:#00d8ff;}
        .card p{font-size:14px;color:#ccc;}
        @media(max-width:768px){.hero h1{font-size:32px}.tagline{font-size:16px}}
      `}</style>
    </div>
  )
}

export default Home;