import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This would connect to your MongoDB backend via API
    console.log('Form submitted:', formData);
    
    toast.success('Message sent successfully! I\'ll get back to you soon.');
    
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'abdifatahmawlidhussein01@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+252 63 479 1732'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Borama, Somaliland'
    }
  ];

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#16232A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#FF5B04] mx-auto mb-4"></div>
          <p className="text-white max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-white mb-6">Let's Connect</h3>
            <p className="text-white mb-8">
              I'm always interested in hearing about new projects and opportunities. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FF5B04] rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white">{info.label}</p>
                    <p className="text-white">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-[#E4EEF0] p-6 sm:p-8 rounded-xl shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-[#16232A]">Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-1 bg-white border-[#075056]/30 text-[#16232A] placeholder:text-gray-500"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-[#16232A]">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="mt-1 bg-white border-[#075056]/30 text-[#16232A] placeholder:text-gray-500"
                />
              </div>
              
              <div>
                <Label htmlFor="subject" className="text-[#16232A]">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="mt-1 bg-white border-[#075056]/30 text-[#16232A] placeholder:text-gray-500"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-[#16232A]">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  rows={5}
                  className="mt-1 bg-white border-[#075056]/30 text-[#16232A] placeholder:text-gray-500"
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-[#FF5B04] text-white hover:bg-[#e54f00]"
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
