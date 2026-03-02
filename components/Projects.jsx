export default function Projects() {
  const projects = [
    {
      title: "AI Career Advisor",
      description: "AI-powered career guidance platform.",
    },
    {
      title: "Expense Tracker with 2FA",
      description: "Secure MERN expense tracking app.",
    },
    {
      title: "Photo Mood Board Generator",
      description: "AI mood-based image generator.",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-slate-800 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-blue-500/30 transition duration-300">
            <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
            <p className="text-gray-400">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}