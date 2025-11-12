import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  liveLink?: string;
  githubLink?: string;
  emoji: string;
}

const projects: Project[] = [
  {
    title: 'Movie Recommendation Application',
    description: 'Responsive web app built using Vite and React.js, integrating the TMDB API to fetch real-time movie data. Includes search and dynamic listings for an intuitive UI.',
    tech: ['React.js', 'Vite', 'TMDB API', 'Responsive Design'],
    liveLink: '#',
    emoji: '🎬',
  },
  {
    title: 'E-Commerce Store (Backend)',
    description: 'Backend system for an e-commerce platform using Spring Boot and H2 Database. Implemented core functionalities like product management, authentication, cart, and order processing with RESTful APIs.',
    tech: ['Spring Boot', 'H2 Database', 'REST API', 'Java'],
    emoji: '🛒',
  },
  {
    title: 'AI-Powered Email Generator',
    description: 'Web app using Vite and React.js, integrating an LLM API via Axios to generate professional or casual emails. Responsive design with fast, smooth API responses.',
    tech: ['React.js', 'Vite', 'LLM API', 'Axios'],
    emoji: '🤖',
  },
  {
    title: 'Air Pollution Forecasting',
    description: 'Built with SVM and Naïve Bayes to predict Delhi\'s air quality. Demonstrated high accuracy through model evaluation.',
    tech: ['Python', 'Machine Learning', 'SVM', 'Naïve Bayes'],
    emoji: '🌫',
  },
  {
    title: 'Lumbar Spine Degeneration Classification',
    description: 'Used EfficientDet-Lite0 to classify MRI images as Normal, Mild, or Severe, assisting in medical image analysis.',
    tech: ['Python', 'Deep Learning', 'EfficientDet', 'Medical Imaging'],
    emoji: '🧠',
  },
];

function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20"
    >
      <div className="max-w-7xl w-full">
        <h2
          className={`text-3xl md:text-4xl font-bold text-white mb-12 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`bg-gray-200/10 backdrop-blur-sm rounded-xl p-6 shadow-xl transition-all duration-700 hover:scale-105 hover:shadow-2xl ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{project.emoji}</div>
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm">Live Demo</span>
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm">GitHub</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
