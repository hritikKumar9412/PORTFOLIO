export default function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        width: "90%",
        maxWidth: "1300px",
        padding: "18px 35px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "20px",
        zIndex: 1000,
        boxShadow: "0 8px 30px rgba(0,0,0,.2)",
      }}
    >
      {/* Logo */}
      <div>
        <h2
          style={{
            color: "#38bdf8",
            fontSize: "26px",
            margin: 0,
            fontWeight: "800",
          }}
        >
          HK
        </h2>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "35px",
          alignItems: "center",
        }}
      >
        <a style={linkStyle} href="#about">About</a>
        <a style={linkStyle} href="#skills">Skills</a>
        <a style={linkStyle} href="#projects">Projects</a>
        <a style={linkStyle} href="#contact">Contact</a>

        <a
          href="#contact"
          style={{
            background: "#38bdf8",
            color: "#020617",
            textDecoration: "none",
            padding: "12px 22px",
            borderRadius: "12px",
            fontWeight: "700",
          }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "#ffffff",
  textDecoration: "none",
  fontSize: "16px",
  fontWeight: "500",
};