function ProjectCard({ title, desc, link, tech }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      {tech && <p className="tech">Tech: {tech}</p>}
      {link && <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">View Project</a>}

      <style>{`
        .project-card {
          background: #111;
          color: #fff;
          padding: 20px;
          border-radius: 12px;
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 25px rgba(0, 216, 255, 0.3);
        }
        .project-card h3 {
          color: #00d8ff;
          margin-bottom: 10px;
        }
        .project-card p {
          font-size: 14px;
          color: #ccc;
          margin-bottom: 10px;
        }
        .project-card .tech {
          font-size: 13px;
          color: #00d8ff;
          margin-bottom: 10px;
        }
        .project-link {
          color: #111;
          background: #00d8ff;
          padding: 6px 12px;
          border-radius: 6px;
          text-decoration: none;
          font-weight: 600;
          align-self: flex-start;
          transition: 0.3s;
        }
        .project-link:hover {
          background: #0097a7;
        }
      `}</style>
    </div>
  );
}

export default ProjectCard;