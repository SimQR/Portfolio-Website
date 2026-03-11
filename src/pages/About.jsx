import "./About.css"

const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: ["React", "React Native", "JavaScript (ES6+)", "HTML / CSS", "Vite"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: ["Node.js", "Express", "REST APIs", "Python"],
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    items: ["Git", "GitHub", "Web3.js", "OpenAI API", "Kafka", "Redis","PostgreSQL","MySQL","Postman"],
  },
]

export default function About() {
  return (
    <main className="page about-page">
      <section className="section-header">
        <h1>About <span className="gradient-text">Me</span></h1>
        <div className="divider" />
      </section>

      <section className="about-bio">
        <p>
          Hi! I&apos;m <strong>Sim Qing Rong (QR)</strong>, a developer with a strong foundation
          in <strong>backend engineering</strong> — building APIs, automation tools, and
          server-side logic that actually holds up. I care about clean architecture,
          practical problem-solving, and writing code that&apos;s easy to maintain.
        </p>
        <p>
          On the side, I&apos;m <strong>self-teaching frontend development</strong> through
          hands-on projects with React and React Native. I enjoy the challenge of
          connecting the dots between backend systems and polished user interfaces.
        </p>
        <p>
          I&apos;m also actively <strong>exploring AI development</strong> — integrating
          large language models and AI APIs into real applications. Beyond building with AI,
          I leverage <strong>AI-assisted development</strong> as part of my daily workflow
          to write better code faster, debug smarter, and ship with confidence.
        </p>
      </section>

      <section className="skills-section">
        <h2>Tech <span className="gradient-text">Stack</span></h2>
        <div className="skills-grid">
          {skills.map(({ category, icon, items }) => (
            <div key={category} className="skill-card">
              <div className="skill-card-header">
                <span className="skill-icon">{icon}</span>
                <h3>{category}</h3>
              </div>
              <div className="skill-tags">
                {items.map(item => (
                  <span key={item} className="tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
