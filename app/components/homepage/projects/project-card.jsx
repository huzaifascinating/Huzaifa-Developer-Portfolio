// @flow strict
import * as React from 'react';
import { FaTools, FaUserTie } from 'react-icons/fa';

function ProjectCard({ project }) {
  return (
    <div className="w-full rounded-2xl border border-pink-500/30 bg-gradient-to-br from-[#1a103d] via-[#0d0a2b] to-[#0a081a] p-6 hover:shadow-[0_0_25px_rgba(236,72,153,0.3)] transition-all duration-300">
      {/* Project Name */}
      <h2 className="text-2xl font-semibold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent text-center mb-1">
        {project.name}
      </h2>

      {/* Divider line */}
      <div className="text-center">
        <p className="text-pink-300 text-sm lg:text-base font-medium">
          {project.role}
        </p>
      </div>
      <div className="w-16 h-[2px] mx-auto bg-gradient-to-r from-pink-400 to-purple-600 rounded-full my-4"></div>

      {/* Description */}
      <p className="text-gray-300 text-sm lg:text-base mb-6 text-center leading-relaxed">
        {project.description}
      </p>

      {/* Tools */}
      <div className="mb-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <h3 className="text-gray-400 text-sm uppercase text-center tracking-wide mb-2">
            Tools Used
          </h3>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {project.tools.map((tool, i) => (
            <span
              key={i}
              className="bg-gradient-to-r from-pink-600/30 to-purple-600/30 text-pink-200 px-3 py-1 rounded-full text-xs font-medium border border-pink-500/20 hover:from-pink-600/40 hover:to-purple-600/40 transition"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>      
    </div>
  );
}

export default ProjectCard;
