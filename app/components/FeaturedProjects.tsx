import ProjectCard from "~/components/ProjectCard";
import type { Project } from "~/types";

type FeaturedProjectsProps = {
  projects: Project[];
};

const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ projects }) => {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        Featured Projects
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
