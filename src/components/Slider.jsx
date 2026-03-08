import { useState, useEffect } from "react";
import "../styles/slider.css";

const slides = [
  { title: "Full Stack Developer", desc: "Building modern, responsive web applications" },
  { title: "React Developer", desc: "Creating dynamic and user-friendly UI experiences" },
  { title: "Problem Solver", desc: "Turning innovative ideas into real products" },
];

function Slider() {
  const [index, setIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Slider change
  useEffect(() => {
    const interval = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(interval);
  }, []);

  // Mouse move listener
  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const goToSlide = (i) => setIndex(i);

  // Map mouse to rotation degrees
  const rotateZ = ((mousePos.x / window.innerWidth) - 0.5) * 180; // left/right
  const rotateX = ((mousePos.y / window.innerHeight) - 0.5) * 60;  // up/down tilt

  return (
    <div className="slider-wrapper">

      {/* Neon 3D background */}
      <div className="neon-bg"></div>

      {/* Orbiting 3D cube */}
      <div
        className="cube-orbit"
        style={{ transform: `rotateZ(${rotateZ}deg) rotateX(${rotateX}deg)` }}
      >
        <div className="tech-cube">
          <div className="cube-face front">React</div>
          <div className="cube-face back">Node.js</div>
          <div className="cube-face right">MongoDB</div>
          <div className="cube-face left">Express</div>
          <div className="cube-face top">JS</div>
          <div className="cube-face bottom">HTML/CSS</div>
        </div>
      </div>

      <div className="slider-container">
        <div className="slider-content fade-scale">
          <h1>{slides[index].title}</h1>
          <p>{slides[index].desc}</p>
        </div>

        <div className="slider-dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => goToSlide(i)}
            ></span>
          ))}
        </div>
      </div>

      <style>{`
        .slider-wrapper{position: relative; max-width: 900px; margin:50px auto; text-align:center; perspective:1500px;}
        .neon-bg{position:absolute; top:0; left:0; right:0; bottom:0; background:radial-gradient(circle at center, #00d8ff55, transparent 70%); z-index:0; border-radius:20px; filter:blur(60px);}
        .slider-container{position:relative; z-index:1;}
        .slider-content{padding:50px 20px; border-radius:15px; color:#00d8ff; box-shadow:0 10px 30px rgba(0,216,255,0.3); background: rgba(17,17,17,0.85); transition: all 0.8s ease;}
        .slider-content h1{font-size:40px;margin-bottom:15px;}
        .slider-content p{font-size:20px;color:#ccc;line-height:1.5;}
        .fade-scale{opacity:0; transform:scale(0.95); animation:fadeInScale 0.8s forwards;}
        @keyframes fadeInScale{0%{opacity:0; transform:scale(0.95);} 100%{opacity:1; transform:scale(1);}}
        .slider-dots{margin-top:20px; display:flex; justify-content:center; gap:15px;}
        .dot{width:20px;height:20px;background:#555;border-radius:50%;cursor:pointer;transition:0.3s;}
        .dot.active{width:24px;height:24px;background:#00d8ff; box-shadow:0 0 15px #00d8ff;}
        .dot:hover{transform:scale(1.2);background:#00d8ff;}

        .cube-orbit{position:absolute; top:50%; left:50%; width:300px; height:300px; margin:-150px 0 0 -150px; transform-style: preserve-3d; z-index:0; transition: transform 0.2s ease-out;}
        .tech-cube{width:120px; height:120px; margin:auto; transform-style: preserve-3d; animation: rotateCube 8s linear infinite;}
        @keyframes rotateCube{0%{transform: rotateX(0deg) rotateY(0deg);} 100%{transform: rotateX(360deg) rotateY(360deg);}}
        .cube-face{position:absolute; width:120px; height:120px; display:flex; justify-content:center; align-items:center; font-weight:bold; color:#111; background:#00d8ffaa; border:2px solid #fff; border-radius:10px;}
        .cube-face.front{transform:rotateY(0deg) translateZ(90px);}
        .cube-face.back{transform:rotateY(180deg) translateZ(90px);}
        .cube-face.right{transform:rotateY(90deg) translateZ(90px);}
        .cube-face.left{transform:rotateY(-90deg) translateZ(90px);}
        .cube-face.top{transform:rotateX(90deg) translateZ(90px);}
        .cube-face.bottom{transform:rotateX(-90deg) translateZ(90px);}
        @media(max-width:768px){.slider-content h1{font-size:28px;}.slider-content p{font-size:16px;}.tech-cube{width:80px;height:80px;}.cube-face{width:80px;height:80px;}.cube-orbit{width:200px;height:200px;margin:-100px 0 0 -100px;}}
      `}</style>
    </div>
  );
}

export default Slider;