import { X } from 'lucide-react';
import { Button } from './ui/button';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="absolute top-0 right-0 h-full w-64 bg-[#16232A] shadow-xl">
        <div className="flex justify-end p-4">
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-[#075056]">
            <X className="h-6 w-6" />
          </Button>
        </div>
        
        <nav className="flex flex-col space-y-6 px-8 py-4">
          <button 
            onClick={() => scrollToSection('home')} 
            className="text-white text-left hover:text-[#FF5B04]"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('about')} 
            className="text-white text-left hover:text-[#FF5B04]"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('skills')} 
            className="text-white text-left hover:text-[#FF5B04]"
          >
            Skills
          </button>
          <button 
            onClick={() => scrollToSection('projects')} 
            className="text-white text-left hover:text-[#FF5B04]"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('contact')} 
            className="text-white text-left hover:text-[#FF5B04]"
          >
            Contact
          </button>
        </nav>
      </div>
    </div>
  );
}
