export default function Projects() {
  const projects = [
    {
      title: "Expense Tracker & Analytics Dashboard",
      desc: "A full-stack expense tracking application with income & expense management, interactive charts, analytics dashboard, and transaction tracking features.",
      tech: "React • Node.js • Express.js • MongoDB • Chart.js",
      github:
        "https://github.com/Harshchimnanii/Expense-tracker-using-data-visualization-project/tree/Hritik-Backend-income-expense",
      demo:
        "https://github.com/Harshchimnanii/Expense-tracker-using-data-visualization-project/tree/Hritik-Backend-income-expense",
    },

    {
      title: "Swiggy Clone",
      desc: "A responsive food delivery application inspired by Swiggy featuring restaurant listings, menu browsing, search functionality, and modern UI design.",
      tech: "React • JavaScript • CSS • API Integration",
      github: "https://github.com/hritikKumar9412/SwiggyClone",
      demo: "PASTE_SWIGGY_CLONE_LIVE_DEMO",
    },

    {
      title: "Portfolio Website",
      desc: "Modern personal portfolio website showcasing projects, skills, experience, and contact information with premium UI and animations.",
      tech: "React • Framer Motion • CSS",
      github: "PASTE_PORTFOLIO_GITHUB_LINK",
      demo: "PASTE_PORTFOLIO_LIVE_DEMO",
    },

    {
      title: "Task Manager",
      desc: "Task management application with CRUD operations, authentication, and responsive user interface for productivity tracking.",
      tech: "React • Express.js • MongoDB",
      github: "PASTE_TASK_MANAGER_GITHUB_LINK",
      demo: "PASTE_TASK_MANAGER_LIVE_DEMO",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        padding: "120px 8%",
        background: "#020617",
        color: "white",
      }}
    >
      <p
        style={{
          textAlign: "center",
          color: "#38bdf8",
          letterSpacing: "2px",
          marginBottom: "10px",
        }}
      >
        MY WORK
      </p>

      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          fontWeight: "800",
          marginBottom: "15px",
        }}
      >
        Featured Projects
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          marginBottom: "70px",
        }}
      >
        Some of my recent development projects.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "30px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,.05)",
              backdropFilter: "blur(15px)",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: "25px",
              overflow: "hidden",
            }}
          >
           
            <div style={{ padding: "25px" }}>
              <h2
                style={{
                  color: "#38bdf8",
                  marginBottom: "15px",
                }}
              >
                {project.title}
              </h2>

              <p
                style={{
                  color: "#cbd5e1",
                  lineHeight: "1.8",
                  marginBottom: "20px",
                }}
              >
                {project.desc}
              </p>

              <p
                style={{
                  color: "#94a3b8",
                  marginBottom: "25px",
                }}
              >
                {project.tech}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "15px",
                }}
              >
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button
                    style={{
                      padding: "12px 22px",
                      border: "none",
                      borderRadius: "12px",
                      background:
                        "linear-gradient(90deg,#38bdf8,#8b5cf6)",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    Live Demo
                  </button>
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <button
                    style={{
                      padding: "12px 22px",
                      borderRadius: "12px",
                      border: "1px solid #38bdf8",
                      background: "transparent",
                      color: "#38bdf8",
                      cursor: "pointer",
                      fontWeight: "600",
                    }}
                  >
                    GitHub
                  </button>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}