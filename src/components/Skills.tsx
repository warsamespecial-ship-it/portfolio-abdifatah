import { Badge } from './ui/badge';

export function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Java', 'PHP', 'JavaScript', 'Node.js', 'Python']
    },
    {
      category: 'Web & Mobile Development',
      skills: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'React Native', 'Swift (iOS)']
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'Oracle', 'SQL Server', 'MongoDB']
    },
    {
      category: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'NetBeans', 'VMware']
    }
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 bg-[#16232A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">Skills & Technologies</h2>
          <div className="w-20 h-1 bg-[#FF5B04] mx-auto mb-4"></div>
          <p className="text-white max-w-2xl mx-auto">
            Here are some of the technologies and tools I work with to bring ideas to life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-[#E4EEF0] p-6 sm:p-8 rounded-xl shadow-md hover:shadow-lg hover:bg-white transition-all"
            >
              <h3 className="text-[#16232A] mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="px-3 py-1 bg-[#075056] text-white hover:bg-[#FF5B04]"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
