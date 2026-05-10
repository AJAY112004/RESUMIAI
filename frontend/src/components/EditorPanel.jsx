import { ChevronDown, User } from "lucide-react";

const InputField = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div className="flex flex-col space-y-1.5">
    <label className="text-[13px] font-medium text-gray-600">{label}</label>
    <input
      type={type}
      value={value || ""}
      onChange={onChange}
      placeholder={placeholder}
      className="px-3.5 py-2.5 text-[15px] text-gray-900 bg-white border border-gray-300 rounded-md shadow-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
    />
  </div>
);

const TextareaField = ({ label, value, onChange, placeholder }) => (
  <div className="flex flex-col space-y-1.5">
    <label className="text-[13px] font-medium text-gray-600">{label}</label>
    <textarea
      value={value || ""}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      className="px-3.5 py-2.5 text-[15px] text-gray-900 bg-white border border-gray-300 rounded-md shadow-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-y min-h-[120px]"
    />
  </div>
);

export default function EditorPanel({ data, updateData, activeSection }) {
  // Mock Collapsible Card UI specifically for Personal Info & Summary as seen in screenshot
  return (
    <main className="w-[42%] bg-white h-[calc(100vh-70px)] overflow-y-auto px-8 py-8">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* PERSONAL INFORMATION CARD */}
        <div className={`border rounded-xl transition-all ${activeSection === "personal" ? "border-blue-200 shadow-sm bg-white" : "border-gray-200 bg-white hover:border-gray-300 cursor-pointer"}`}>
          {/* Card Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100/50">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-blue-500" />
              <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${activeSection === "personal" ? "rotate-180" : ""}`} />
          </div>

          {/* Card Body */}
          {activeSection === "personal" && (
            <div className="px-6 py-6 space-y-5 bg-gray-50/30 rounded-b-xl">
              <InputField 
                label="Full Name" 
                value={data.personal.name} 
                onChange={(e) => updateData("personal", "name", e.target.value)} 
                placeholder="e.g. Alexandra Chen" 
              />
              <InputField 
                label="Professional Title" 
                value={data.personal.title} 
                onChange={(e) => updateData("personal", "title", e.target.value)} 
                placeholder="e.g. Senior Full-Stack Developer" 
              />
              
              <div className="grid grid-cols-2 gap-5">
                <InputField 
                  label="Email" 
                  type="email"
                  value={data.personal.email} 
                  onChange={(e) => updateData("personal", "email", e.target.value)} 
                  placeholder="e.g. alex@example.com" 
                />
                <InputField 
                  label="Phone" 
                  value={data.personal.phone} 
                  onChange={(e) => updateData("personal", "phone", e.target.value)} 
                  placeholder="e.g. +1 (555) 234-5678" 
                />
              </div>

              <div className="grid grid-cols-2 gap-5">
                <InputField 
                  label="Location" 
                  value={data.personal.location} 
                  onChange={(e) => updateData("personal", "location", e.target.value)} 
                  placeholder="e.g. San Francisco, CA" 
                />
                <InputField 
                  label="Website" 
                  value={data.personal.website} 
                  onChange={(e) => updateData("personal", "website", e.target.value)} 
                  placeholder="e.g. alexchen.dev" 
                />
              </div>

              <InputField 
                label="LinkedIn" 
                value={data.personal.linkedin} 
                onChange={(e) => updateData("personal", "linkedin", e.target.value)} 
                placeholder="e.g. linkedin.com/in/alexandrachen" 
              />
            </div>
          )}
        </div>

        {/* PROFESSIONAL SUMMARY CARD */}
        <div className={`border rounded-xl transition-all ${activeSection === "summary" ? "border-blue-200 shadow-sm bg-white" : "border-gray-200 bg-white hover:border-gray-300 cursor-pointer"}`}>
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100/50">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-5 h-5 text-blue-500 rounded bg-blue-50">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-900">Professional Summary</h2>
            </div>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${activeSection === "summary" ? "rotate-180" : ""}`} />
          </div>

          {/* Body */}
          {activeSection === "summary" && (
            <div className="px-6 py-6 bg-gray-50/30 rounded-b-xl">
              <TextareaField
                label="Summary"
                value={data.summary}
                onChange={(e) => updateData("summary", null, e.target.value)}
                placeholder="Passionate full-stack developer..."
              />
            </div>
          )}
        </div>

        {/* Placeholder for other sections to match scrolling feel */}
        {["experience", "education", "skills"].map(sec => (
          <div key={sec} className="border border-gray-200 rounded-xl bg-white hover:border-gray-300 cursor-pointer flex items-center justify-between px-6 py-5">
            <h2 className="text-lg font-semibold text-gray-900 capitalize">{sec}</h2>
            <ChevronDown className="w-5 h-5 text-gray-400" />
          </div>
        ))}

      </div>
    </main>
  );
}
