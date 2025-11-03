
import React from "react";
import ProjectCard from "./ProjectCard";
import projectsData from "../data/projectsData";

export default function ProjectsList() {

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-center text-gray-800">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
