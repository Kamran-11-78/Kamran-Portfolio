import { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

function Experience() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20"
    >
      <div className="max-w-4xl w-full">
        <h2
          className={`text-3xl md:text-4xl font-bold text-white mb-12 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Experience
        </h2>

        <div
          className={`bg-gray-200/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-2xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-4 rounded-lg">
              <Briefcase className="w-8 h-8 text-white" />
            </div>

            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Project Intern</h3>
              <p className="text-xl text-gray-300 mb-3">X-Ciencia Technologies</p>

              <div className="flex items-center gap-2 text-gray-400 mb-4">
                <Calendar className="w-4 h-4" />
                <span>February 2023 – February 2023</span>
              </div>

              <p className="text-gray-300 leading-relaxed">
                Gained hands-on experience in software development projects, contributing to real-world applications and learning industry best practices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
