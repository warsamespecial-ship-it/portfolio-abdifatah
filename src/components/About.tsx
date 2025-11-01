import { Code2, Palette, Rocket } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code is my priority.'
    },
    {
      icon: Palette,
      title: 'Design Focus',
      description: 'Creating beautiful interfaces with attention to detail and user experience.'
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Building fast, optimized applications that deliver great user experiences.'
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-24 bg-[#075056]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-[#FF5B04] mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1676792519027-7c42006d7b4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjE4NTc3ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Web development"
              className="rounded-2xl shadow-xl w-full h-[350px] sm:h-[450px] object-cover"
            />
          </div>
          
          <div>
            <h3 className="text-white mb-6">Passionate Developer & Problem Solver</h3>
            <p className="text-white mb-4">
              I'm currently pursuing a Bachelor of Science in Software Engineering at Amoud University 
              (2023-2026). With hands-on experience as a Software Engineer at Dahabshiil Group (2022-2024), 
              I've worked on critical debit and credit money operations systems, developing and maintaining 
              software applications that support secure financial transactions.
            </p>
            <p className="text-white mb-4">
              During my internship at Amal Bank, I gained valuable experience in software development 
              and system support tasks. I'm passionate about improving system reliability and performance 
              through debugging and code optimization.
            </p>
            <p className="text-white">
              I'm always excited to collaborate with IT teams to build secure, efficient digital payment 
              services and innovative software solutions.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl bg-[#E4EEF0] hover:bg-white transition-colors"
            >
              <div className="w-12 h-12 bg-[#FF5B04] rounded-lg flex items-center justify-center mb-4">
                <highlight.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-[#16232A] mb-2">{highlight.title}</h4>
              <p className="text-[#16232A]">{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
