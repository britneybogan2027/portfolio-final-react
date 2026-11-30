
import { Link } from "react-router-dom";

function About() {
  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>About Me</h1>
          <p>
            Get to know more about my background,
            academic journey, leadership experiences,
            and professional aspirations.
          </p>
        </div>
      </section>

      {/* Personal Introduction */}
      <section className="section">
        <div className="container">
          <h2>Who I Am</h2>

          <p>
            Hello! My name is Britney Bogan, and I am
            a senior majoring in Computer Science at
            the University of Memphis. I am a
            first-generation college student with
            a passion for technology, leadership,
            and continuous personal development.
          </p>

          <p>
            Throughout my college journey, I have
            worked to balance academic excellence,
            professional growth, and meaningful
            involvement within my university community.
          </p>

          <p>
            My experiences have strengthened my
            communication, collaboration,
            problem-solving, and leadership skills.
          </p>
        </div>
      </section>

      {/* Education */}
      <section className="section highlights">
        <div className="container">
          <h2>Education</h2>
          <h3>University of Memphis</h3>

          <p>
            <strong>Degree:</strong> Bachelor of Science
            in Computer Science
          </p>

          <p>
            <strong>Expected Graduation:</strong> May 2027
          </p>

          <p>
            My coursework has provided foundational
            knowledge in programming, software
            development, algorithms, computer systems,
            and operating systems.
          </p>

          <p>
            I am interested in applying my Computer
            Science background toward opportunities
            in Information Technology and Cybersecurity.
          </p>
        </div>
      </section>

      {/* Technical Interests */}
      <section className="section">
        <div className="container">
          <h2>Technical &amp; Career Interests</h2>

          <p>
            My primary career interests are in
            Information Technology (IT) and Cybersecurity.
            I am interested in understanding how computer
            systems, networks, and applications operate
            and how organizations protect their digital
            environments.
          </p>

          <h3>Areas I Want to Explore</h3>

          <ul className="info-list">
            <li>Information Technology and IT Support</li>
            <li>Cybersecurity and Information Security</li>
            <li>Network Security and IT Infrastructure</li>
            <li>Software Development</li>
            <li>System Administration and Troubleshooting</li>
          </ul>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="section highlights">
        <div className="container">
          <h2>Professional Experience</h2>
          <h3>Raymond James</h3>

          <p>
            Through my professional experience with
            Raymond James, I have developed workplace
            communication, time management,
            collaboration, and professional skills.
          </p>

          <p>
            This experience has strengthened my
            understanding of professionalism,
            accountability, and continuous learning
            in the workplace.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container">
          <h2>Campus Leadership &amp; Involvement</h2>

          <p>
            Leadership and service have played an
            important role in my college experience.
            My campus involvement has helped me develop
            teamwork, organization, communication,
            and interpersonal skills.
          </p>

          <h3>Leadership &amp; Organizations</h3>

          <ul className="info-list">
            <li>
              <strong>National Pan-Hellenic Council:</strong>
              {" "}Secretary
            </li>

            <li>
              <strong>Delta Sigma Theta Sorority, Inc.:</strong>
              {" "}Epsilon Kappa Chapter Member
            </li>

            <li>
              <strong>Student Government Association:</strong>
              {" "}Student Court Associate Justice
            </li>

            <li>
              <strong>University of Memphis Housing:</strong>
              {" "}Resident Advisor
            </li>

            <li>
              <strong>Omicron Delta Kappa:</strong>
              {" "}Member
            </li>

            <li>
              <strong>First Scholars:</strong>
              {" "}Program Participant
            </li>
          </ul>
        </div>
      </section>

      {/* Academic Achievements */}
      <section className="section highlights">
        <div className="container">
          <h2>Academic Achievements</h2>

          <ul className="info-list">
            <li>University of Memphis Dean's List</li>
            <li>Outstanding Sophomore Recognition</li>
            <li>First-Generation College Student</li>
            <li>Omicron Delta Kappa Membership</li>
          </ul>
        </div>
      </section>

      {/* Future Goals */}
      <section className="section">
        <div className="container">
          <h2>My Future Goals</h2>

          <p>
            After completing my degree, I hope to
            pursue a rewarding career in Information
            Technology or Cybersecurity.
          </p>

          <p>
            My goal is to strengthen my knowledge
            of computer systems and security,
            gain hands-on technical experience,
            and contribute to organizations that
            value innovation and collaboration.
          </p>

          
            <Link to="/projects" className="btn">
                Explore My Projects
            </Link>

        </div>
      </section>

    </main>
  );
}

export default About;
