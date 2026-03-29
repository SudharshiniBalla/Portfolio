import { motion } from "framer-motion";

import petshop from "../assets/petshop.png";
import cms from "../assets/cms.png";
import weather from "../assets/weather.png";

const projects = [
  {
    title: "Pet Shop Management System",
    desc: "Java GUI app with CRUD operations for managing pet products.",
    github: "#",
    demo: "#",
    image: petshop,
  },
  {
    title: "Content Management System",
    desc: "Full-stack MERN app to manage books & podcasts.",
    github: "#",
    demo: "#",
    image: cms,
  },
  {
    title: "Weather Forecast App",
    desc: "Python app using APIs for real-time weather data.",
    github: "#",
    demo: "#",
    image: weather,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 px-6 text-black dark:text-white"
    >
      {/* Title */}
      <h2 className="text-5xl font-bold mb-16 text-center">
        Projects
      </h2>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="rounded-3xl overflow-hidden 
                       backdrop-blur-xl 
                       bg-white/10 dark:bg-white/5 
                       border border-white/20 
                       shadow-[0_0_25px_rgba(59,130,246,0.15)]
                       hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
                       transition duration-300"
          >
            {/* 🖼️ Image */}
            <div className="h-48 overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover 
                           transition duration-500 
                           group-hover:scale-110"
              />
            </div>

            {/* 📄 Content */}
            <div className="p-6 text-left">
              <h3 className="text-xl font-semibold mb-2">
                {p.title}
              </h3>

              <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                {p.desc}
              </p>

              {/* 🔗 Buttons */}
              <div className="flex gap-3">

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-sm 
                             backdrop-blur-md 
                             bg-white/20 dark:bg-white/10 
                             border border-white/20 
                             hover:bg-white/30 transition"
                >
                  GitHub
                </a>

                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-sm 
                             bg-blue-500 text-white 
                             hover:bg-blue-600 transition"
                >
                  Live Demo
                </a>

              </div>
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}