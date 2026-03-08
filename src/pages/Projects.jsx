import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projects = [
    { 
      title: "blog  post ", 
      desc: "React ecommerce project with dynamic cart & product filtering.", 
      link: "https://blog-mu-seven-n3tuq5o8ov.vercel.app/", 
      tech: "React, CSS, JS" 
    },
    { 
      title: "Personal Finance Tracker", 
      desc: "API-based recipe search with ingredients filter and responsive UI.", 
      link: "https://tracker-one-chi.vercel.app/", 
      tech: "React, API, CSS" 
    },
    { 
      title: "Todo App", 
      desc: "Task manager with add, delete, edit, and mark complete functionality.", 
      link: "https://dynamic-todo-eight.vercel.app/", 
      tech: "React, JS, LocalStorage" 
    },
    { 
      title: "quiz-app", 
      desc: "Product website with routing, cart, and search features.", 
      link: "https://quiz-app-delta-nine-37.vercel.app/", 
      tech: "React, Router, CSS" 
    },
    { 
      title: "Portfolio Website", 
      desc: "Personal portfolio with animated hero, projects showcase, and contact form.", 
      link: "#", // You can replace this with your actual portfolio link if deployed
      tech: "React, CSS, Animation" 
    },
    { 
      title: "Weather App", 
      desc: "Shows live weather data using OpenWeather API and beautiful UI cards.", 
      link: "https://weather-dashboard-ashen-tau.vercel.app/", 
      tech: "React, API, CSS" 
    },
    { 
      title: "Chat App", 
      desc: "Real-time chat application with rooms and online status.", 
      link: "#", // Replace with deployed link if available
      tech: "React, Firebase, CSS" 
    },
    { 
      title: "bookstore-inventory-", 
      desc: "A full-featured blog website with posts, comments, and admin panel.", 
      link: "https://bookstore-inventory-three.vercel.app/", 
      tech: "React, Node.js, MongoDB" 
    },
     
  ];

  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <p className="projects-intro">
        Here are some of the projects I've built. Each project showcases my skills in building dynamic, responsive, and modern web applications.
      </p>

      <div className="projects-grid">
        {projects.map((p, index) => (
          <ProjectCard
            key={index}
            title={p.title}
            desc={p.desc}
            link={p.link}
            tech={p.tech}
          />
        ))}
      </div>

      <style>{`
        .projects-container {
          max-width: 1100px;
          margin: auto;
          padding: 40px 20px;
          text-align: center;
        }

        .projects-container h1 {
          font-size: 36px;
          color: #00d8ff;
          margin-bottom: 10px;
        }

        .projects-intro {
          font-size: 16px;
          color: #555;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        @media(max-width: 768px){
          .projects-container h1 { font-size: 28px; }
        }
      `}</style>
    </div>
  );
}

export default Projects;