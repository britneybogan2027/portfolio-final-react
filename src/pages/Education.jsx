
import { Link } from "react-router-dom";

function Education() {
  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>My Education</h1>

          <p>
            Learn more about my academic journey,
            achievements, and educational background
            as a Computer Science student.
          </p>
        </div>
      </section>

      {/* University Education */}
      <section className="section">
        <div className="container">
          <h2>University of Memphis</h2>

          <h3>Bachelor of Science in Computer Science</h3>

          <p>
            <strong>Classification:</strong> Senior
          </p>

          <p>
            <strong>Expected Graduation:</strong> May 2027
          </p>

          <p>
            I am a first-generation college student
            pursuing a Bachelor of Science in Computer
            Science at the University of Memphis.
          </p>

          <p>
            Throughout my academic journey, I have
            developed knowledge in programming,
            algorithms, operating systems, and
            software development.
          </p>
        </div>
      </section>

      {/* Academic Coursework */}
      <section className="section highlights">
        <div className="container">
          <h2>Relevant Coursework</h2>

          <p>
            My coursework has helped me build a
            foundation in computer science concepts
            and practical technical skills.
          </p>

          <ul className="info-list">
            <li>C Programming</li>
            <li>C++ Programming</li>
            <li>Operating Systems</li>
            <li>Algorithms and Data Structures</li>
            <li>Web Design and Development</li>
          </ul>
        </div>
      </section>

      {/* Academic Achievements */}
      <section className="section">
        <div className="container">
          <h2>Academic Achievements</h2>

          <p>
            I have worked to maintain academic
            excellence while participating in
            leadership and service opportunities.
          </p>

          <ul className="info-list">
            <li>University of Memphis Dean's List</li>
            <li>Outstanding Sophomore Recognition</li>
            <li>Omicron Delta Kappa Membership</li>
            <li>First-Generation College Student</li>
          </ul>
        </div>
      </section>

      {/* Career Interests */}
      <section className="section highlights">
        <div className="container">
          <h2>Academic &amp; Career Interests</h2>

          <p>
            My academic experiences have strengthened
            my interest in Information Technology
            and Cybersecurity.
          </p>

          <p>
            I hope to continue gaining practical
            experience with computer systems,
            information security, and technology
            infrastructure as I prepare for my
            professional career.
          </p>
        </div>
      </section>

      {/* Projects Link */}
      <section className="section">
        <div className="container">
          <h2>Explore My Work</h2>

          <p>
            My academic experiences have given me
            opportunities to apply classroom concepts
            through programming and technical projects.
          </p>

          <Link to="/projects" className="btn">
            View My Projects
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Education;
