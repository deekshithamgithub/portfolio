// import React from "react";

// export default function Portfolio() {
//   return (
//     <div className="min-h-screen bg-gray-900 text-white font-sans">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center p-6 bg-gray-800 shadow-md">
//         <h1 className="text-xl font-bold">Deekshitha M</h1>
//         <div className="space-x-4">
//           <a href="#about" className="hover:text-blue-400">
//             About
//           </a>
//           <a href="#projects" className="hover:text-blue-400">
//             Projects
//           </a>
//           <a href="#contact" className="hover:text-blue-400">
//             Contact
//           </a>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="text-center py-20">
//         <h2 className="text-4xl font-bold mb-4">Hi, I'm Deekshitha M 👋</h2>
//         <p className="text-gray-400">Full Stack Developer | React | Node.js</p>
//       </section>

//       {/* About */}
//       <section id="about" className="px-6 py-16 max-w-4xl mx-auto">
//         <h3 className="text-2xl font-semibold mb-4">About Me</h3>
//         <p className="text-gray-300">
//           I am a passionate developer building full-stack applications. I enjoy
//           solving real-world problems and continuously learning new
//           technologies.
//         </p>
//       </section>

//       {/* Projects */}

//       <section id="projects" className="px-6 py-16 bg-gray-800">
//         <h3 className="text-2xl font-semibold mb-8 text-center">Projects</h3>
//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Project 1 */}
//           div className="bg-gray-700 p-6 rounded-2xl shadow-lg">
//             <h4 className="text-xl font-bold">AiPharma-X</h4>
//             <p className="text-gray-300 mt-2">
//                AI-Powered Drug Repurposing Platform
//             </p>
//             <div className="mt-4 space-x-4">
//               <a
//                 href="https://ai-pharma-x.vercel.app/"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Live Demo
//               </a>

//               <a
//                 href="https://github.com/deekshithamgithub/AiPharmaX.git"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 GitHub
//               </a>
//               {/* <a href="#" className="text-blue-400">
//                 https://eval-desk.netlify.app/
//               </a>
//               <a href="#" className="text-blue-400">
//                 https://github.com/deekshithamgithub/eval_desk
//               </a> */}
//             </div>
//           <div className="bg-gray-700 p-6 rounded-2xl shadow-lg">
//             <h4 className="text-xl font-bold">EvalDesk</h4>
//             <p className="text-gray-300 mt-2">
//               Event evaluation platform with scoring and analytics.
//             </p>
//             <div className="mt-4 space-x-4">
//               <a
//                 href="https://eval-desk.netlify.app/"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Live Demo
//               </a>

//               <a
//                 href="https://github.com/deekshithamgithub/eval_desk"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 GitHub
//               </a>
//               {/* <a href="#" className="text-blue-400">
//                 https://eval-desk.netlify.app/
//               </a>
//               <a href="#" className="text-blue-400">
//                 https://github.com/deekshithamgithub/eval_desk
//               </a> */}
//             </div>
//           </div>

//           {/* Project 2 */}
//           <div className="bg-gray-700 p-6 rounded-2xl shadow-lg">
//             <h4 className="text-xl font-bold">Expense Tracker</h4>
//             <p className="text-gray-300 mt-2">
//               Track expenses with categories and insights.
//             </p>
//             <div className="mt-4 space-x-4">
//               <a
//                 href="https://deeksh-expense-tracker.netlify.app/"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 Live Demo
//               </a>

//               <a
//                 href="backend:
//                 https://github.com/deekshithamgithub/personal-expense-tracker
//                 frontend:
//                 https://github.com/deekshithamgithub/personal-expense-tracker-frontend"
//                 target="_blank"
//                 rel="noreferrer"
//               >
//                 GitHub
//               </a>
//               {/* <a href="#" className="text-blue-400">
//                 https://deeksh-expense-tracker.netlify.app/
//               </a>
//               <a href="#" className="text-blue-400">
//                 backend:
//                 https://github.com/deekshithamgithub/personal-expense-tracker
//                 frontend:
//                 https://github.com/deekshithamgithub/personal-expense-tracker-frontend
//               </a> */}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* DSA Section */}
//       <section id="dsa" className="px-6 py-16 max-w-4xl mx-auto">
//         <h3 className="text-2xl font-semibold mb-6 text-center">
//           Problem Solving (DSA)
//         </h3>

