 
import React from "react";
import Hero from "../components/Hero";
import ProjectsList from "../components/ProjectsList";
import ContactForm from "../components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div id="home"></div>
      <Hero />

      {/* About Section */}
      <section id="about" className="py-16 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">About Me</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  I am a dedicated Computer Science Engineering student with a strong passion for software development and innovative technology solutions. My expertise spans full-stack web development, where I specialize in creating efficient, scalable, and user-centric applications.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  With a solid foundation in modern programming languages and frameworks including React, Python, Node.js, and database technologies, I focus on delivering high-quality code that meets both technical and business requirements. I am committed to continuous learning and staying abreast of emerging technologies in the rapidly evolving tech landscape.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Beyond coding, I actively contribute to open-source projects, participate in developer communities, and explore cutting-edge technologies to enhance my skill set and contribute meaningfully to the field of software engineering.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-white p-8 rounded-2xl shadow-xl">
                  <div className="text-6xl mb-4">👨‍💻</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">K rohit Sai</h3>
                  <p className="text-gray-600 mb-6">Computer Science Engineering Student</p>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">Full-Stack Developer</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">Problem Solver</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">Continuous Learner</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                      <span className="text-gray-700">Team Collaborator</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16">
        <div className="container mx-auto px-6 bg-black">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Education</h2>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Jain University, Bangalore</h3>
              <p className="text-gray-600">Bachelor's Degree in Computer Science</p>
              <p className="text-gray-500">2022-2026</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🏫</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Narayana Jr College</h3>
              <p className="text-gray-600">Intermediate Education</p>
              <p className="text-gray-500">2020-2022</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">Athena School</h3>
              <p className="text-gray-600">Secondary Education</p>
              <p className="text-gray-500">2020</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Skills & Technologies</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Frontend Development */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-cyan-400">
              <div className="text-5xl mb-6 text-center">💻</div>
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">Frontend Development</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">React</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-cyan-500 h-3 rounded-full" style={{width: '90%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">90%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">JavaScript</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-yellow-500 h-3 rounded-full" style={{width: '85%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">85%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">HTML/CSS</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-orange-500 h-3 rounded-full" style={{width: '95%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">95%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Tailwind CSS</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-teal-500 h-3 rounded-full" style={{width: '88%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">88%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Backend Development */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-green-400">
              <div className="text-5xl mb-6 text-center">⚙️</div>
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">Backend Development</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Python</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-green-500 h-3 rounded-full" style={{width: '92%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">92%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Node.js</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-lime-500 h-3 rounded-full" style={{width: '80%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">80%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">SQL</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-red-500 h-3 rounded-full" style={{width: '78%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">78%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">MongoDB</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-green-600 h-3 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">75%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tools & Technologies */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-purple-400">
              <div className="text-5xl mb-6 text-center">🛠️</div>
              <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">Tools & Technologies</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Git</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-gray-500 h-3 rounded-full" style={{width: '95%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">95%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Docker</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-blue-600 h-3 rounded-full" style={{width: '70%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">70%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">AWS</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-orange-600 h-3 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">65%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Linux</span>
                  <div className="flex items-center">
                    <div className="w-24 bg-gray-200 rounded-full h-3 mr-3">
                      <div className="bg-black h-3 rounded-full" style={{width: '85%'}}></div>
                    </div>
                    <span className="text-sm text-gray-600">85%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Skills Tags */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold mb-8 text-gray-800">Other Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">Machine Learning</span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">Data Analysis</span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">API Development</span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">UI/UX Design</span>
              <span className="px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium">Database Design</span>
              <span className="px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">Agile/Scrum</span>
              <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium">Testing</span>
              <span className="px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">DevOps</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16">
        <div className="container mx-auto px-6 bg-black">
          <ProjectsList githubUsername="your-github-username" />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-6 bg-black">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Contact</h2>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl mb-8">I'm always open to new opportunities and collaborations</p>
          <a
            href="#contact"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
