import React from "react";
import { Award, X, Github } from "lucide-react";
import cn from "classnames";

type DetailPanelProps = {
  type: string;
  data: any;
  onClose: () => void;
};

const certificateLinks: Record<string, string> = {
  "Flutter Development Masterclass": "https://drive.google.com/file/d/1rA5Fpg6Se092-nHqPK8NZExcqClZU5r6/view?usp=drive_link",
  "Microsoft Azure Fundamentals": "https://drive.google.com/file/d/1f2-kc6oBl5nfkab8c8Gsd2HcSEh-iTQn/view?usp=drive_link",
  "SalesForce Developer": "https://drive.google.com/file/d/1QsNLcLvsf9FasEGiZdg2EGYH78Dy68Tl/view?usp=drive_link",
  "Fundamentals of AI": "https://drive.google.com/file/d/1jW3DVYs35Q8pMJswhfi004nJNc84LiIY/view?usp=drive_link",
  "Data Analytics": "https://drive.google.com/file/d/1ENUNSik3Pnswtch6JKZNIU1zy-K-WGXa/view?usp=drive_link",
};

function getIcon() {
  // Dummy icon, replace with actual logic if needed
  return <Award className="w-8 h-8 text-yellow-400" />;
}

const DetailPanel: React.FC<DetailPanelProps> = ({ type, data, onClose }) => {
  const getDetails = () => {
    switch (type) {
      case "profile":
        return (
          <>
            <div className="flex flex-col items-center mb-6">
              <img
                src={data.src}
                alt={data.alt}
                className="w-64 h-64 rounded-full object-cover border-4 border-teal-400 shadow-lg mb-4"
              />
              <h2 className="text-3xl font-bold text-white mb-2">{data.alt}</h2>
              <p className="text-teal-400 text-lg">Portfolio Owner</p>
            </div>
          </>
        );
      case "project":
        return (
          <>
            <div className="mb-4">
              <Award className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{data.name}</h2>
            <p className="text-xs text-blue-400 mb-2">{data.period} {data.extra && <>- <span className="font-bold">{data.extra}</span></>}</p>
            <p className="text-gray-300 mb-4">{data.description}</p>
            <p className="text-xs text-gray-400 mb-6">Tech Stack: <span className="font-semibold">{data.tech}</span></p>
            {/* Show Patent button for patent projects */}
            {data.buttonText === "Show Patent" ? (
              <button
                className="mt-2 px-6 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                onClick={() => window.open("https://drive.google.com/file/d/1fNz17C0lxN9POMcahWaaoMJmYW3mJLpB/view", "_blank")}
              >
                {data.buttonText}
              </button>
            ) : null}
            {/* Show GitHub icon for GitHub projects */}
            {(data.name === "IEvent - College Event Management App" || data.name === "AI-Based Workout Assistant") && (
              <button
                className="mt-2 ml-2 p-2 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors"
                title="View on GitHub"
                onClick={() => {
                  if (data.name === "IEvent - College Event Management App") {
                    window.open("https://github.com/keerthidharan-dev/i_event1", "_blank");
                  } else if (data.name === "AI-Based Workout Assistant") {
                    window.open("https://github.com/keerthidharan-dev/genzynk", "_blank");
                  }
                }}
              >
                <Github className="w-8 h-8 text-white" />
              </button>
            )}
          </>
        );
      case "activity":
        return (
          <>
            <div className="mb-4">
              <Award className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{data.name}</h2>
            <p className="text-gray-300 mb-6 whitespace-pre-line">{data.details}</p>
            {data.link && (
              <button
                className="mt-6 px-6 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors"
                onClick={() => window.open(data.link, "_blank")}
              >
                Show More
              </button>
            )}
          </>
        );
      case "skill":
        return (
          <>
            <div className="text-6xl mb-4">{data.icon}</div>
            <h2 className="text-3xl font-bold text-white mb-2">{data.name}</h2>
            <p className="text-xl text-teal-400 mb-6">{data.level}</p>
            <div className="space-y-4 text-gray-300">
              <p>Proficiency level: <span className="text-white font-semibold">{data.level}</span></p>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-cyan-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: data.level === "Intermediate" ? "70%" : "40%" }}
                />
              </div>
              <p className="text-sm mt-4">
                Actively used in multiple projects including mobile app development, 
                AI/ML implementations, and full-stack solutions.
              </p>
            </div>
          </>
        );
      case "achievement":
        return (
          <>
            <div className="mb-4">{getIcon()}</div>
            <h2 className="text-3xl font-bold text-white mb-2">{data.title}</h2>
            <p className="text-xl text-yellow-400 mb-2">{data.venue}</p>
            <p className="text-gray-400 mb-6">{data.date}</p>
            <div className="space-y-4 text-gray-300">
              <p className="text-sm">
                Competed against talented developers and teams to secure this position. 
                This achievement demonstrates strong problem-solving skills, technical expertise, 
                and the ability to deliver under pressure.
              </p>
              <div className="bg-yellow-900/20 border border-yellow-700/30 rounded-lg p-4 mt-4">
                <p className="text-yellow-400 font-semibold mb-2">Impact</p>
                <p className="text-sm text-gray-300">
                  Recognition for excellence in competitive programming and project development, 
                  showcasing innovation and technical implementation skills.
                </p>
              </div>
              {data.title === "2nd Prize in Project Expo" ? (
                <button
                  className="mt-6 px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  onClick={() => window.open("https://drive.google.com/file/d/1Dq_-2GYzAjc7ydXDKiWHPu7RyIWbkQqE/view?usp=sharing", "_blank")}
                >
                  See Certificate
                </button>
              ) : data.title === "1st Prize in Paper Presentation" ? (
                <button
                  className="mt-6 px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  onClick={() => window.open("https://drive.google.com/file/d/1pEGxfhCnMzsbOvvIVFkw0RMB20B6fQkb/view?usp=sharing", "_blank")}
                >
                  See Certificate
                </button>
              ) : data.title === "1st Prize in Project Expo" && data.venue === "KVCET" ? (
                <button
                  className="mt-6 px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  onClick={() => window.open("https://drive.google.com/file/d/1yX9o2DOzUOL28Jpnal4SG5Td7HX-TkJ5/view?usp=sharing", "_blank")}
                >
                  See Certificate
                </button>
              ) : (
                <button
                  className="mt-6 px-6 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  onClick={() => window.open("https://drive.google.com/file/d/1YgNm7coAAY5sEvFEDxxLwwrvi0rpD4fx/view?usp=sharing", "_blank")}
                >
                  See Certificate
                </button>
              )}
            </div>
          </>
        );
      case "certification":
        return (
          <>
            <div className="mb-4">{getIcon()}</div>
            <h2 className="text-3xl font-bold text-white mb-2">{data.name}</h2>
            <p className="text-xl text-teal-400 mb-2">{data.issuer}</p>
            <p className="text-gray-400 mb-6">Completed in {data.year}</p>
            <div className="space-y-4 text-gray-300">
              <p className="text-sm">
                {data.name === "SalesForce Developer"
                  ? "Successfully completed the SalesForce Developer certification, demonstrating expertise in building and customizing applications on the Salesforce platform. This certification validates your ability to design, implement, and deploy business solutions using Salesforce tools and technologies."
                  : "Successfully completed comprehensive training and assessment in this domain. This certification validates proficiency and commitment to continuous learning."}
              </p>
              <div className="bg-teal-900/20 border border-teal-700/30 rounded-lg p-4 mt-4">
                <p className="text-teal-400 font-semibold mb-2">Skills Gained</p>
                <p className="text-sm text-gray-300">
                  {data.name === "SalesForce Developer"
                    ? "Hands-on experience with Salesforce CRM, Apex programming, Lightning components, and automation tools. Proficient in customizing Salesforce objects, workflows, and security settings to meet business requirements."
                    : "Practical knowledge and hands-on experience with industry-standard tools, frameworks, and best practices in the field."}
                </p>
              </div>
              {/* View Certificate button for all certifications with links */}
              {certificateLinks[data.name] && (
                <button
                  className="mt-6 px-6 py-2 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors"
                  onClick={() => window.open(certificateLinks[data.name], "_blank")}
                >
                  View Certificate
                </button>
              )}
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn(
      "fixed right-0 top-0 h-full w-[500px] bg-gradient-to-br from-gray-900 to-gray-950",
      "border-l border-gray-700 shadow-2xl z-40 p-8 overflow-y-auto",
      "transform transition-transform duration-500 ease-out",
      "animate-slide-in-right"
    )}>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
      >
        <X className="w-6 h-6 text-gray-400" />
      </button>
      
      <div className="mt-12 animate-fade-in-up">
        {getDetails()}
      </div>
    </div>
  );
};

export default DetailPanel;
