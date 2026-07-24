import { useState } from "react";
import { FiExternalLink, FiGithub } from "react-icons/fi";

// Replace with your own projects. "category" powers the filter tabs.
const workItems = [
  {
    name: "Smart IoT Dashboard",
    category: "IoT",
    description:
      "Real-time sensor dashboard streaming temperature and humidity data from an ESP32 to a web UI.",
    tech: ["ESP32", "MQTT", "React"],
    liveLink: "#",
    gitHub: "#",
  },
  {
    name: "Line-Following Robot",
    category: "Embedded",
    description:
      "PID-controlled autonomous robot built on an ATmega328 with IR sensor array.",
    tech: ["C", "ATmega328", "PID"],
    liveLink: "#",
    gitHub: "#",
  },
  {
    name: "Portfolio Website",
    category: "Web",
    description:
      "This portfolio: a responsive React and Tailwind site with animated sections.",
    tech: ["React", "Tailwind", "Framer Motion"],
    liveLink: "#",
    gitHub: "#",
  },
];

const categories = ["All", ...new Set(workItems.map((w) => w.category))];

/**
 * Work
 * A filterable project grid — a different interaction pattern from a plain
 * static grid: tabs let visitors narrow down by category.
 */
const Work = () => {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? workItems
      : workItems.filter((item) => item.category === filter);

  return (
    <section
      id="work"
      className="py-20 px-6 bg-linear-to-r from-[#01191d] to-[#022c2b]"
    >
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2 text-gray-200">
          My <span className="text-teal-400">Work</span>
        </h2>
        <p className="text-gray-500 text-center mb-10 max-w-xl mx-auto">
          A selection of embedded, IoT, and web projects I've built.
        </p>

        {/* Filter tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 text-sm rounded-full border transition-colors ${
                filter === cat
                  ? "bg-teal-500 border-teal-500 text-white"
                  : "border-white/15 text-gray-400 hover:border-teal-500 hover:text-teal-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((item) => (
            <div
              key={item.name}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-teal-500 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block mb-3 px-3 py-1 text-xs rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={item.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-teal-500 hover:bg-teal-600 text-white text-sm transition-colors"
                >
                  <FiExternalLink size={14} /> Live
                </a>
                <a
                  href={item.gitHub}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-white/20 text-gray-300 hover:bg-white/10 text-sm transition-colors"
                >
                  <FiGithub size={14} /> Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
