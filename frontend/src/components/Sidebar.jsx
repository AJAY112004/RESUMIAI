import { GripVertical, Eye, LayoutTemplate } from "lucide-react";

export const SECTIONS = [
  { id: "personal", label: "Personal Information", icon: "user" },
  { id: "summary", label: "Professional Summary", icon: "file-text" },
  { id: "experience", label: "Work Experience", icon: "briefcase" },
  { id: "education", label: "Education", icon: "graduation-cap" },
  { id: "skills", label: "Skills", icon: "wrench" },
  { id: "projects", label: "Projects", icon: "folder-git-2" },
  { id: "languages", label: "Languages", icon: "languages" },
  { id: "certifications", label: "Certifications", icon: "award" },
  { id: "interests", label: "Interests", icon: "heart" },
];

export default function Sidebar({ activeSection, setActiveSection }) {
  return (
    <aside className="w-[18%] min-w-[240px] bg-[#f8fafc] border-r border-gray-200 flex flex-col h-[calc(100vh-70px)] overflow-y-auto">
      {/* Sections Header */}
      <div className="p-5 pb-2">
        <h3 className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Sections</h3>
      </div>

      {/* Section Items */}
      <nav className="flex-1 px-3 space-y-1">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <div
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center justify-between px-3 py-3 text-sm font-medium transition-all rounded-lg cursor-pointer select-none group
                ${isActive ? "bg-white text-gray-900 shadow-sm border border-gray-200" : "text-gray-600 hover:bg-gray-100/80 border border-transparent"}
              `}
            >
              <div className="flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-gray-400 opacity-50 cursor-grab group-hover:opacity-100" />
                {section.label}
              </div>
              <Eye className={`w-4 h-4 ${isActive ? "text-blue-500" : "text-gray-400"}`} />
            </div>
          );
        })}
      </nav>

      {/* Templates Area */}
      <div className="p-5 mt-auto border-t border-gray-200 bg-gray-50/50">
        <h3 className="flex items-center gap-2 mb-4 text-xs font-semibold tracking-wider text-gray-500 uppercase">
          <LayoutTemplate className="w-4 h-4" /> Templates
        </h3>
        <div className="space-y-3">
          {/* Modern Template - Inactive */}
          <div className="p-4 transition-colors bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
            <h4 className="font-semibold text-gray-800 text-[15px]">Modern</h4>
            <p className="text-xs text-gray-500 mt-0.5">Two-column sidebar</p>
          </div>

          {/* Classic Template - Active */}
          <div className="p-4 bg-blue-50/50 border-2 border-blue-200 rounded-lg cursor-pointer shadow-[0_0_0_1px_rgba(59,130,246,0.1)]">
            <h4 className="font-semibold text-blue-700 text-[15px]">Classic</h4>
            <p className="text-xs text-blue-600/70 mt-0.5">Single column, ATS-friendly</p>
          </div>
        </div>
      </div>
    </aside>
  );
}