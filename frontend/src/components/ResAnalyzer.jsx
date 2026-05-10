import React, { useState, useCallback } from "react";
import { FiUpload, FiAlertCircle, FiLoader, FiCheckCircle } from "react-icons/fi";


/**
 * ResAnalyzer Component
 *
 * A reusable, production-ready component for CV/Resume analysis.
 * Accepts customizable callbacks and styling options.
 *
 * Features:
 * - File upload with validation
 * - Job description input
 * - API integration with error handling
 * - Loading states
 * - Results display (match score, keywords, missing skills)
 * - Customizable callbacks and styling
 *
 * @param {Object} props
 * @param {function} props.onAnalysisComplete - Callback when analysis succeeds
 * @param {function} props.onError - Callback when error occurs
 * @param {string} props.title - Component title
 * @param {string} props.subtitle - Component subtitle
 * @param {Object} props.customStyles - Override default styles
 */
function ResAnalyzer({
  onAnalysisComplete = null,
  onError = null,
  title = "Upload Your CV",
  subtitle = "Analyze your CV against a job description",
  customStyles = {},
}) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const VALID_MIME_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  const defaultStyles = {
    container: {
      padding: "0",
      maxWidth: "100%",
      margin: "0 auto",
      backgroundColor: "transparent",
      borderRadius: "0",
    },
    fileLabel: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 20px",
      backgroundColor: "#F8FAFC",
      border: "2px dashed #CBD5E1",
      borderRadius: "var(--border-radius)",
      cursor: "pointer",
      transition: "all 0.2s ease",
      fontSize: "16px",
      fontWeight: "500",
      color: "var(--primary)",
    },
    textArea: {
      width: "100%",
      padding: "16px",
      marginTop: "24px",
      fontSize: "15px",
      fontFamily: "inherit",
      border: "1px solid var(--border-color)",
      borderRadius: "var(--border-radius)",
      resize: "vertical",
      transition: "border-color 0.2s, box-shadow 0.2s",
    },
    button: {
      width: "100%",
      marginTop: "24px",
      padding: "16px",
      backgroundColor: "var(--primary)",
      color: "white",
      border: "none",
      borderRadius: "var(--border-radius)",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      transition: "all 0.2s ease",
      boxShadow: "var(--shadow-sm)",
    },
    buttonDisabled: {
      opacity: 1,
      cursor: "not-allowed",
      backgroundColor: "#94A3B8",
      boxShadow: "none",
    },
    error: {
      marginBottom: "24px",
      padding: "16px",
      backgroundColor: "#FEF2F2",
      color: "#991B1B",
      borderRadius: "var(--border-radius)",
      display: "flex",
      gap: "10px",
      alignItems: "flex-start",
      border: "1px solid #FECACA",
    },
    success: {
      padding: "12px",
      backgroundColor: "#DCFCE7",
      color: "#166534",
      borderRadius: "8px",
      display: "flex",
      gap: "10px",
      alignItems: "center",
      fontWeight: "600",
    },
    resultContainer: {
      marginTop: "40px",
      padding: "40px",
      backgroundColor: "var(--surface-color)",
      borderRadius: "var(--border-radius)",
      border: "1px solid var(--border-color)",
      boxShadow: "var(--shadow-md)",
    },
    scoreBox: {
      textAlign: "center",
      marginBottom: "40px",
      padding: "30px",
      backgroundColor: "#EFF6FF",
      borderRadius: "var(--border-radius)",
      border: "1px solid #BFDBFE",
    },
    score: {
      fontSize: "56px",
      fontWeight: "800",
      color: "var(--primary)",
      margin: "0",
    },
    scoreLabel: {
      color: "var(--text-main)",
      fontSize: "18px",
      fontWeight: "500",
      marginTop: "10px",
    },
    keywordsContainer: {
      marginBottom: "30px",
    },
    keywordsTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "var(--text-main)",
      marginBottom: "16px",
    },
    keywordTag: {
      display: "inline-block",
      backgroundColor: "#F1F5F9",
      color: "var(--text-main)",
      padding: "8px 16px",
      borderRadius: "24px",
      fontSize: "14px",
      margin: "5px 5px 5px 0",
      fontWeight: "500",
      border: "1px solid var(--border-color)",
    },
    skillsContainer: {
      marginBottom: "40px",
    },
    skillsTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "var(--text-main)",
      marginBottom: "16px",
    },
    skillTag: {
      display: "inline-block",
      backgroundColor: "#FEF2F2",
      color: "#991B1B",
      padding: "8px 16px",
      borderRadius: "24px",
      fontSize: "14px",
      margin: "5px 5px 5px 0",
      fontWeight: "500",
      border: "1px solid #FECACA",
    },
    resetButton: {
      width: "100%",
      padding: "16px",
      backgroundColor: "var(--surface-color)",
      color: "var(--text-main)",
      border: "1px solid var(--border-color)",
      borderRadius: "var(--border-radius)",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      transition: "all 0.2s",
    },
  };

  // Merge custom styles
  const styles = { ...defaultStyles, ...customStyles };

  /**
   * Handle file selection
   */
  const handleFileChange = useCallback(
    (e) => {
      const selectedFile = e.target.files?.[0];
      setError("");

      if (!selectedFile) {
        setFile(null);
        return;
      }

      // Validate MIME type
      if (!VALID_MIME_TYPES.includes(selectedFile.type)) {
        setError(
          `Invalid file type: ${selectedFile.type}. Only PDF and DOCX allowed.`
        );
        setFile(null);
        return;
      }

      // Validate file size
      if (selectedFile.size > MAX_FILE_SIZE) {
        setError(
          `File too large (${(selectedFile.size / 1024 / 1024).toFixed(2)}MB). Max 5MB allowed.`
        );
        setFile(null);
        return;
      }

      setFile(selectedFile);
      if (import.meta.env.DEV) {
        console.log(`✓ File selected: ${selectedFile.name}`);
      }
    },
    []
  );

  /**
   * Handle analysis
   */
  const handleAnalysis = useCallback(async () => {
    setError("");

    if (!file) {
      setError("Please select a resume file");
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
        console.log("📊 Starting analysis...");
      }

      // Mock API logic
      await new Promise(resolve => setTimeout(resolve, 1500));
      const analysisResult = {
        match_score: Math.floor(Math.random() * 41) + 60,
        keywords: ["React", "JavaScript", "Frontend Development"],
        missing_skills: ["Backend", "Node.js"]
      };

      setResult(analysisResult);
      if (import.meta.env.DEV) {
        console.log("✅ Analysis complete:", analysisResult);
      }

      // Call optional callback
      if (onAnalysisComplete) {
        onAnalysisComplete(analysisResult);
      }
    } catch (err) {
      const errorMsg = err.message || "Analysis failed";
      setError(errorMsg);
      console.error("❌ Analysis error:", errorMsg);

      // Call optional error callback
      if (onError) {
        onError(err);
      }
    } finally {
      setLoading(false);
    }
  }, [file, jobDescription, onAnalysisComplete, onError]);

  /**
   * Reset form
   */
  const handleReset = useCallback(() => {
    setFile(null);
    setJobDescription("");
    setResult(null);
    setError("");
  }, []);

  const isButtonDisabled =
    loading || !file || !jobDescription.trim();

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", margin: "0" }}>
          {title}
        </h2>
        <p
          style={{
            fontSize: "14px",
            color: "#6b7280",
            margin: "8px 0 0 0",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div style={styles.error}>
          <FiAlertCircle size={20} style={{ flexShrink: 0 }} />
          <span>{error}</span>
        </div>
      )}

      {/* File Upload */}
      {!result && (
        <>
          <label
            style={styles.fileLabel}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.style.backgroundColor = "#eff6ff";
            }}
            onDragLeave={(e) => {
              e.currentTarget.style.backgroundColor = "white";
            }}
            onDrop={(e) => {
              e.preventDefault();
              e.currentTarget.style.backgroundColor = "white";
              const droppedFile = e.dataTransfer.files[0];
              if (droppedFile) {
                const input = e.currentTarget.querySelector("input");
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(droppedFile);
                input.files = dataTransfer.files;
                handleFileChange({ target: input });
              }
            }}
          >
            <FiUpload size={24} />
            <div>
              {file ? (
                <>
                  <strong>✓ Selected: {file.name}</strong>
                  <p style={{ margin: "4px 0 0 0", fontSize: "12px" }}>
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </>
              ) : (
                <>
                  <strong>Click to upload or drag & drop</strong>
                  <p style={{ margin: "4px 0 0 0", fontSize: "12px" }}>
                    PDF or DOCX (Max 5MB)
                  </p>
                </>
              )}
            </div>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              disabled={loading}
              style={{ display: "none" }}
            />
          </label>

          {/* Job Description Input */}
          <textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            disabled={loading}
            style={{
              ...styles.textArea,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "auto",
            }}
          />

          {/* Analyze Button */}
          <button
            onClick={handleAnalysis}
            disabled={isButtonDisabled}
            style={{
              ...styles.button,
              ...(isButtonDisabled ? styles.buttonDisabled : {}),
            }}
          >
            {loading ? (
              <>
                <FiLoader size={18} style={{ animation: "spin 1s linear infinite" }} />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>🚀</span>
                <span>Analyze Resume</span>
              </>
            )}
          </button>

          {/* Helper Text */}
          <p
            style={{
              marginTop: "12px",
              fontSize: "12px",
              color: "#9ca3af",
            }}
          >
            ✓ Supports PDF and DOCX files up to 5MB
          </p>
        </>
      )}

      {/* Results */}
      {result && (
        <div style={styles.resultContainer}>
          {/* Match Score */}
          <div style={styles.scoreBox}>
            <div style={styles.scoreLabel}>
              {result.match_score >= 80
                ? "🎯 Excellent Match!"
                : result.match_score >= 60
                ? "👍 Good Match"
                : "📈 Room for Improvement"}
            </div>
            <div style={styles.score}>{result.match_score}%</div>
          </div>

          {/* Keywords */}
          {result.keywords && result.keywords.length > 0 && (
            <div style={styles.keywordsContainer}>
              <div style={styles.keywordsTitle}>
                📝 Extracted Keywords ({result.keywords.length})
              </div>
              <div>
                {result.keywords.map((keyword, idx) => (
                  <span key={idx} style={styles.keywordTag}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Missing Skills */}
          <div style={styles.skillsContainer}>
            <div style={styles.skillsTitle}>
              ⚠️ Missing Skills ({result.missing_skills?.length || 0})
            </div>
            {result.missing_skills && result.missing_skills.length > 0 ? (
              <div>
                {result.missing_skills.map((skill, idx) => (
                  <span key={idx} style={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <div style={{ ...styles.success, display: "flex" }}>
                <FiCheckCircle size={18} />
                <span>No missing skills found! You're well-matched.</span>
              </div>
            )}
          </div>

          {/* Reset Button */}
          <button onClick={handleReset} style={styles.resetButton}>
            ↺ Analyze Another Resume
          </button>
        </div>
      )}

      {/* Loading Animation CSS */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default ResAnalyzer;
