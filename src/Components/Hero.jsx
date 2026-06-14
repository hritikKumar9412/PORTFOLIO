import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top right, rgba(56,189,248,.15), transparent 35%), #020617",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "120px 8%",
        color: "white",
        gap: "60px",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ maxWidth: "650px" }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            color: "#38bdf8",
            letterSpacing: "2px",
            marginBottom: "15px",
            fontWeight: "600",
          }}
        >
          AVAILABLE FOR FREELANCE WORK
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            fontSize: "78px",
            fontWeight: "900",
            lineHeight: "0.95",
            marginBottom: "20px",
            background:
              "linear-gradient(90deg,#38bdf8,#8b5cf6,#ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BUILDING
          <br />
          DIGITAL
          <br />
          PRODUCTS
        </motion.h1>

        <h2
          style={{
            fontSize: "34px",
            color: "#38bdf8",
            marginBottom: "15px",
          }}
        >
          Hritik Kumar
        </h2>

        <p
          style={{
            fontSize: "22px",
            color: "#cbd5e1",
            marginBottom: "12px",
          }}
        >
          MERN Stack Developer • Java • DSA
        </p>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
            lineHeight: "1.8",
            maxWidth: "600px",
          }}
        >
          I build fast, scalable and user-friendly web applications
          using React, Node.js, MongoDB and modern development tools.
          Passionate about solving real-world problems through clean
          code and strong system design.
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "35px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#projects"
            style={{
              background:
                "linear-gradient(90deg,#38bdf8,#8b5cf6)",
              color: "white",
              textDecoration: "none",
              padding: "15px 28px",
              borderRadius: "14px",
              fontWeight: "700",
            }}
          >
            View Projects
          </a>

          <a
            href="/Hritik_Kumar_Cognizant_Resume.pdf"
            download
            style={{
              border: "1px solid rgba(255,255,255,.2)",
              color: "white",
              textDecoration: "none",
              padding: "15px 28px",
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaDownload />
            Resume
          </a>
        </div>

        {/* Social Icons */}
        <div
          style={{
            display: "flex",
            gap: "25px",
            marginTop: "35px",
            fontSize: "32px",
          }}
        >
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
        </div>

        {/* Stats */}
        <div
          style={{
            display: "flex",
            gap: "50px",
            marginTop: "50px",
          }}
        >
          <div>
            <h2 style={{ color: "#38bdf8" }}>10+</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2 style={{ color: "#38bdf8" }}>500+</h2>
            <p>DSA Problems</p>
          </div>

          <div>
            <h2 style={{ color: "#38bdf8" }}>1+</h2>
            <p>Years Learning</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/hero.jpg"
          alt="Hritik Kumar"
          style={{
            width: "560px",
            borderRadius: "32px",
            border: "1px solid rgba(255,255,255,.1)",
            boxShadow:
              "0 0 40px rgba(56,189,248,.25), 0 0 120px rgba(56,189,248,.15)",
          }}
        />
      </motion.div>
    </section>
  );
}