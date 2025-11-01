import { Github, Linkedin, Mail, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#075056] text-white py-12 border-t border-[#FF5B04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="mb-4 text-white">Abdifatah Mawlid Hussein</h4>
            <p className="text-white">
              Software Engineer passionate about building secure and efficient financial systems and innovative software solutions.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-white hover:text-[#FF5B04] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-white hover:text-[#FF5B04] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#projects" className="text-white hover:text-[#FF5B04] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-white hover:text-[#FF5B04] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          
          {/* Social */}
          <div>
            <h4 className="mb-4 text-white">Connect</h4>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:abdifatahmawlidhussein01@gmail.com"
                className="p-3 rounded-full bg-white/10 hover:bg-[#FF5B04] transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-white">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="h-4 w-4 text-[#FF5B04]" fill="currentColor" /> by Abdifatah Mawlid Hussein
          </p>
          <p className="mt-2">© 2025 All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
