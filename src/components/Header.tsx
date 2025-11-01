import { Menu } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#16232A]/95 backdrop-blur-md border-b border-[#075056]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <span className="text-white">Abdifatah Tech</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-[#FF5B04] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-[#FF5B04] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('skills')} className="text-white hover:text-[#FF5B04] transition-colors">
              Skills
            </button>
            <button onClick={() => scrollToSection('projects')} className="text-white hover:text-[#FF5B04] transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-[#FF5B04] transition-colors">
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
