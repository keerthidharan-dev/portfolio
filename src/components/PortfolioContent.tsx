import { useState } from "react";
import { Code2, Trophy, Award, ChevronRight, Github, Mail, Linkedin } from "lucide-react";
// LeetCode SVG icon
const LeetCodeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" width={28} height={28} {...props}>
    <path d="M19.5 4.5L6.5 17.5C5.5 18.5 5.5 20 6.5 21L11 25.5C12 26.5 13.5 26.5 14.5 25.5L27.5 12.5" stroke="#FFA116" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22.5 9.5L13.5 18.5" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
import { cn } from "@/lib/utils";
import profileImage from "@/assets/keerthidharan-photo.jpg";

interface PortfolioContentProps {
  onCardClick: (type: "skill" | "achievement" | "certification" | "activity" | "project" | "profile", data: any) => void;
}

const skills = [
  { name: "Flutter", level: "Intermediate", icon: "📱" },
  { name: "Python", level: "Intermediate", icon: "🐍" },
  { name: "TensorFlow", level: "Intermediate", icon: "🤖" },
  { name: "Firebase", level: "Intermediate", icon: "🔥" },
  { name: "Microsoft Azure", level: "Beginner", icon: "☁️" },
  { name: "MongoDB", level: "Beginner", icon: "🍃" },
];

const achievements = [
  { title: "1st Prize in Code Golf", venue: "UCET", date: "Sep 12, 2024" },
  { title: "2nd Prize in Project Expo", venue: "AKT", date: "March 21, 2025" },
  { title: "1st Prize in Paper Presentation", venue: "KVCET", date: "April 11, 2025" },
  { title: "1st Prize in Project Expo", venue: "KVCET", date: "April 11, 2025" },
];

