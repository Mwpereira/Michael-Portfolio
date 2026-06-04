'use client';

import { motion, AnimatePresence } from 'framer-motion';
import * as SimpleIcons from 'react-icons/si';
import { Brain, Code, Sparkles, Zap, Bot, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import technologiesData from '@/content/technologies.json';

export function Technologies() {
  const { categories } = technologiesData;
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const ITEMS_PER_PAGE = 6; // 2 columns × 3 rows

  const toggleExpand = (categoryName: string) => {
    setExpandedCards(prev => {
      const next = new Set(prev);
      next.has(categoryName) ? next.delete(categoryName) : next.add(categoryName);
      return next;
    });
  };

  const handleImageError = (techName: string) => {
    setImageErrors(prev => new Set(prev).add(techName));
  };

  const getIcon = (iconName: string, techName: string) => {
    const IconComponent = SimpleIcons[iconName as keyof typeof SimpleIcons];

    if (IconComponent) {
      return IconComponent;
    }

    switch (techName.toLowerCase()) {
      case 'langflow':
        return Bot;
      case 'anthropic':
      case 'claude':
        return Brain;
      case 'lm studio':
        return Code;
      case 'msty':
        return Sparkles;
      case 'playwright':
        return Zap;
      default:
        return SimpleIcons.SiReact;
    }
  };

  const getCategoryLabel = (categoryName: string) => {
    const labels: Record<string, string> = {
      aiTools: 'AI Tools',
      web: 'Web',
      programming: 'Programming',
      databases: 'Databases',
      tools: 'Tools',
      testing: 'Testing',
    };
    return labels[categoryName] ?? categoryName;
  };

  return (
    <section id="technologies" className="py-20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-neutral-900 dark:text-white mb-4">
            Technologies & Tools
          </h2>
          <p className="text-xl text-neutral-500 dark:text-neutral-400 max-w-3xl mx-auto">
            My preferred technologies and tools for building modern, scalable
            applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {Object.entries(categories).map(
            ([categoryName, techs], categoryIndex) => {
              const isExpanded = expandedCards.has(categoryName);
              const hasMore = techs.length > ITEMS_PER_PAGE;
              const visibleTechs = hasMore && !isExpanded
                ? techs.slice(0, ITEMS_PER_PAGE)
                : techs;
              const hiddenCount = techs.length - ITEMS_PER_PAGE;

              return (
              <motion.div
                key={categoryName}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 card-hover"
              >
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-5 capitalize">
                  {getCategoryLabel(categoryName)}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {visibleTechs.map((tech, techIndex) => {
                    const IconComponent = getIcon(tech.icon, tech.name);
                    const iconColor = tech.color;
                    const hasLogo =
                      (tech as any).logo && !imageErrors.has(tech.name);

                    return (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: categoryIndex * 0.1 + techIndex * 0.05,
                        }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2 p-2 rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.03] dark:border-white/[0.04] hover:border-primary-500/20 dark:hover:border-primary-500/20 transition-all duration-200 group"
                      >
                        <div className="p-1.5 rounded-lg bg-white dark:bg-white/[0.05] shadow-sm group-hover:shadow-md transition-shadow duration-200 shrink-0">
                          {hasLogo ? (
                            <Image
                              src={`/${(tech as any).logo}`}
                              alt={`${tech.name} logo`}
                              width={16}
                              height={16}
                              className="w-4 h-4 object-contain"
                              unoptimized
                              onError={() => handleImageError(tech.name)}
                            />
                          ) : (
                            <IconComponent
                              className="w-4 h-4 transition-colors duration-200"
                              style={{ color: iconColor }}
                            />
                          )}
                        </div>
                        <span className="font-medium text-neutral-800 dark:text-neutral-200 text-xs leading-tight truncate">
                          {tech.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {hasMore && (
                  <button
                    onClick={() => toggleExpand(categoryName)}
                    className="mt-3 w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={isExpanded ? 'less' : 'more'}
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15 }}
                      >
                        {isExpanded ? 'Show less' : `+${hiddenCount} more`}
                      </motion.span>
                    </AnimatePresence>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.div>
                  </button>
                )}
              </motion.div>
            )}
          )}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-semibold text-neutral-900 dark:text-white mb-8">
            Additional Skills & Methodologies
          </h3>
          <div className="flex flex-wrap justify-center gap-2.5">
            {[
              'Microservices',
              'Serverless',
              'CI/CD',
              'Infrastructure as Code',
              'Cloud Architecture',
              'API Design',
              'Database Design',
              'Test-Driven Development',
              'E2E Testing',
              'Agile/Scrum',
              'DevOps',
              'Containerization',
              'AI Agent Workflows',
              'Prompt Engineering',
              'Performance Optimization',
              'Security Best Practices',
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="tech-badge"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
