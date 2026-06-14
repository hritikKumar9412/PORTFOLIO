export default function About() {
  return (
    <section
      id="about"
      style={{
        background: "#0f172a",
        color: "white",
        padding: "120px 8%",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
      >
        {/* Left Side */}
        <div>
          <p
            style={{
              color: "#38bdf8",
              letterSpacing: "2px",
              marginBottom: "15px",
              fontWeight: "600",
            }}
          >
            ABOUT ME
          </p>

       <h2
  style={{
    fontSize: "56px",
    fontWeight: "800",
    marginBottom: "25px",
    background:
      "linear-gradient(90deg,#38bdf8,#8b5cf6,#ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  }}
>
  Turning Ideas Into
  <br />
  Real Products
</h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "18px",
            }}
          >
            I'm Hritik Kumar, a Full Stack MERN Developer passionate
            about building modern web applications, scalable APIs and
            solving challenging problems through code.
          </p>

          <p
            style={{
              color: "#94a3b8",
              lineHeight: "1.9",
              fontSize: "18px",
              marginTop: "20px",
            }}
          >
            Currently working as a Web Developer Intern at SOL9X,
            where I contribute to real-world projects while continuously
            improving my skills in React, Node.js, MongoDB, Java and
            Data Structures & Algorithms.
          </p>
        </div>

        {/* Right Side Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={cardStyle}>
            <h3 style={{ color: "#38bdf8" }}>
              🚀 Full Stack Development
            </h3>

            <p>
              Building scalable MERN applications with modern UI and APIs.
            </p>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#38bdf8" }}>
              💻 Java & DSA
            </h3>

            <p>
              Strong problem-solving skills through Data Structures
              and Algorithms.
            </p>
          </div>

          <div style={cardStyle}>
            <h3 style={{ color: "#38bdf8" }}>
              🌐 Freelance Ready
            </h3>

            <p>
              Creating business websites, dashboards, APIs and
              responsive web applications.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const cardStyle = {
  background: "rgba(255,255,255,.05)",
  backdropFilter: "blur(15px)",
  border: "1px solid rgba(255,255,255,.08)",
  borderRadius: "20px",
  padding: "25px",
  color: "#cbd5e1",
};