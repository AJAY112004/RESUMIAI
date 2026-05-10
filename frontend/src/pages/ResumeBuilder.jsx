import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import EditorPanel from "../components/EditorPanel";
import ResumePreview from "../components/ResumePreview";

export default function ResumeBuilder() {
  const [activeSection, setActiveSection] = useState("personal");
  
  // Default structure matching our inputs
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) return JSON.parse(saved);
    return {
      personal: {
        name: "",
        title: "",
        email: "",
        phone: "",
        location: "",
        website: "",
        linkedin: "",
      },
      summary: "",
      experience: [],
      education: [],
      skills: [],
    };
  });

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  const updateData = (section, field, value) => {
    setResumeData((prev) => {
      if (field === null) {
        // Direct update (e.g. summary is just a string)
        return { ...prev, [section]: value };
      }
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      };
    });
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white">
      {/* Top Navigation */}
      <Navbar />

      {/* Main 3-Pane Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* 1. Sidebar (18%) */}
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        
        {/* 2. Editor Panel (42%) */}
        <EditorPanel data={resumeData} updateData={updateData} activeSection={activeSection} />

        {/* 3. Live Preview Panel (40%) */}
        <ResumePreview data={resumeData} />
      </div>
    </div>
  );
}