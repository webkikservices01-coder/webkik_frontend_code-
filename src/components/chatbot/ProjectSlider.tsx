"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/constants/projectsData';
import { getProjectSlug } from '@/constants/websiteKnowledge';

const TYPE_LABELS: Record<string, string> = {
  web: 'Website', ecommerce: 'E-Commerce', uiux: 'UI/UX', marketing: 'Marketing', mobile: 'Mobile App',
};

const ProjectCard = ({ slug }: { slug: string }) => {
  const project = projects.find(p => getProjectSlug(p.type, p.title) === slug);
  if (!project) return null;
  const imgSrc  = project.image.startsWith('/vid/') ? (project.thumbnail ?? '/logo.png') : project.image;
  const hasLink = project.link && project.link !== '#';
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      className="flex-none w-[200px] bg-[#141414] rounded-xl overflow-hidden border border-[#272727] snap-start hover:border-[#3a3a3a] transition-colors">
      <div className="h-[108px] overflow-hidden bg-[#0d0d0d]">
        <img loading="lazy" decoding="async" src={imgSrc} alt={project.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-2.5 space-y-1.5">
        <p className="text-white text-[11px] font-medium leading-snug truncate">{project.title}</p>
        {project.location && <p className="text-gray-500 text-[10px] truncate">{project.location}</p>}
        <span className="inline-block text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/[0.06]">
          {TYPE_LABELS[project.type] ?? project.type}
        </span>
        {hasLink && (
          <a href={project.link} target="_blank" rel="noopener noreferrer"
            className="block w-full text-center text-[11px] bg-white text-black py-1.5 rounded-lg font-medium hover:bg-gray-100 transition-colors mt-1">
            View →
          </a>
        )}
      </div>
    </motion.div>
  );
};

const ProjectSlider = ({ slugs }: { slugs: string[] }) => (
  <div className="flex gap-2.5 overflow-x-auto pb-1.5 snap-x snap-mandatory project-slider-scroll">
    {slugs.map(s => <ProjectCard key={s} slug={s} />)}
  </div>
);

export default ProjectSlider;