const certifications = [
  { name: "Flutter Development Masterclass", issuer: "Udemy", year: "2024" },
  { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", year: "2024" },
  { name: "SalesForce Developer", issuer: "Udemy", year: "2025" },
  { name: "Fundamentals of AI", issuer: "HP", year: "2025" },
  { name: "Data Analytics", issuer: "Google", year: "2025" },
];

const PortfolioContent = ({ onCardClick }: PortfolioContentProps) => {
  // Project data
  const projects = [
    {
      name: "Smart Traffic Management System for Ambulance Service",
      period: "April-May, 2023",
      extra: "Patent Details",
      description: "This reduces delays, enhances patient safety, and improves emergency response efficiency.",
      tech: "Python, IoT Sensors, Cloud, Data Analytics",
      buttonText: "Show Patent",
      buttonLink: "#" // Replace with actual patent link if available
    },
    {
      name: "IEvent - College Event Management App",
      period: "Sep-Dec, 2024",
      extra: "Github",
      description: "Saves time for both students and organizers while reducing paperwork.",
      tech: "Flutter, Firebase, REST APIs, Dart",
      buttonText: "Show GitHub Repo",
      buttonLink: "#" // Replace with actual GitHub link
    },
    {
      name: "AI-Based Workout Assistant",
      period: "Feb-current, 2025",
      extra: "Github",
      description: "Enhances home workouts by acting as a virtual personal trainer without the need for expensive Equipment",
      tech: "Python, OpenCV, TensorFlow, Flask, MongoDB",
      buttonText: "Show GitHub Repo",
      buttonLink: "#" // Replace with actual GitHub link
    }
  ];
  const [activeSection, setActiveSection] = useState<"intro" | "skills" | "achievements" | "certifications">("intro");
  // Activity data
  const activities = [
    {
      name: "Event Banner Designer",
      details: `internal hackathon organized by the CSBS department at Mailam Engineering College in collaboration with industry leaders iinvsys and iscalepro!\n\nAs the designer of the event banner, I set the visual tone for a day packed with innovation, teamwork, and tech-driven challenges. It was inspiring to witness students and experts working side-by-side, creating solutions and pushing boundaries in the tech space.\n\nProud to be part of this experience that fosters growth, creativity, and connections that shape the future of technology. Looking forward to more impactful events!`,
      link: "https://www.linkedin.com/posts/keerthi-dharan-96311625a_hackathon-mailamengineeringcollege-csbs-activity-7260349034911944704-BTRW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD-7qtsBYlfzMuei5hi-AkiuZi4pofR_3V4"
    },
    {
      name: "Hackathon Coordinator",
      details: "Coordinated the internal hackathon event, facilitating collaboration between students and industry experts, ensuring smooth event flow, and supporting participants throughout the challenge.",
      link: "https://www.linkedin.com/posts/keerthi-dharan-96311625a_hexathon-hackathon-eventleadership-activity-7310539799155589120-dZPB?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD-7qtsBYlfzMuei5hi-AkiuZi4pofR_3V4"
    }
  ];

  return (
    <div className="h-full overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
      {/* Hero Section */}
      <div className="min-h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="mb-6 relative">
          <img 
            src={profileImage} 
            alt="KeerthiDharan" 
            className="w-56 h-56 rounded-full object-cover border-4 border-teal-400 shadow-lg cursor-pointer"
            onClick={() => {
              console.log('Profile image clicked');
              onCardClick("profile", { src: profileImage, alt: "KeerthiDharan" });
            }}
          />
          <div className="absolute inset-0 rounded-full bg-teal-400/20 animate-pulse" />
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-2 animate-fade-in-up">
          <span className="inline-block overflow-hidden border-r-2 border-teal-400 pr-1 animate-typing">
            KeerthiDharan
          </span>
        </h1>
        
        <p className="text-teal-400 text-lg mb-6 animate-fade-in-up animation-delay-300">
          Flutter and Python Developer
        </p>
        
        <p className="text-gray-300 text-sm max-w-xs mb-8 animate-fade-in-up animation-delay-600">
          B.Tech in Computer Science & Business Systems. Passionate about Flutter, AI/ML, and building innovative solutions.
        </p>
        
        <button 
          onClick={() => window.open("https://drive.google.com/file/d/1NgBaE62m8ukbMz-WFBjhPX-Ro7o3kUkz/view?usp=sharing", "_blank")}
          className="bg-gradient-to-r from-teal-500 to-cyan-500 px-6 py-3 rounded-lg text-white font-semibold hover:scale-105 transition-transform animate-fade-in-up animation-delay-900"
        >
          Explore Resume →
        </button>
        <div className="h-8" />
  </div>

      {/* Skills Section */}
      <div id="skills" className="min-h-screen p-6">
        <div className="flex items-center gap-2 mb-6">
          <Code2 className="w-6 h-6 text-teal-400" />
          <h2 className="text-2xl font-bold text-white">Skills</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              onClick={() => onCardClick("skill", skill)}
              className={cn(
                "bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl",
                "border border-gray-700 hover:border-teal-400",
                "cursor-pointer transition-all duration-300 hover:scale-105",
                "group"
              )}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="text-3xl mb-2">{skill.icon}</div>
              <h3 className="text-white font-semibold mb-1">{skill.name}</h3>
              <p className="text-xs text-gray-400">{skill.level}</p>
              <ChevronRight className="w-4 h-4 text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity mt-2" />
            </div>
          ))}
        </div>
        <div className="h-8" />
  </div>

      {/* Achievements Section */}
      <div id="achievements" className="min-h-screen p-6 bg-gray-900/30">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-6 h-6 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Achievements</h2>
        </div>
        
        <div className="space-y-4">
          {achievements.map((achievement, idx) => (
            <div
              key={idx}
              onClick={() => onCardClick("achievement", achievement)}
              className={cn(
                "bg-gradient-to-br from-yellow-900/20 to-gray-900 p-4 rounded-xl",
                "border border-yellow-700/30 hover:border-yellow-400",
                "cursor-pointer transition-all duration-300 hover:scale-105",
                "group"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-semibold mb-1">{achievement.title}</h3>
                  <p className="text-sm text-gray-400">{achievement.venue}</p>
                  <p className="text-xs text-gray-500 mt-1">{achievement.date}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-8" />
  </div>

      {/* Certifications Section */}
      <div id="certifications" className="min-h-screen p-6">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-teal-400" />
          <h2 className="text-2xl font-bold text-white">Certifications</h2>
        </div>
        
        <div className="space-y-4">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              onClick={() => onCardClick("certification", cert)}
              className={cn(
                "bg-gradient-to-br from-teal-900/20 to-gray-900 p-4 rounded-xl",
                "border border-teal-700/30 hover:border-teal-400",
                "cursor-pointer transition-all duration-300 hover:scale-105",
                "group"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-semibold mb-1">{cert.name}</h3>
                  <p className="text-sm text-gray-400">{cert.issuer}</p>
                  <p className="text-xs text-teal-400 mt-1">{cert.year}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="h-20" />
  </div>
      {/* Project Section */}
  <div id="projects" className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-bold text-white">Projects</h2>
        </div>
        <div className="space-y-4">
          {projects.map((project, idx) => (
            <div
              key={idx}
              onClick={() => onCardClick("project", project)}
              className={cn(
                "bg-gradient-to-br from-blue-900/20 to-gray-900 p-4 rounded-xl",
                "border border-blue-700/30 hover:border-blue-400",
                "transition-all duration-300 hover:scale-105",
                "cursor-pointer",
                "group"
              )}
            >
              <h3 className="text-white font-semibold text-lg mb-1">{project.name}</h3>
            </div>
          ))}
        </div>
        <div className="h-20" />
      </div>
      {/* Activity Section */}
  <div id="activity" className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">Activity</h2>
        </div>
        <div className="space-y-4">
          {activities.map((activity, idx) => (
            <div
              key={idx}
              onClick={() => onCardClick("activity", activity)}
              className={cn(
                "bg-gradient-to-br from-purple-900/20 to-gray-900 p-4 rounded-xl",
                "border border-purple-700/30 hover:border-purple-400",
                "cursor-pointer transition-all duration-300 hover:scale-105",
                "group"
              )}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white font-semibold mb-1">{activity.name}</h3>
                </div>
                <ChevronRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
        
      </div>

      {/* Contact Section */}
  <div id="contact" className="p-6">
        <div className="flex items-center gap-2 mb-6">
          <Code2 className="w-6 h-6 text-teal-400" />
          <h2 className="text-2xl font-bold text-white">Contact</h2>
        </div>
        <div className="text-gray-300 text-lg">
          <div className="mb-2">
            <span className="font-semibold text-white">Address:</span> 28/29, TC Kootroad, Vanur TK, Viluppuram-605111
          </div>
          <div className="mb-4">
            <span className="font-semibold text-white">Mobile:</span> <a href="tel:8220985885" className="text-teal-400 underline">8220985885</a>
          </div>
          <div className="flex items-center gap-12">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=pkeerthidharan8@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Mail className="w-7 h-7 text-teal-400 hover:text-white transition-colors" />
            </a>
            <a href="https://github.com/keerthidharan-dev" target="_blank" rel="noopener noreferrer" className="inline-block">
              <Github className="w-7 h-7 text-teal-400 hover:text-white transition-colors" />
            </a>
            <a
              href="https://linkedin.com/in/keerthi-dharan-96311625a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Linkedin className="w-7 h-7 text-teal-400 hover:text-white transition-colors" />
            </a>
            <a
              href="https://leetcode.com/u/keerthidharan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <LeetCodeIcon className="hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioContent;
