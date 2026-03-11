import { Link } from "react-router-dom"
import "./Home.css"

export default function Home() {
  return (
    <main className="home-page">
      <div className="hero-glow" />
      <section className="hero">
        <div className="hero-badge">👋 Available for opportunities</div>
        <h1 className="hero-name">
          Sim <span className="gradient-text">Qing Rong</span>
        </h1>
        <p className="hero-title">Full Stack Developer · AI &amp; Automation Builder</p>
        <p className="hero-desc">
          I build intelligent web applications, automation tools, and mobile experiences.
          Passionate about turning ideas into clean, efficient code.
        </p>
        <div className="hero-cta">
          <Link to="/projects" className="btn btn-primary">View Projects →</Link>
          <Link to="/contact" className="btn btn-outline">Get In Touch</Link>
        </div>
        <div className="hero-stack">
          {["React", "Node.js", "Python", "React Native", "Web3", "OpenAI API"].map(t => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </section>
    </main>
  )
}
