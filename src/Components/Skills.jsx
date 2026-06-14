export default function Skills() {
  const skills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Java",
    "DSA",
    "AWS",
    "Git & GitHub",
  ];

  return (
    <section
      id="skills"
      style={{
        padding: "100px 8%",
        background: "#111827",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#38bdf8",
          fontSize: "42px",
          marginBottom: "50px",
        }}
      >
        Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill}
            style={{
              background: "#1f2937",
              padding: "30px",
              borderRadius: "15px",
              textAlign: "center",
              transition: "0.3s",
              cursor: "pointer",
            }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}