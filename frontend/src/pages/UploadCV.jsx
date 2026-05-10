import '../style/Home.css';
import Header from '../components/header';
import { FiUpload, FiAlertCircle, FiLoader } from "react-icons/fi";
import { useState, useEffect } from "react";


function Uploadcv() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setError(""); // Clear previous errors

    if (!selectedFile) {
      setFile(null);
      return;
    }

    // Validate file type
    const validMimeTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!validMimeTypes.includes(selectedFile.type)) {
      setError(`Invalid file type: ${selectedFile.type}. Please upload a PDF or DOCX file.`);
      setFile(null);
      return;
    }

    // Validate file size (5MB limit)
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    if (selectedFile.size > MAX_SIZE) {
      setError(
        `File size (${(selectedFile.size / 1024 / 1024).toFixed(2)}MB) exceeds 5MB limit. Please upload a smaller file.`
      );
      setFile(null);
      return;
    }

    // File is valid
    setFile(selectedFile);
    if (import.meta.env.DEV) {
      console.log(`File selected: ${selectedFile.name} (${(selectedFile.size / 1024).toFixed(2)}KB)`);
    }
  };

  const handleUpload = async () => {
    setError("");



    if (!file) {
      setError("Please upload a CV file");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter a job description");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      if (import.meta.env.DEV) {
        console.log("Starting resume analysis...");
      }

      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      const data = {
        match_score: Math.floor(Math.random() * 41) + 60,
        keywords: ["React", "JavaScript", "Frontend", "UI/UX", "Responsive Design"],
        missing_skills: ["Python", "Django", "SQL"]
      };

      if (import.meta.env.DEV) {
        console.log("Analysis completed:", {
          match_score: data.match_score,
          skills_found: data.keywords?.length || 0,
          missing_skills: data.missing_skills?.length || 0,
        });
      }

      setResult(data);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(
        err.message || "Failed to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setJobDescription("");
    setResult(null);
    setError("");
  };

  return (
    <>
      <Header />



      <div className='main_containner'>
        <h1>Upload Your CV</h1>
        <h3>Analyze your CV against a job description</h3>
      </div>

      <div className='fileupload'>
        {/* FILE INPUT */}
        <label className='fileupload-label'>
          <FiUpload />
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            disabled={loading}
          />
        </label>

        {/* FILE NAME DISPLAY */}
        {file ? (
          <p style={{ color: "var(--primary)", marginTop: "16px", fontWeight: "500" }}>
            ✓ {file.name} ({(file.size / 1024).toFixed(2)} KB)
          </p>
        ) : (
          <p style={{ color: "var(--text-muted)", marginTop: "16px" }}>
            Drag and drop or click to upload PDF/DOCX (Max 5MB)
          </p>
        )}

        {/* JOB DESCRIPTION INPUT */}
        <textarea
          placeholder="Paste Job Description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={5}
          disabled={loading}
          style={{ marginTop: "15px" }}
        />

        {/* BUTTON */}
        <button
          onClick={handleUpload}
          className='upload-btn'
          disabled={loading || !file || !jobDescription.trim()}
          style={{
            marginTop: "15px",
            opacity: loading || !file || !jobDescription.trim() ? 0.6 : 1,
            cursor: loading || !file || !jobDescription.trim() ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          {loading ? (
            <>
              <FiLoader size={18} style={{ animation: "spin 1s linear infinite" }} />
              <span>Analyzing... Please wait</span>
            </>
          ) : (
            <span>🚀 Analyze CV</span>
          )}
        </button>

        {/* LOADING ANIMATION CSS */}
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>

        {/* ERROR */}
        {error && (
          <div style={{
            marginTop: "15px",
            padding: "12px",
            backgroundColor: "#f8d7da",
            color: "#721c24",
            borderRadius: "4px",
            display: "flex",
            gap: "10px",
            alignItems: "center"
          }}>
            <FiAlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}



      </div>

      {/* RESULTS */}
      {result && (
        <div className="results" style={{
          marginTop: "40px",
          padding: "40px",
          backgroundColor: "var(--surface-color)",
          borderRadius: "var(--border-radius)",
          maxWidth: "800px",
          margin: "40px auto 60px",
          boxShadow: "var(--shadow-md)",
          border: "1px solid var(--border-color)"
        }}>
          <h2 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "30px", textAlign: "center", color: "var(--text-main)" }}>
            Analysis Results
          </h2>

          {/* MATCH SCORE */}
          <div style={{
            textAlign: "center",
            marginBottom: "40px",
            padding: "30px",
            backgroundColor: "#EFF6FF",
            borderRadius: "var(--border-radius)",
            border: "1px solid #BFDBFE"
          }}>
            <h2 style={{ color: "var(--primary)", fontSize: "56px", fontWeight: "800", margin: "0" }}>
              {result.match_score}%
            </h2>
            <p style={{ color: "var(--text-main)", fontSize: "18px", fontWeight: "500", marginTop: "10px" }}>
              {result.match_score >= 80 ? "🎯 Excellent Match!" : result.match_score >= 60 ? "👍 Good Match" : "📈 Room for Improvement"}
            </p>
          </div>

          {/* KEYWORDS */}
          {result.keywords && result.keywords.length > 0 && (
            <div style={{ marginBottom: "30px" }}>
              <h3 style={{ color: "var(--text-main)", marginBottom: "16px", fontSize: "18px" }}>📝 Extracted Keywords</h3>
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}>
                {result.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    style={{
                      backgroundColor: "#F1F5F9",
                      color: "var(--text-main)",
                      padding: "8px 16px",
                      borderRadius: "24px",
                      fontSize: "14px",
                      fontWeight: "500",
                      border: "1px solid var(--border-color)"
                    }}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* MISSING SKILLS */}
          <div style={{ marginBottom: "40px" }}>
            <h3 style={{ color: "var(--text-main)", marginBottom: "16px", fontSize: "18px" }}>
              ⚠️ Missing Skills ({result.missing_skills.length})
            </h3>
            {result.missing_skills.length > 0 ? (
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}>
                {result.missing_skills.map((skill, index) => (
                  <span
                    key={index}
                    style={{
                      backgroundColor: "#FEF2F2",
                      color: "#991B1B",
                      padding: "8px 16px",
                      borderRadius: "24px",
                      fontSize: "14px",
                      fontWeight: "500",
                      border: "1px solid #FECACA"
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p style={{ color: "#166534", fontWeight: "600", padding: "12px", backgroundColor: "#DCFCE7", borderRadius: "8px" }}>
                ✓ No missing skills found!
              </p>
            )}
          </div>

          {/* RESET BUTTON */}
          <button
            onClick={handleReset}
            style={{
              width: "100%",
              padding: "16px",
              backgroundColor: "var(--surface-color)",
              color: "var(--text-main)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--border-radius)",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "600",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "var(--bg-color)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "var(--surface-color)";
            }}
          >
            ↺ Analyze Another CV
          </button>
        </div>
      )}

      <div className='detiles'>
        <h2>What happens next?</h2>
        <ul>
          <li>AI analyzes resume vs job description</li>
          <li>Returns match score and skill gaps</li>
          <li>Helps optimize resume for ATS</li>
        </ul>
      </div>
    </>
  );
}

export default Uploadcv;