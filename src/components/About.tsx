import { useEffect, useRef, useState } from 'react';

function About() {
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
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20"
    >
      <div
        className={`max-w-4xl w-full bg-gray-200/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About Me</h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-4">
          I'm an engineering graduate from <span className="text-white font-semibold">CMR University</span> specializing in Computer Science and Engineering.
        </p>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          I enjoy building simple, efficient applications and learning new technologies. My focus is on creating solutions that make a real-world impact.
        </p>
      </div>
    </section>
  );
}

export default About;
