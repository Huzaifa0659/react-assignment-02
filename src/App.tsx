import Header from "./components/Header";
import Footer from "./components/Footer";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./data/projects";
import "./App.css";

const App: React.FC = () => {
  return (
    <>
      <Header />
      <main className="projects-container">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </main>
      <Footer />
    </>
  );
};

export default App;