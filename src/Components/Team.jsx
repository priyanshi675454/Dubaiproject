import React from 'react';
import { Linkedin, Twitter, Mail, Github } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Priyanshi Jayeshbhai Gajjar',
      role: 'Lead Developer & Founder',
      description: ' mobile app developer specializing in health technology solutions. Passionate about creating accessible healthcare tools that make a real difference in people\'s lives.',
      email: 'priyanshigajjar46@gmail.com',
      phone: '+91 8200272432',
      initials: 'PG',
      specializations: ['Blockchain technology Development', 'AI Integration', 'Mobile App Development'],
      socials: {
        linkedin: 'https://www.linkedin.com/in/priyanshi-gajjar',
        twitter: 'https://twitter.com/Gajjarg78579',
        email: 'priyanshigajjar46@gmail.com',
        
      }
    },
    {
      name: 'Saniya BhaveshKumar Patel ',
      role: 'designing  lead ',
      description: 'Creative designer with a passion for user-centric health app interfaces. Skilled in UX/UI design, ensuring seamless and engaging user experiences.',
      email: 'gopibpatel18@gmail.com',
      phone: '+91 9316403375',
      initials: 'SP',
      specializations: ['designing lead', 'ideas create', 'Clinical Research'],
      socials: {
        linkedin: 'https://www.linkedin.com/in/saniya-patel-00b264287?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
        email: 'gopibpatel18@gmail.com',
      }
    },
    
    {
      name: 'Khushi Maheshkumar Patel',
      role: 'presentation lead  & Data collection  lead ',
      description: 'presentation prepared and data collection  lead . Enthusiastic about leveraging technology to enhance healthcare delivery and patient outcomes.',
      email: 'khushipatel0701@gmail.com',
      phone: '+91 9870070932',
      initials: 'KP',
      specializations: ['presentation lead', 'Data collection ', 'designing '],
      socials: {
        linkedin: 'https://www.linkedin.com/in/khushi-patel-16b8ab318/',
        email: 'khushipatel0701@gmail.com',
        
      }
    }
  ];

  return (
    <section id="team" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Meet Our Expert Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dedicated professionals committed to revolutionizing healthcare through technology
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-8 rounded-full"></div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-500 p-8 group border border-gray-100"
              style={{
                animationDelay: `${index * 150}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              {/* Top gradient bar */}
              <div className="w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-8"></div>

              {/* Profile Image/Initials */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-2xl font-bold text-white">{member.initials}</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-lg text-blue-600 font-semibold mb-4">{member.role}</p>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed text-center">
                {member.description}
              </p>

              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row gap-2 mb-6 justify-center">
                <div className="bg-gray-50 px-4 py-2 rounded-lg text-sm text-gray-600 border border-gray-200 hover:border-blue-500 transition-colors duration-300">
                  📧 {member.email}
                </div>
                <div className="bg-gray-50 px-4 py-2 rounded-lg text-sm text-gray-600 border border-gray-200 hover:border-blue-500 transition-colors duration-300">
                  📱 {member.phone}
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-3 mb-6">
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-md"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {member.socials.twitter && (
                  <a
                    href={member.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-sky-500 to-sky-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-md"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                {member.socials.email && (
                  <a
                    href={`mailto:${member.socials.email}`}
                    className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-md"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                )}
                {member.socials.github && (
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-md"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
              </div>

              {/* Specializations */}
              <div className="flex flex-wrap gap-2 justify-center">
                {member.specializations.map((spec, specIndex) => (
                  <span
                    key={specIndex}
                    className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm rounded-full"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;