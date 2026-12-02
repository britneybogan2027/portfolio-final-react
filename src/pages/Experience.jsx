
import { Link } from "react-router-dom";

function Experience() {
  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>Professional Experience</h1>

          <p>
            Explore my professional background, workplace
            experiences, and the skills I continue to
            develop as I prepare for a career in technology.
          </p>
        </div>
      </section>

      {/* Raymond James */}
      <section className="section">
        <div className="container">
          <h2>Raymond James</h2>
          <h3>Student Employee</h3>

          <p>
            Through my experience with Raymond James,
            I have developed professional communication,
            time management, collaboration, and
            organizational skills.
          </p>

          <p>
            Working in a professional environment has
            strengthened my understanding of workplace
            accountability, adaptability, and the
            importance of continuous learning.
          </p>
        </div>
      </section>

      {/* Professional Skills */}
      <section className="section highlights">
        <div className="container">
          <h2>Professional Skills</h2>

          <p>
            My work experience has helped me build
            skills that are valuable in both business
            and technology environments.
          </p>

          <ul className="info-list">
            <li>Professional Communication</li>
            <li>Teamwork and Collaboration</li>
            <li>Time Management</li>
            <li>Organization and Attention to Detail</li>
            <li>Problem-Solving</li>
            <li>Adaptability</li>
          </ul>
        </div>
      </section>

      {/* Career Development */}
      <section className="section">
        <div className="container">
          <h2>Professional Development</h2>

          <p>
            As I continue my Computer Science education,
            I am interested in gaining additional hands-on
            experience in Information Technology,
            Cybersecurity, and computer systems.
          </p>

          <p>
            My goal is to build on my professional
            experiences while developing the technical
            knowledge needed to contribute to
            technology-focused organizations.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="section highlights">
        <div className="container">
          <h2>Let's Connect</h2>

          <p>
            I welcome opportunities to connect with
            professionals, learn about the technology
            industry, and continue developing my skills.
          </p>

          <Link to="/contact" className="btn">
            Contact Me
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Experience;
