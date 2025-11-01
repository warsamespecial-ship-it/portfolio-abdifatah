import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';
import profileImage from 'figma:asset/5ea4b755e5c00cdb3463d5fb919f9ee7d702fdca.png';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-[#16232A] to-[#075056]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-2 bg-[#FF5B04] text-white rounded-full mb-6">
              <span className="text-sm">Available for hire</span>
            </div>
            
            <h1 className="text-white mb-4">
              Hi, I'm <span className="text-[#FF5B04]">Abdifatah Mawlid Hussein</span>
            </h1>
            
            <h2 className="text-white mb-6">
              Software Engineer
            </h2>
            
            <p className="text-white mb-8 max-w-lg">
              Software Engineering student at Amoud University with professional experience at Dahabshiil Group. 
              Passionate about building efficient financial systems and creating innovative software solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                onClick={() => scrollToSection('projects')}
                className="bg-[#FF5B04] text-white hover:bg-[#e54f00]"
              >
                View My Work <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                onClick={() => scrollToSection('contact')}
                className="border-white text-white hover:bg-white/10"
              >
                Get In Touch
              </Button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Github className="h-5 w-5 text-white" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              <a 
                href="mailto:abdifatahmawlidhussein01@gmail.com"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Mail className="h-5 w-5 text-white" />
              </a>
            </div>
          </div>
          
          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-[#FF5B04] rounded-2xl transform rotate-6"></div>
              <img 
                src={profileImage}
                alt="Abdifatah Mawlid Hussein"
                className="relative rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
