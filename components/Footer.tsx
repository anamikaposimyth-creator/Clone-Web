
import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github, Instagram, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
      ]
    },
    {
      title: "Services",
      links: [
        { name: "AI Advisory", path: "/services" },
        { name: "Digital Engineering", path: "/services" },
        { name: "Data Science", path: "/services" },
        { name: "Cybersecurity", path: "/services" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "Careers", path: "/about" },
        { name: "Privacy Policy", path: "/" },
        { name: "Terms of Use", path: "/" },
        { name: "Cookie Policy", path: "/" },
      ]
    }
  ];

  return (
    <footer className="bg-white border-t border-slate-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-indigo-600">
              NEX<span className="text-slate-900">GEN</span>
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed max-w-xs">
              Next-generation business consultancy architecting digital futures for the world's most ambitious organizations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-slate-50 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((col, idx) => (
            <div key={idx} className="space-y-6">
              <h4 className="text-slate-900 font-bold uppercase tracking-widest text-xs">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link, lidx) => (
                  <li key={lidx}>
                    <Link to={link.path} className="text-slate-600 text-sm hover:text-indigo-600 transition-colors flex items-center group">
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-400">
          <p>© {currentYear} NexGen Digital Solutions LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Systems Operational
            </div>
            <p>Made with Passion in SF</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
