import '../style/Home.css';
import { FiUpload } from "react-icons/fi";
import { Target, TrendingUp } from "lucide-react";
import Header from '../components/header';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Selected file:", file.name);
      navigate('/CVAnalysisResults');
    }
  };

  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">

          <span className="badge">
            Free AI Resume Checker & ATS Scanner
          </span>

          <h1>
            Free Resume Checker & CV <br />
            <span>Scanner</span>
          </h1>

          <p>
            Get instant resume analysis with our free AI-powered ATS
            resume checker. Improve your CV score, optimize for
            applicant tracking systems, and increase your interview
            chances - no signup required.
          </p>

          <div className="hero-buttons">
            <label className="primary-btn file-btn">
              Check My Resume Free
              <input
                type="file"
                id="resumeUpload"
                hidden
                onChange={handleResumeUpload}
              />
            </label>
          </div>

        </div>
      </section>

      <section className="process">
        <div className="process-container">

          <span className="badge">
            Free ATS Resume Analysis Process
          </span>

          <h2>How Our Free Resume Checker Works</h2>

          <p>
            Our AI-powered resume scanner analyzes your CV like top ATS systems and recruiters
          </p>

        </div>
      </section>

      {/* CARDS */}
      <div className="cards">

        <div className="card">
          <div className="icon"><FiUpload /></div>
          <h2>1. Upload Your Resume</h2>
          <p>
            Upload your resume in PDF, DOCX, or TXT format.
            Our resume checker works with all formats.
          </p>
        </div>

        <div className="card">
          <div className="icon"><Target /></div>
          <h2>2. ATS Compatibility Analysis</h2>
          <p>
            Our AI scanner checks your CV for ATS compatibility,
            keyword optimization, and formatting issues.
          </p>
        </div>

        <div className="card">
          <div className="icon"><TrendingUp /></div>
          <h2>3. Get Your Resume Score</h2>
          <p>
            Receive detailed feedback with your resume score
            and actionable tips to improve your CV.
          </p>
        </div>

      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          AI-powered CV analysis and feedback to help you land your dream job.
        </p>
        <p>
          © 2026 AI Resume Checker. All rights reserved.
        </p>
      </footer>
    </>
  );
}

export default Home;