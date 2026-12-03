import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

const footerGroups = [
  {
    title: "Quick Links",
    links: [
      { name: "Home", path: "/" },
      { name: "Learning", path: "/learning" },
      { name: "Books", path: "/books" },
      { name: "About Us", path: "/about" },
    ],
  },
  {
    title: "Learning",
    links: [
      { name: "Mathematics", path: "/learning/mathematics" },
      { name: "Coding", path: "/learning/coding" },
      { name: "Brain Games", path: "/learning/brain-games" },
      { name: "Science", path: "/learning/science" },
    ],
  },
  {
    title: "Parent Resources",
    links: [
      { name: "Parent Dashboard", path: "/dashboard" },
      { name: "Help Center", path: "/help" },
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Contact Us", path: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <Link
              to="/"
              className="flex items-center gap-2 mb-5"
            >
              <GraduationCap
                size={32}
                className="text-blue-400"
              />

              <span className="text-2xl font-bold">
                <span className="text-blue-400">
                  Gleaming
                </span>
                <span className="text-amber-400">
                  Kids
                </span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400">
              Empowering young minds through interactive
              learning, creativity and exciting educational
              adventures.
            </p>

            <p className="mt-4 text-sm font-semibold text-blue-400">
              Little Learners. Big Futures.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold mb-5">
                {group.title}
              </h3>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm hover:text-blue-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} GleamingKids.
            All rights reserved.
          </p>

          <p className="text-sm text-slate-400">
            Designed for curious young minds.
          </p>

        </div>
      </div>
    </footer>
  );
}