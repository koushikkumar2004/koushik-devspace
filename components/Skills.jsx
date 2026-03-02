export default function Skills() {
  const skills = [
    "React", "Next.js", "Tailwind CSS",
    "Node.js", "Flask",
    "MongoDB", "MySQL",
    "OpenAI API"
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800">
      <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-slate-700 px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}