
import './App.css';

function App() {

    const skills = [
        'C', 'C++', 'Python', 'JavaScript',
        'React', 'HTML', 'CSS', 'Arduino',
        'Raspberry Pi', 'Git & GitHub'
    ];

    const projects = [
        {
            title: 'Smart Attendance System',
            description: 'An IoT-based attendance system using facial recognition and Raspberry Pi.',
            tech: 'Python | OpenCV | Raspberry Pi'
        },
        {
            title: 'Calculator',
            description: 'A calculator application supporting basic arithmetic operations.',
            tech: 'HTML | CSS | JavaScript'
        },
        {
            title: 'Personal Portfolio',
            description: 'A personal website showcasing my skills and projects.',
            tech: 'React | CSS | JavaScript'
        }
    ];

    return (
        <div className="app">

            <nav className="navbar">
                <h2 className="logo">Sam.dev</h2>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            <section id="home" className="hero">

                <p className="intro">HELLO, I'M</p>

                <h1>Sam Christiyaan</h1>

                <h2>Computer Science Engineering Student</h2>

                <p className="hero-description">
                    I am an aspiring developer interested in building
                    creative solutions through software and technology.
                </p>

                <a href="#projects" className="primary-btn">
                    Explore My Work
                </a>

            </section>

            <section id="about" className="section">

                <h2>About Me</h2>

                <p>
                    I am a Computer Science Engineering student
                    specializing in Internet of Things. I enjoy
                    learning programming, exploring new technologies
                    and developing practical projects. I am currently
                    expanding my knowledge in web development
                    and software engineering.
                </p>

            </section>

            <section id="skills" className="section">

                <h2>My Skills</h2>

                <div className="skills-container">

                    {skills.map((skill, index) => (
                        <span className="skill-card" key={index}>
                            {skill}
                        </span>
                    ))}

                </div>

            </section>

            <section id="projects" className="section">

                <h2>My Projects</h2>

                <div className="projects-container">

                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <span>{project.tech}</span>

                        </div>
                    ))}

                </div>

            </section>

            <section id="contact" className="section contact">

                <h2>Get In Touch</h2>

                <p>
                    Interested in collaborating or discussing technology?
                    Feel free to contact me.
                </p>

                <a
                    href="mailto:your-email@example.com"
                    className="primary-btn"
                >
                    Contact Me
                </a>

                <div className="social-links">

                    <a href="https://github.com/" target="_blank">
                        GitHub
                    </a>

                    <a href="https://linkedin.com/" target="_blank">
                        LinkedIn
                    </a>

                </div>

            </section>

            <footer>
                <p>© 2026 Sam Christiyaan. Built with React.</p>
            </footer>

        </div>
    );
}

export default App;
