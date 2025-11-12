import { useEffect, useRef, useState } from 'react';
import { Code, Globe, Brain, Wrench } from 'lucide-react';

interface SkillCategory {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skillCategories: SkillCategory[] = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Programming Languages',
      skills: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'SQL'],
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Web Development',
      skills: ['Spring Boot', 'React.js', 'REST API', 'HTML', 'CSS', 'Tailwind'],
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Data & Logic',
      skills: ['Data Structures & Algorithms', 'Machine Learning Basics'],
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Tools & Platforms',
      skills: ['GitHub', 'AWS', 'Replit', 'Postman'],
    },
  ];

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
      id="skills"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20"
    >
      <div className="max-w-7xl w-full">
        <h2
          className={`text-3xl md:text-4xl font-bold text-white mb-12 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`bg-gray-200/10 backdrop-blur-sm rounded-xl p-6 shadow-xl transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-white mb-4 flex justify-center">{category.icon}</div>
              <h3 className="text-lg font-bold text-white mb-4 text-center">{category.title}</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
