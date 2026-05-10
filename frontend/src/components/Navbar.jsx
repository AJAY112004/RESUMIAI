import { Link, useLocation } from "react-router-dom";
import { CheckSquare, Download, RotateCcw, Upload, Save } from "lucide-react";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Upload CV", path: "/upload" },
    { name: "Career Blog", path: "/blog" },
    { name: "Cover Letter", path: "/cover-letter" },
    { name: "Resume Builder", path: "/builder" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between h-[70px] px-6 bg-white border-b border-gray-200 shadow-sm">
      {/* LEFT: Logo & Brand */}
      <div className="flex items-center gap-2 cursor-pointer">
        <CheckSquare className="w-8 h-8 text-blue-500" />
        <span className="text-xl font-bold tracking-tight text-gray-900">CVReviewer</span>
      </div>

      {/* CENTER: Navigation Links */}
      <div className="hidden md:flex items-center space-x-1">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path || (link.path === "/builder" && location.pathname.includes("builder"));
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`px-4 py-2 text-[15px] font-medium transition-colors border-b-2 ${
                isActive
                  ? "text-gray-900 border-gray-400"
                  : "text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-200"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/* RIGHT: Action Buttons */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 transition-colors rounded-md hover:bg-gray-100">
          <Upload className="w-4 h-4" /> Import
        </button>
        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 transition-colors rounded-md hover:bg-gray-100">
          <Save className="w-4 h-4" /> Backup
        </button>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white transition-colors bg-blue-600 rounded-md shadow-sm hover:bg-blue-700">
          <Download className="w-4 h-4" /> Download PDF
        </button>
        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 transition-colors rounded-md hover:bg-gray-100">
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
      </div>
    </nav>
  );
}
