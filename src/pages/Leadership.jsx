
import { Link } from "react-router-dom";

function Leadership() {
  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>Leadership &amp; Involvement</h1>

          <p>
            Discover how campus leadership, service,
            and student organizations have shaped my
            college experience.
          </p>
        </div>
      </section>

      {/* Leadership Introduction */}
      <section className="section">
        <div className="container">
          <h2>My Leadership Journey</h2>

          <p>
            Leadership and service have been important
            parts of my experience at the University
            of Memphis.
          </p>

          <p>
            Through my involvement in student
            organizations and campus programs,
            I have developed communication,
            teamwork, organization, and
            problem-solving skills.
          </p>
        </div>
      </section>

      {/* Campus Leadership */}
      <section className="section highlights">
        <div className="container">
          <h2>Campus Leadership Roles</h2>

          <h3>National Pan-Hellenic Council</h3>
          <p>
            <strong>Position:</strong> Secretary
          </p>
          <p>
            My involvement has given me opportunities
            to strengthen my organizational and
            communication skills while supporting
            council activities.
          </p>

          <h3>Student Government Association</h3>
          <p>
            <strong>Position:</strong> Student Court
            Associate Justice
          </p>
          <p>
            This role has allowed me to participate
            in student governance and develop my
            understanding of responsibility,
            fairness, and leadership.
          </p>

          <h3>University of Memphis Housing</h3>
          <p>
            <strong>Position:</strong> Resident Advisor
          </p>
          <p>
            As a Resident Advisor, I support residents,
            encourage community involvement, and
            help promote a welcoming residential
            environment.
          </p>
        </div>
      </section>

      {/* Organizations */}
      <section className="section">
        <div className="container">
          <h2>Organizations &amp; Involvement</h2>

          <ul className="info-list">
            <li>
              Delta Sigma Theta Sorority, Inc. –
              Epsilon Kappa Chapter
            </li>
            <li>Omicron Delta Kappa</li>
            <li>First Scholars Program</li>
          </ul>

          <p>
            These experiences have helped me build
            meaningful connections and strengthen
            my commitment to personal growth,
            leadership, and service.
          </p>
        </div>
      </section>

      {/* Leadership Skills */}
      <section className="section highlights">
        <div className="container">
          <h2>Skills Developed Through Leadership</h2>

          <ul className="info-list">
            <li>Communication and Public Speaking</li>
            <li>Teamwork and Collaboration</li>
            <li>Organization and Time Management</li>
            <li>Conflict Resolution</li>
            <li>Community Engagement</li>
            <li>Leadership and Accountability</li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container">
          <h2>Let's Connect!</h2>

          <p>
            I value opportunities to learn,
            collaborate, serve, and build
            meaningful professional relationships.
          </p>

          <Link to="/contact" className="btn">
            Contact Me
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Leadership;
