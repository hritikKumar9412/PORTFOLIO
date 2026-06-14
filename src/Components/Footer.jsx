import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        color: "white",
        padding: "60px 8% 30px",
        borderTop: "1px solid rgba(255,255,255,.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
          marginBottom: "40px",
        }}
      >
        {/* Left */}
        <div>
          <h2
            style={{
              color: "#38bdf8",
              marginBottom: "15px",
            }}
          >
            Hritik Kumar
          </h2>

          <p
            style={{
              color: "#94a3b8",
              maxWidth: "350px",
              lineHeight: "1.8",
            }}
          >
            Full Stack MERN Developer passionate about
            building scalable web applications and
            solving real-world problems.
          </p>
        </div>

        {/* Center */}
        <div>
          <h3 style={{ marginBottom: "15px" }}>
            Quick Links
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <a href="#about" style={linkStyle}>
              About
            </a>

            <a href="#skills" style={linkStyle}>
              Skills
            </a>

            <a href="#projects" style={linkStyle}>
              Projects
            </a>

            <a href="#contact" style={linkStyle}>
              Contact
            </a>
          </div>
        </div>

        {/* Right */}
        <div>
          <h3 style={{ marginBottom: "15px" }}>
            Connect
          </h3>

          <div
            style={{
              display: "flex",
              gap: "20px",
              fontSize: "24px",
            }}
          >
            <a
              href="mailto:hritikthakur200@gmail.com"
            >
              <FaEnvelope color="#38bdf8" />
            </a>

            <a
              href="https://github.com/hritikKumar9412"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub color="white" />
            </a>

            <a
              href="https://www.linkedin.com/in/hritik-kumar-329448348/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin color="#38bdf8" />
            </a>

            <a
              href="https://www.instagram.com/rajputana___hritik/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram color="#E1306C" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,.08)",
          paddingTop: "25px",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
       Available for Freelance & Full-Time Opportunities
      </div>
    </footer>
  );
}

const linkStyle = {
  color: "#94a3b8",
  textDecoration: "none",
};