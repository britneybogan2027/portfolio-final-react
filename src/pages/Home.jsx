
import { Link } from "react-router-dom";

function Home() {
  return (
    <main id="main-content">

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">

          <p className="intro-text">
            Welcome to My Portfolio
          </p>

          <h1>Hello, I'm Britney Bogan!</h1>

          <p className="hero-subtitle">
            Computer Science Student |
            Aspiring IT &amp; Cybersecurity Professional |
            Campus Leader
          </p>

          <p>
            I am a senior majoring in Computer Science at
            the University of Memphis, with a strong
            interest in Information Technology (IT)
            and Cybersecurity. I am passionate about
            technology, problem-solving, and understanding
            how computer systems operate and remain secure.
            Through my academic experiences, professional
            development, and leadership involvement,
            I continue to strengthen my technical and
            interpersonal skills while preparing for a
            successful career in the technology industry.
          </p>

          
        <Link to="/about" className="btn">
            Learn More About Me
        </Link>


        </div>
      </section>

      {/* About Me Preview */}
      <section className="section">
        <div className="container">

          <h2>Get to Know Me</h2>

          <p>
            As a first-generation college student at
            the University of Memphis, I am committed
            to academic excellence, personal growth,
            and creating meaningful opportunities
            for myself and others.
          </p>

          <p>
            My academic journey has allowed me to
            develop a foundation in programming,
            software development, and computer systems.
            I am especially interested in expanding
            my knowledge of IT infrastructure,
            cybersecurity, and network security.
          </p>

          <p>
            Outside of academics, I enjoy participating
            in campus leadership, professional
            development opportunities, and community
            involvement.
          </p>

        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="section highlights">
        <div className="container">

          <h2>Explore My Portfolio</h2>

          <div className="card-grid">

            <article className="card">
              <h3>About Me</h3>

              <p>
                Learn more about my educational
                background, leadership involvement,
                and career interests in IT and
                Cybersecurity.
              </p>

              
            <Link to="/about">Read More</Link>

            </article>

            <article className="card">
              <h3>My Projects</h3>

              <p>
                Explore my technical projects and
                programming experience, including
                software development and problem-solving.
              </p>

              
              <Link to="/projects">View Projects</Link>

            </article>

            <article className="card">
              <h3>Contact Me</h3>

              <p>
                Interested in connecting, discussing
                technology, or learning more about my
                professional interests?
              </p>

              
              <Link to="/contact">Get in Touch</Link>

            </article>

          </div>
        </div>
      </section>

      {/* Professional Goals */}
      <section className="section">
        <div className="container">

          <h2>My Professional Goals</h2>

          <p>
            My professional goal is to establish
            a successful career in Information
            Technology or Cybersecurity, where
            I can apply my technical knowledge,
            solve complex problems, and help
            organizations maintain secure
            and efficient systems.
          </p>

          <p>
            I am particularly interested in
            exploring cybersecurity, network
            security, IT infrastructure,
            and software development.
          </p>

          <p>
            Ultimately, I hope to build a career
            that allows me to continuously learn,
            contribute to innovative solutions,
            and make a meaningful impact in
            the technology industry.
          </p>

        </div>
      </section>

    </main>
  );
}

export default Home;
