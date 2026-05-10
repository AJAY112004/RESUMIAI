import { Minus, Plus, Maximize2 } from "lucide-react";

export default function ResumePreview({ data }) {
  return (
    <aside className="w-[40%] bg-slate-100 h-[calc(100vh-70px)] border-l border-gray-200 flex flex-col relative">
      
      {/* Top Toolbar */}
      <div className="flex items-center justify-center gap-4 py-3 bg-white border-b border-gray-200">
        <button className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors rounded-md hover:bg-gray-100">
          <Minus className="w-4 h-4" />
        </button>
        <span className="text-sm font-medium text-gray-600">85%</span>
        <button className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors rounded-md hover:bg-gray-100">
          <Plus className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-gray-300 mx-1"></div>
        <button className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors rounded-md hover:bg-gray-100">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* A4 Paper Canvas */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-8 flex justify-center">
        {/* The Paper */}
        <div 
          className="bg-white shadow-xl max-w-[800px] w-full min-h-[1100px] p-10 flex flex-col"
          style={{ transform: "scale(0.85)", transformOrigin: "top center", marginBottom: "-15%" }}
        >
          {/* Resume Header */}
          <div className="border-b-2 border-purple-800 pb-4 mb-4">
            <h1 className="text-3xl font-serif text-gray-900 tracking-tight">
              {data.personal.name || "Alexandra Chen"}
            </h1>
            <p className="text-lg text-purple-800 font-medium mt-1">
              {data.personal.title || "Senior Full-Stack Developer"}
            </p>
            
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-600">
              {data.personal.email && <span>{data.personal.email}</span>}
              {data.personal.phone && <span>{data.personal.phone}</span>}
              {data.personal.location && <span>{data.personal.location}</span>}
              {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
              {data.personal.website && <span>{data.personal.website}</span>}
            </div>
          </div>

          {/* Professional Summary */}
          {(data.summary || "Passionate full-stack developer with 5+ years of experience in building scalable web applications. Strong focus on modern JavaScript frameworks and cloud architecture.") && (
            <div className="mb-6">
              <h2 className="text-sm font-bold text-purple-800 uppercase tracking-widest mb-2 border-b border-gray-200 pb-1">
                Professional Summary
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {data.summary || "Passionate full-stack developer with 5+ years of experience in building scalable web applications. Strong focus on modern JavaScript frameworks and cloud architecture."}
              </p>
            </div>
          )}

          {/* Dummy sections for layout completeness */}
          <div className="mb-6">
            <h2 className="text-sm font-bold text-purple-800 uppercase tracking-widest mb-2 border-b border-gray-200 pb-1">
              Experience
            </h2>
            <div className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-gray-900">Senior Frontend Engineer</h3>
                <span className="text-sm text-gray-500">2021 - Present</span>
              </div>
              <p className="text-sm text-purple-800 font-medium">Tech Innovations Inc.</p>
              <ul className="list-disc list-outside ml-4 mt-2 text-sm text-gray-700 space-y-1">
                <li>Led a team of 4 developers to rebuild the core SaaS platform.</li>
                <li>Improved performance by 40% through lazy loading and code splitting.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </aside>
  );
}
