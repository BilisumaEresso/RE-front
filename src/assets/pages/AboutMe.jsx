import {Computer,Construction} from 'lucide-react'

const AboutMe = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">About Us</h1>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Building the future, one project at a time - from construction sites
            to digital platforms
          </p>
        </div>

        {/* Construction Business Owner Section */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Construction Owner Profile */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-orange-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl overflow-hidden border-4 border-b-blue-300">
                  <img src="/photo_2025-10-31_14-35-50.jpg" alt="" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                  Contractor
                </div>
              </div>
            </div>

            {/* Construction Business Info */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Construction Business Owner
              </h2>
              <p className="text-blue-100 mb-6 text-lg">
                With over 15 years of experience in the construction industry,
                I've built a reputation for delivering quality projects on time
                and within budget. From residential buildings to commercial
                complexes, our commitment to excellence has been the foundation
                of our success.
              </p>
              <div className="space-y-3 text-blue-100">
                <div className="flex items-center">
                  <span className="font-semibold text-white">Industry:</span>
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    Construction & Real Estate
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-white">
                    Specialization:
                  </span>
                  <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    Commercial & Residential
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-white">Experience:</span>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    8+ Years
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Construction Projects Showcase */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Our Construction Expertise
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Residential Buildings",
                icon: "🏠",
                desc: "Luxury homes & apartments",
              },
              {
                name: "Commercial Complexes",
                icon: "🏢",
                desc: "Office spaces & malls",
              },
              {
                name: "Renovation Projects",
                icon: "🔨",
                desc: "Modernization & upgrades",
              },
              {
                name: "Infrastructure",
                icon: "🏗️",
                desc: "Bridges & public works",
              },
              {
                name: "Project Management",
                icon: "📊",
                desc: "End-to-end supervision",
              },
              {
                name: "Sustainable Building",
                icon: "🌿",
                desc: "Eco-friendly construction",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-gray-700 rounded-xl p-6 text-center hover:bg-gray-600 transition-colors"
              >
                <div className="text-4xl mb-3">{project.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.name}
                </h3>
                <p className="text-blue-200 text-sm">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Section */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Developer Info */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Platform Developer
              </h2>
              <p className="text-blue-100 mb-6 text-lg">
                I am Bilisuma Eresso, 3rd year Information System student at
                AAU. As a Full Stack Developer, I specialize in creating digital
                solutions that bridge the gap between traditional industries and
                modern technology. This platform was built to bring construction
                management into the digital age with AI-powered tools and
                seamless user experiences.
              </p>
              <div className="space-y-3 text-blue-100">
                <div className="flex items-center">
                  <span className="font-semibold text-white">Role:</span>
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    Full Stack Developer || MERN Stack Developer
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-white">Focus:</span>
                  <span className="bg-indigo-500 text-white px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    React & API Integration
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-white">Experience:</span>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm ml-3 font-medium">
                    2+ Years
                  </span>
                </div>
              </div>
            </div>

            {/* Developer Profile */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-white flex items-center justify-center shadow-2xl">
                  <img src="/Gemini_Generated_Image_d1wmzxd1wmzxd1wm.png" alt="" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-purple-500 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                  Developer
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Stack */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12 border-green-500/20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Technical Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Javascript", color: "bg-yellow-500 text-white" },
              { name: "React", color: "bg-blue-500 text-white" },
              { name: "Node.js", color: "bg-green-500 text-white" },
              { name: "Express.js", color: "bg-red-500 text-white-900" },
              { name: "MongoDB", color: "bg-green-600 text-white" },
              { name: "Tailwind", color: "bg-cyan-500 text-white" },
              { name: "MySQL", color: "bg-blue-400 text-white" },
              { name: "CD/CI", color: "bg-blue-700 text-white" },
            ].map((tech, index) => (
              <div
                key={index}
                className={`${tech.color} rounded-xl p-4 text-center hover:scale-105 transition-transform shadow-lg`}
              >
                <span className="font-bold">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-gray-800 rounded-3xl shadow-2xl p-8 border-yellow-500/20">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Our Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="flex justify-center text-5xl mb-4"><Construction className='w-12 h-12 text-blue-500'/></div>
              <h3 className="text-xl font-bold text-white mb-3">
                Construction Excellence
              </h3>
              <p className="text-blue-200">
                Delivering superior construction services with uncompromising
                quality, safety standards, and client satisfaction as our top
                priorities.
              </p>
            </div>
            <div className="text-center">
              <div className="flex justify-center text-5xl mb-4"><Computer className='w-12 h-12 text-orange-400' /></div>
              <h3 className="text-xl font-bold text-white mb-3">
                Digital Innovation
              </h3>
              <p className="text-blue-200">
                Creating cutting-edge digital platforms that revolutionize how
                construction businesses operate and interact with their clients
                and projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
