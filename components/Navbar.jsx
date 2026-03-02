"use client";


export default function Navbar() {
  return (
    <nav className="fixed w-full bg-slate-900 shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <h1 className="text-xl font-bold">KOUSHIK KUMAR</h1>

        <div className="flex items-center gap-6">
          <div className="space-x-6 hidden md:flex">
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#skills" className="hover:text-blue-400">Skills</a>
            <a href="#projects" className="hover:text-blue-400">Projects</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </div>

          
        </div>

      </div>
    </nav>
  );
}