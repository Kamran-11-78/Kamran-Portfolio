import { useEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20"
    >
      <div className="max-w-2xl w-full">
        <h2
          className={`text-3xl md:text-4xl font-bold text-white mb-4 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Let's Connect!
        </h2>

        <p
          className={`text-gray-300 text-center mb-8 transition-all duration-1000 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Feel free to reach out anytime.
        </p>

        <div
          className={`bg-gray-200/10 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-2xl transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* EMAIL */}
          <div className="flex items-center gap-3 mb-6 text-white">
            <Mail className="w-6 h-6" />
            <a
              href="mailto:kamran.mukaram@cmr.edu.in"
              className="text-lg hover:text-gray-300 transition-colors"
            >
              kamran.mukaram@cmr.edu.in
            </a>
          </div>

          {/* LINKEDIN */}
          <div className="flex items-center gap-3 text-white">
            <img
              src="/linkedin.svg"
              alt="LinkedIn"
              className="w-6 h-6"
            />
            <a
              href="https://www.linkedin.com/in/kamran"
              target="_blank"
              className="text-lg hover:text-gray-300 transition-colors"
            >
              linkedin.com/in/kamran
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;