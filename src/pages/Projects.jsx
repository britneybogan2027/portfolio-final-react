
import { Link } from "react-router-dom";

const projects = [
  {
    name: "C Final Boss Game",
    area: "C Programming",
    technologies: "C",
    description:
      "Developed a text-based game featuring map navigation, player movement, and file-based save functionality."
  },
  {
    name: "Simple Command Shell",
    area: "Systems Programming",
    technologies: "C, Linux/Unix",
    description:
      "Created a command-line shell to practice process execution, system calls, and command handling."
  },
  {
    name: "Multithreading Project",
    area: "C Programming",
    technologies: "C, Threads",
    description:
      "Completed a programming project exploring threads, concurrency, and operating system concepts."
  },
  {
    name: "Stock Market Dashboard",
    area: "Operating Systems",
    technologies: "JavaScript, JSON, HTML, CSS",
    description:
      "Built a dashboard that displays stock information and uses JSON data as a fallback."
  },
  {
    name: "CPU Scheduling Simulator",
    area: "Operating Systems",
    technologies: "Scheduling Algorithms",
    description:
      "Compared First-Come, First-Served scheduling with Preemptive Shortest Job First using simulation results."
  },
  {
    name: "Personal Portfolio Website",
    area: "Web Design and Development",
    technologies: "HTML, CSS, JavaScript, React",
    description:
      "Designed a responsive personal website with navigation, an accessible project table, form validation, and a dark mode feature."
  }
];

function Projects() {
  return (
    <main id="main-content">

      {/* Page Introduction */}
      <section className="page-header">
        <div className="container">
          <h1>My Projects</h1>

          <p>
            Explore my programming projects, technical
            experiences, and web development work as
            a Computer Science student.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container">
          <h2>Technical Project Portfolio</h2>

          <p>
            Throughout my Computer Science coursework
            at the University of Memphis, I have worked
            on projects involving C programming,
            operating systems, algorithms, and web development.
          </p>

          <p>
            These experiences have helped me strengthen
            my programming, debugging, and problem-solving
            skills while exploring different areas of technology.
          </p>
        </div>
      </section>

      {/* Projects Table */}
      <section className="section highlights">
        <div className="container">
          <h2>Featured Projects</h2>

          <div className="table-wrapper">
            <table className="projects-table">

              <caption>
                Computer Science and Web Development Projects
              </caption>

              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Course / Area</th>
                  <th scope="col">Technologies</th>
                  <th scope="col">Description</th>
                </tr>
              </thead>

              <tbody>
                {projects.map((project) => (
                  <tr key={project.name}>
                    <th scope="row">{project.name}</th>
                    <td>{project.area}</td>
                    <td>{project.technologies}</td>
                    <td>{project.description}</td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="section">
        <div className="container">
          <h2>Technical Skills &amp; Experience</h2>

          <p>
            My academic projects have helped me develop
            experience with programming languages,
            development tools, and computer systems.
          </p>

          <h3>Programming &amp; Web Technologies</h3>

          <ul className="info-list">
            <li>C Programming</li>
            <li>C++</li>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Git and GitHub</li>
            <li>Visual Studio Code</li>
          </ul>

          <h3>Technical Concepts</h3>

          <ul className="info-list">
            <li>Algorithms and Data Structures</li>
            <li>Operating Systems</li>
            <li>File Input and Output</li>
            <li>Process Management and Multithreading</li>
            <li>CPU Scheduling Algorithms</li>
            <li>Responsive Web Design</li>
            <li>Debugging and Problem-Solving</li>
          </ul>
        </div>
      </section>

      {/* Cybersecurity Interests */}
      <section className="section highlights">
        <div className="container">
          <h2>Exploring IT &amp; Cybersecurity</h2>

          <p>
            In addition to software development,
            I am interested in pursuing opportunities
            in Information Technology and Cybersecurity.
          </p>

          <p>
            I look forward to expanding my knowledge
            of network security, system administration,
            IT infrastructure, and cybersecurity practices.
          </p>

          <p>
            As I continue building my technical skills,
            I hope to complete additional projects
            focused on information security and
            protecting computer systems.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <h2>Let's Connect!</h2>

          <p>
            I am always interested in opportunities
            to learn, collaborate, and connect
            with others in the technology industry.
          </p>

          
          <Link to="/contact" className="btn">
            Contact Me
          </Link>

        </div>
      </section>

    </main>
  );
}

export default Projects;
