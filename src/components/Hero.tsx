import { useEffect, useState } from 'react';
import { Linkedin, Mail } from 'lucide-react';
import lookingImage from "../assets/eww.png";

function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div
          className={`space-y-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Hi, I'm Kamran <span className="inline-block animate-wave">👋</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">
            A Computer Science Engineer passionate about software development and problem-solving.
          </p>

          <div className="flex gap-6 pt-4">
            <a
              href="https://www.linkedin.com/in/kamran-mukaram-513540321/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 hover:scale-105 text-white backdrop-blur-sm"
            >
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:kamran.mukaram@cmr.edu.in"
              className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 hover:scale-105 text-white backdrop-blur-sm"
            >
              <Mail className="w-5 h-5" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div
          className={`flex justify-center transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl">
            
            <img src={lookingImage} alt="Kamran Mukaram" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
