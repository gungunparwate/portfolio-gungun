export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100 text-gray-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl shadow-2xl p-10 text-center mb-8">
          <h1 className="text-5xl font-bold mb-4">Gungun Parwate</h1>
          <p className="text-xl text-indigo-100 mb-6">
            Python Developer | Flask | Django | REST APIs
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="mailto:gungunparvate@gmail.com"
              className="bg-white text-indigo-700 font-semibold px-5 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/gungunparwate"
              target="_blank"
              className="bg-white/20 backdrop-blur-md border border-white px-5 py-3 rounded-2xl hover:bg-white hover:text-indigo-700 transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/gungun-parvate"
              target="_blank"
              className="bg-white/20 backdrop-blur-md border border-white px-5 py-3 rounded-2xl hover:bg-white hover:text-indigo-700 transition"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* About */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 mb-8 border border-white/50">
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-gray-700 leading-7">
            I am a Python Developer with hands-on experience in building backend applications using Flask, Django, REST APIs, MySQL, and MongoDB. I enjoy solving real-world problems through scalable and user-focused applications.
          </p>
        </section>

        {/* Skills */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 mb-8 border border-white/50">
          <h2 className="text-3xl font-semibold mb-6">Technical Skills</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-indigo-50 to-pink-50 border border-indigo-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h3 className="font-semibold mb-2">Languages</h3>
              <p>Python, JavaScript, Java, C, C++</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-pink-50 border border-indigo-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h3 className="font-semibold mb-2">Backend</h3>
              <p>Flask, Django, REST APIs</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-pink-50 border border-indigo-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h3 className="font-semibold mb-2">Databases</h3>
              <p>MySQL, MongoDB, SQLite</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-pink-50 border border-indigo-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <h3 className="font-semibold mb-2">Tools</h3>
              <p>Git, GitHub, VS Code, Postman</p>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 mb-8 border border-white/50">
          <h2 className="text-3xl font-semibold mb-6">Projects</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-2xl font-semibold mb-3">
                AI Code Reviewer & Bug Detector
              </h3>

              <p className="text-gray-700 mb-4 leading-7">
                Developed an AI-powered application capable of analyzing source code and automatically detecting bugs, inefficiencies, and potential improvements.
              </p>

              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Python Backend APIs</li>
                <li>Automated Code Analysis</li>
                <li>Improved Debugging Efficiency</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-2xl font-semibold mb-3">
                Women Safety Application
              </h3>

              <p className="text-gray-700 mb-4 leading-7">
                Built a real-time SOS alert system with live GPS tracking and emergency notifications.
              </p>

              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Flask Backend</li>
                <li>Live GPS Tracking</li>
                <li>Emergency Alert APIs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 mb-8 border border-white/50">
          <h2 className="text-3xl font-semibold mb-6">Experience</h2>

          <div className="border rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
              <h3 className="text-2xl font-semibold">
                Python Developer Intern
              </h3>

              <span className="text-gray-600">
                Techpanda IT Services, Indore
              </span>
            </div>

            <p className="text-gray-500 mb-4">Duration: 4 Months</p>

            <ul className="list-disc pl-5 text-gray-700 space-y-2">
              <li>Developed backend functionalities using Python and Flask</li>
              <li>Designed REST APIs for frontend-backend communication</li>
              <li>Optimized backend performance and debugging</li>
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-gradient-to-r from-black via-indigo-900 to-purple-900 text-white rounded-3xl p-10 text-center shadow-2xl">
          <h2 className="text-3xl font-semibold mb-4">Contact Me</h2>

          <p className="mb-6 text-gray-300">
            Open to internships and Python developer opportunities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:gungunparvate@gmail.com"
              className="bg-white text-black px-5 py-3 rounded-xl font-semibold"
            >
              Send Email
            </a>

            <a
              href="https://github.com/gungunparwate"
              target="_blank"
              className="border border-white px-5 py-3 rounded-xl"
            >
              GitHub Profile
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