//         <div className="bg-gray-800 p-6 rounded-2xl shadow-lg text-center">
//           {/* <p className="text-gray-300 mb-4">
//       Solved 200+ problems on platforms like LeetCode and GeeksforGeeks.
//     </p> */}

//           <p className="text-gray-400 mb-4">
//             Strong in Arrays, Strings, Recursion, Trees, and Basic Dynamic
//             Programming.
//           </p>

//           {/* <div className="space-x-4">
//       <a
//         href="https://leetcode.com/yourusername"
//         target="_blank"
//         rel="noreferrer"
//         className="text-blue-400 hover:underline"
//       >
//         LeetCode Profile
//       </a> */}

//           {/* <a
//         href="https://www.geeksforgeeks.org/user/yourusername"
//         target="_blank"
//         rel="noreferrer"
//         className="text-blue-400 hover:underline"
//       >
//         GeeksforGeeks Profile
//       </a> */}
//           {/* </div> */}
//         </div>
//       </section>

//       {/* Contact */}
//       <section id="contact" className="px-6 py-16 text-center">
//         <h3 className="text-2xl font-semibold mb-4">Contact</h3>
//         <p className="text-gray-300">deekshitham179@gmail.com</p>
//       </section>

//       {/* Footer */}
//       <footer className="text-center py-6 bg-gray-800 text-gray-400">
//         © 2026 Deekshitha M
//       </footer>
//     </div>
//   );
// }

