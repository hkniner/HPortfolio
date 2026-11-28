import ParticleField from "./components/ParticleField";
import Glass from "./components/Glass";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Intro from "./components/Intro";

const SKILLS = {
  "Frontend": ["TypeScript", "React", "Next.js", "CSS"],
  "Backend": ["Node.js", "SQL", "MySQL", "Java", "C"],
  "Data & AI": ["Python", "Pandas", "LLM APIs", "ETL Processes"],
};

export default function Home() {
  return (
    <>
      <Intro />
      <ParticleField />
      <main className="wrap">
        <Glass as="nav">
          <a id="nav-logo" className="logo" href="#">HK</a>
          <ul>
            <li><a href="#work">Work</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </Glass>

        <Hero />

        <section id="work">
          <h2>Selected work</h2>
          <Projects />
        </section>

        <section id="skills">
          <h2>My Technologies</h2>
          <div className="skills">
            {Object.entries(SKILLS).map(([group, items]) => (
              <Glass glow key={group}>
                <h3>{group}</h3>
                <div className="tags">{items.map((s) => <span key={s} className="tag">{s}</span>)}</div>
              </Glass>
            ))}
          </div>
        </section>

        <section id="contact"><Contact /></section>
        <footer>© {new Date().getFullYear()} Henry Koch</footer>
      </main>
    </>
  );
}