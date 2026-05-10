import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ThumbsUp, Info, CheckSquare } from 'lucide-react';
import Navbar from '../components/Navbar'; // We'll reuse the Navbar

export default function CVAnalysisResults() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data mapping (will be replaced by actual backend fetch)
  const analysisData = {
    overall_score: 85,
    score_breakdown: [
      { label: "Format & Structure", score: 75, max: 100, color: "bg-yellow-400" },
      { label: "Content Quality", score: 85, max: 100, color: "bg-blue-600" },
      { label: "ATS Compatibility", score: 90, max: 100, color: "bg-blue-600" },
      { label: "Keyword Optimization", score: 88, max: 100, color: "bg-blue-600" },
      { label: "Industry Alignment", score: 87, max: 100, color: "bg-blue-600" },
    ],
    strengths: [
      "Strong technical skills listed in clear categories.",
      "Relevant internship and project experience demonstrating practical application of skills.",
      "Good use of keywords relevant to software development, web development, and data science.",
      "Variety of certifications showcasing continuous learning.",
      "Clear and concise summary that effectively highlights key qualifications.",
      "Good inclusion of GitHub and LinkedIn links."
    ],
    missing_keywords: [
      "Agile Methodologies (if applicable)",
      "Specific Frameworks (e.g., React, Angular, Vue.js if used in web development)",
      "Cloud Platforms (e.g., AWS, Azure, GCP if used)",
      "Database Management Systems (beyond DBMS concept, e.g., PostgreSQL, MySQL)",
      "Version Control (beyond Git/GitHub, if other tools were used)",
      "CI/CD (if applicable)"
    ],
    recommendations: [
      {
        title: "Quantify Achievements",
        desc: "Where possible, quantify achievements in your experience and projects. For example, 'Improved website UI/UX leading to a X% increase in user engagement' or 'Optimized mobile responsiveness, reducing load times by Y%'."
      },
      {
        title: "Tailor Summary to Target Roles",
        desc: "The summary is good, but consider tailoring it slightly for each specific job application to highlight the most relevant skills and experiences."
      },
      {
        title: "Strengthen Project Descriptions",
        desc: "For projects, explicitly mention the technologies used and the impact or outcome of the project. For example, for the AI-Powered Legal Assistant, specify the NLP libraries used more prominently."
      }
    ],
    general_advice: [
      {
        title: "CV Structure",
        desc: "The current structure is logical and follows a standard CV format: Contact Information, Summary, Education, Technical Skills, Experience/Internships, Certifications, Projects, and Achievements. For early-career professionals, placing 'Summary' or 'Objective' first is generally effective. Following with 'Skills' and then 'Experience' and 'Education' is also a strong approach. Ensure the most relevant sections are easily discoverable."
      },
      {
        title: "Industry Tips",
        desc: "For the software development and IT industry, it's crucial to highlight practical application of skills. Quantifying achievements in your experience and project sections (e.g., 'reduced load time by X%', 'improved efficiency by Y%') is highly valued. Tailoring your summary and highlighting specific technologies used in projects and internships will increase relevance for recruiters. Consider adding a 'Technical Skills' section early on, which you have done effectively. Since you are targeting entry-level IT roles, ensure your certifications and any exposure to industry-standard practices (like SDLC, STLC, or Agile if applicable) are prominent."
      }
    ]
  };

  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (analysisData.overall_score / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Page Header */}
        <div className="mb-6">
          <Link to="/upload" className="inline-flex items-center text-blue-600 font-medium text-sm hover:underline mb-3">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Upload
          </Link>
          <div className="flex items-center gap-3">
            <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">Step 2 of 2</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">CV Analysis Results</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR */}
          <div className="w-full lg:w-[320px] shrink-0 space-y-6">
            
            {/* Overall Score Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Overall Score</h2>
              <div className="flex justify-center mb-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#e5e7eb" strokeWidth="12" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#2563eb"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">{analysisData.overall_score}</span>
                  </div>
                </div>
              </div>
              <p className="text-center text-sm text-gray-500">Your CV is good, but has room for improvement</p>
            </div>

            {/* Score Breakdown Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Score Breakdown</h3>
              <div className="space-y-4">
                {analysisData.score_breakdown.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-600">{item.label}</span>
                      <span className="font-medium text-gray-900">{item.score}/{item.max}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className={`h-1.5 rounded-full ${item.color}`} 
                        style={{ width: `${(item.score / item.max) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Strengths Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Key Strengths</h3>
              <ul className="space-y-3">
                {analysisData.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ThumbsUp className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-600 leading-relaxed">{strength}</span>
                  </li>
                ))}
              </ul>
              
              {/* Buy Me A Coffee Button */}
              <div className="mt-8 flex justify-center">
                <button className="bg-[#FFDD00] hover:bg-[#ffea00] transition-colors text-black font-semibold rounded-lg px-6 py-2.5 flex items-center gap-2 shadow-sm border border-yellow-400">
                  ☕ Buy me a coffee
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT MAIN PANEL */}
          <div className="flex-1 space-y-6">
            
            {/* Tabs */}
            <div className="bg-white border border-gray-200 rounded-xl p-1 flex">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`flex-1 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'overview' ? 'bg-blue-50/50 text-blue-600 shadow-sm border border-blue-100' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('improvements')}
                className={`flex-1 py-3 text-sm font-medium rounded-lg transition-colors ${activeTab === 'improvements' ? 'bg-blue-50/50 text-blue-600 shadow-sm border border-blue-100' : 'text-gray-500 hover:text-gray-900'}`}
              >
                Improvements
              </button>
            </div>

            {/* Missing Keywords */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-bold text-gray-900">Missing Keywords</h2>
                <Info className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex flex-wrap gap-2">
                {analysisData.missing_keywords.map((keyword, idx) => (
                  <span key={idx} className="bg-gray-100 border border-gray-200 text-gray-700 text-[13px] font-medium px-3 py-1.5 rounded-full">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* Top Recommendations */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 pb-2">
                <h2 className="text-xl font-bold text-gray-900">Top Recommendations</h2>
              </div>
              <div className="p-6 pt-2 space-y-4">
                {analysisData.recommendations.map((rec, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-xl p-5 bg-gray-50/30">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-2 shrink-0"></div>
                      <div>
                        <h3 className="text-[15px] font-bold text-gray-900 mb-1">{rec.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{rec.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* General Advice */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-6 pb-2">
                <h2 className="text-xl font-bold text-gray-900">General Advice</h2>
              </div>
              <div className="p-6 pt-2 space-y-4">
                {analysisData.general_advice.map((adv, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-xl p-5 bg-gray-50/30">
                    <div className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                      <div>
                        <h3 className="text-[15px] font-bold text-gray-900 mb-1">{adv.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{adv.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Download ATS-Friendly CV */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm text-center">
              <h2 className="text-xl font-bold text-gray-900 mb-6 text-left">Get your ATS-Friendly CV (FREE Docx)</h2>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg transition-colors shadow-sm">
                Download now
              </button>
              <p className="text-xs text-gray-500 mt-4 leading-relaxed max-w-2xl mx-auto">
                Download a free, ATS-friendly CV in .docx format. It's easy to edit, customize, and update anytime—perfect for tailoring your resume to every job you apply for.
              </p>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}