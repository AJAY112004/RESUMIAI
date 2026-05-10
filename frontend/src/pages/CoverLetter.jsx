import React, { useState } from 'react';
import '../style/Home.css';
import Header from '../components/header';
import '../style/CoverLetter.css';
import jsPDF from 'jspdf';

function CoverLetter() {
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [file, setFile] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!jobTitle || !companyName || !jobDescription) {
      alert("Please fill in all required fields (*).");
      return;
    }

    setIsGenerating(true);

    // Simulate AI generation delay
    setTimeout(() => {
      const doc = new jsPDF();
      
      const date = new Date().toLocaleDateString();
      
      const coverLetterText = `
${date}

Hiring Manager
${companyName}

Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With a proven track record in the industry and a deep alignment with your company's goals, I am confident in my ability to make an immediate impact on your team.

Based on the job description you provided: 
"${jobDescription.substring(0, 100)}${jobDescription.length > 100 ? '...' : ''}"

I have developed my skills specifically to excel in these areas. My attached CV further details my experience, technical proficiency, and past accomplishments that directly translate to success in this role. 

Thank you for considering my application. I look forward to the possibility of discussing this exciting opportunity with you.

Sincerely,

[Your Name]
      `;

      // Split text to fit PDF width
      const lines = doc.splitTextToSize(coverLetterText.trim(), 170);
      
      doc.setFontSize(11);
      doc.text(lines, 20, 30);
      
      doc.save(`Cover_Letter_${companyName.replace(/\s+/g, '_')}.pdf`);
      
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <>
      <Header />
      <div className="home-container">
        <div class="p-3 bg-blue-100 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-text w-8 h-8 text-blue-600">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
            <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
            <path d="M10 9H8"></path><path d="M16 13H8"></path>
            <path d="M16 17H8"></path></svg></div>
            <h2>Generate Motivation Letter</h2>
            <h4>AI-powered personalized cover letter based on your CV</h4>
            <div className='input'>
              <h5>Upload Your CV (PDF)</h5>
              <input type="file" accept=".pdf .docx" onChange={(e) => setFile(e.target.files[0])} />
            </div>
            <div className='title'>
              <h5>Job Title *</h5>
              <input type="text" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="Enter the job title" />
            </div>
            <div className='company'>
              <h5>Company Name *</h5>
              <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Enter the company name" />
            </div>
            <div className='description'>
              <h5>Job Description *</h5>
              <textarea value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} placeholder="Enter the job description" />
            </div>
            <button 
              className='generate' 
              onClick={handleGenerate}
              disabled={isGenerating}
              style={{ opacity: isGenerating ? 0.7 : 1, cursor: isGenerating ? 'not-allowed' : 'pointer' }}
            >
              {isGenerating ? "Generating..." : "Generate & Direct Download"}
            </button>
      </div>
    </>
  );
}

export default CoverLetter;