import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Personalised Book Library",
    description:
      "A dynamic book library application that allows users to organize, track, and manage their personal book collections with custom categories and reading status.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "LocalStorage"],
    githubLink: "https://github.com/yashfakhan-rgb/bookstoreclone",
    liveLink: null,
  },
  {
    title: "Online E-commerce Clothing Store",
    description:
      "A full-featured e-commerce platform for fashion retail with shopping cart, product filtering, and secure checkout functionality.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Stripe API"],
    githubLink: "https://github.com/yashfakhan-rgb/ecommerce-store",
    liveLink: null,
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing projects and skills with smooth animations and dark mode support.",
    technologies: ["React", "Vite", "Tailwind CSS", "Lucide Icons"],
    githubLink: "https://github.com/yashfakhan-rgb/portfolio-website",
    liveLink: "https://portfolio-website-qy7c.vercel.app/",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="gradient-border p-6 card-hover bg-card rounded-lg"
            >
              {/* Project Header */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-border">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-primary transition-colors duration-300"
                >
                  <Github className="h-4 w-4" />
                  <span>Code</span>
                </a>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-primary transition-colors duration-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