import React from "react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 backdrop-blur-md bg-[#111827]/80 sticky top-0 z-50 border-b border-gray-800">
        <h1 className="text-2xl font-bold tracking-wide text-cyan-400">
          Deekshitha M
        </h1>

        <div className="space-x-6 text-gray-300 font-medium">
          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>

          <a href="#dsa" className="hover:text-cyan-400 transition">
            DSA
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center py-32 px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm <span className="text-cyan-400">Deekshitha M</span>
        </h2>

        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          Aspiring Software Engineer passionate about building scalable
          software, solving complex problems, and creating impactful
          applications using Java, DSA, and full-stack web technologies.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-6 py-3 rounded-xl transition duration-300 shadow-lg"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black px-6 py-3 rounded-xl transition duration-300"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold mb-8 text-center text-cyan-400">
          About Me
        </h3>

        <div className="bg-[#1e293b] rounded-3xl p-8 shadow-xl border border-gray-800">
          <p className="text-gray-300 leading-8 text-lg">
            {/* I am a passionate Full Stack Developer with strong interest in
            modern web technologies, problem solving, and building impactful
            applications. I enjoy learning new technologies and creating
            user-friendly digital experiences. */}
            Software Engineer with hands-on experience building full-stack web
            applications, REST APIs, and AI governance tooling using Java,
            Python, React.js, Node.js, Express.js, MongoDB, and SQL. Skilled in
            OOP, Data Structures and Algorithms (DSA), database design,
            authentication/security (JWT, Bcrypt), and Agile/SDLC practices.
            Solved 150+ DSA problems. Seeking a Software Development Engineer
            role to build scalable, production-ready software.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-20 bg-[#111827]">
        <h3 className="text-4xl font-bold text-center text-cyan-400 mb-14">
          Projects
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Project 1 */}
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">
              CodeGuardian AI – Intelligent Code Quality & Security Auditor
            </h4>

            <p className="text-gray-400 leading-7">
              Developed an AI-powered code auditing platform that detects bugs,
              code quality issues, and security vulnerabilities in Python and
              JavaScript.Integrated static analysis tools and Groq AI to
              generate issue explanations and automated code fixes, with GitHub
              repository scanning, scan history, and re-analysis features.
              Deployed using Vercel, Render, and MongoDB Atlas.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://code-guardian-ai-sage.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/CodeGuardian-AI"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">SkillBridge AI</h4>

            <p className="text-gray-400 leading-7">
              SkillBridge AI is a full-stack web app that analyzes a resume,
              recommends roles from any field, and shows exactly which skills,
              knowledge and tools each role needs. It combines real job-posting
              data and the US Department of Labor's O*NET occupation database,
              with accounts, progress tracking and an AI fallback for roles
              outside the database.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://skill-bridge-ai-ruby-ten.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/SkillBridge-AI.git"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">
              CivicPulse AI — AI-Powered Geospatial Civic Issue & Municipal
              Triage Platform
            </h4>

            <p className="text-gray-400 leading-7">
              Architected and deployed a full-stack geospatial civic-tech
              platform (Vercel & Render) using FastAPI, PostgreSQL/PostGIS, and
              Leaflet to turn citizen street photos into geo-tagged reports with
              live hazard heatmaps and GPS/EXIF location pinning.Integrated
              Google Gemini Vision and Cloudinary to automate multi-modal photo
              verification, issue categorization, severity triage, and
              AI-generated executive municipal briefings for an administrative
              resolution workflow.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://civicpulse-ai-green-beta.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/civicpulse-ai.git"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">
              AI Agent Certification Lab
            </h4>

            <p className="text-gray-400 leading-7">
              A full-stack web application delivering a self-paced AI agent
              curriculum with user authentication, progress tracking, and
              automated certification; designed a relational data model
              (SQLAlchemy/SQLite) to persist per-user progress, quiz scores, and
              certificates.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://ai-agent-certification-lab.onrender.com/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/ai_agent_certification_lab.git"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">
              EAOS Governance Framework Sandbox
            </h4>

            <p className="text-gray-400 leading-7">
              a Python-based AI governance platform validating AI-generated
              scripts against configurable compliance policies before execution
              using IBM watsonx.governance, with a secure sandbox and
              environment-based credential management.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://github.com/deekshithamgithub/eaos-governance-sandbox.git"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>
          {/* <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">AiPharma-X</h4>

            <p className="text-gray-400 leading-7">
              AI-powered drug repurposing platform built for healthcare and
              research innovation.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://ai-pharma-x.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/AiPharmaX.git"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div> */}

          {/* Project 2 */}
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">EvalDesk</h4>

            <p className="text-gray-400 leading-7">
              Event evaluation platform with scoring analytics and performance
              tracking.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://eval-desk.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/eval_desk"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Project 3 */}
          <div className="bg-[#1e293b] p-7 rounded-3xl border border-gray-800 hover:-translate-y-2 hover:shadow-cyan-500/20 hover:shadow-2xl transition duration-300">
            <h4 className="text-2xl font-bold mb-3">Expense Tracker</h4>

            <p className="text-gray-400 leading-7">
              Personal expense tracker with analytics, budgeting, and category
              management.
            </p>

            <div className="mt-6 flex gap-4 flex-wrap">
              <a
                href="https://deeksh-expense-tracker.netlify.app/"
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-lg font-medium transition"
              >
                Live Demo
              </a>

              <a
                href="https://github.com/deekshithamgithub/personal-expense-tracker"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                Backend
              </a>

              <a
                href="https://github.com/deekshithamgithub/personal-expense-tracker-frontend"
                target="_blank"
                rel="noreferrer"
                className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                Frontend
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DSA */}
      <section id="dsa" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-bold text-center text-cyan-400 mb-10">
          Problem Solving
        </h3>

        <div className="bg-[#1e293b] rounded-3xl p-8 border border-gray-800 shadow-xl text-center">
          <p className="text-gray-300 text-lg leading-8">
            Strong understanding of Data Structures and Algorithms including
            Arrays, Strings, Recursion, Trees,Two pointers, Sliding Window,
            Hashing, and Dynamic Programming.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20 text-center bg-[#111827]">
        <h3 className="text-4xl font-bold text-cyan-400 mb-6">Contact</h3>

        <p className="text-gray-300 text-lg">deekshitham179@gmail.com</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-800 text-gray-500">
        © 2026 Deekshitha M. All rights reserved.
      </footer>
    </div>
  );
}
