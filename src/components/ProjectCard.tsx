import type { Project } from "../data/projects";

type Props = {
  project: Project;
};

const ProjectCard: React.FC<Props> = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.imageUrl} alt={project.title} />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="links">
        <a href={project.demoUrl} target="_blank" rel="noreferrer">
          Live Demo
        </a>
        <a href={project.repoUrl} target="_blank" rel="noreferrer">
          GitHub Repo
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;