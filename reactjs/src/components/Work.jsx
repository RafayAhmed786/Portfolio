export default function Work() {
  const work = [
    {
      name: "E-commerce App",
      icon: "/assets/work-1.png",
      description: "Full-stack MERN app with auth, cart & payments.",
      live: "#",
      github: "#",
      tech: ["React", "Node", "MongoDB"],
    },
    {
      name: "Dashboard",
      icon: "/assets/work-2.png",
      description: "Analytics dashboard with charts & users.",
      live: "#",
      github: "#",
      tech: ["React", "Tailwind"],
    },
    {
      name: "Chat App",
      icon: "/assets/work-3.png",
      description: "Real-time chat with Socket.io.",
      live: "#",
      github: "#",
      tech: ["Socket.io", "Node"],
    },
  ];

  return (
    <section id="work" className="px-6 md:px-20 py-24">
      
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-bold text-center text-white">
        My Projects
      </h2>
      <p className="text-gray-400 text-center mt-4 mb-16">
        Some of my recent work
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {work.map((item) => (
          <div
            key={item.name}
            className="relative group rounded-2xl overflow-hidden"
          >
            {/* Image */}
            <img
              src={item.icon}
              className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-5">
              
              <h3 className="text-xl font-semibold text-white">
                {item.name}
              </h3>

              <p className="text-sm text-gray-300 mt-1">
                {item.description}
              </p>

              {/* Tech */}
              <div className="flex gap-2 mt-2 flex-wrap">
                {item.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-white/20 px-2 py-1 rounded text-white"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">
                <a
                  href={item.live}
                  target="_blank"
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-1 rounded text-sm text-white"
                >
                  Live
                </a>
                <a
                  href={item.github}
                  target="_blank"
                  className="border border-white px-4 py-1 rounded text-sm text-white hover:bg-white hover:text-black transition"
                >
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}