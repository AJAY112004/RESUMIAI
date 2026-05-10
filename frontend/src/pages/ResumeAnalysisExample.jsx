import React, { useState } from "react";
import Header from "../components/header";
import ResAnalyzer from "../components/ResAnalyzer";
import CVAnalysisResults from "./CVAnalysisResults";

/**
 * Example Component: Using ResAnalyzer
 *
 * This page demonstrates how to integrate the ResAnalyzer component
 * with custom callbacks and styling.
 */
function ResumeAnalysisPage() {
  const [lastAnalysis, setLastAnalysis] = useState(null);
  const [analysisList, setAnalysisList] = useState([]);

  /**
   * Handle successful analysis
   */
  const handleAnalysisComplete = (result) => {
    console.log("Analysis completed:", result);

    // Store in state for display
    setLastAnalysis({
      timestamp: new Date().toLocaleTimeString(),
      ...result,
    });

    // Add to analysis history (optional)
    setAnalysisList((prev) => [
      {
        timestamp: new Date().toLocaleTimeString(),
        ...result,
      },
      ...prev,
    ].slice(0, 5)); // Keep last 5 analyses
  };

  /**
   * Handle analysis error
   */
  const handleAnalysisError = (error) => {
    console.error("Analysis failed:", error);
    // Could send to error tracking service
  };

  return (
    <>
      <Header />

      {/* Main Content */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        {/* ResAnalyzer Component */}
        <ResAnalyzer
          title="AI Resume Analyzer"
          subtitle="Get instant feedback on your resume match with job descriptions"
          onAnalysisComplete={handleAnalysisComplete}
          onError={handleAnalysisError}
        />

        {/* Analysis History (Optional) */}
        {analysisList.length > 0 && (
          <div
            style={{
              marginTop: "40px",
              maxWidth: "900px",
              margin: "40px auto",
            }}
          >
            <h3 style={{ color: "#1f2937", marginBottom: "20px" }}>
              📊 Recent Analyses
            </h3>
            <div
              style={{
                display: "grid",
                gap: "15px",
              }}
            >
              {analysisList.map((analysis, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "15px",
                    backgroundColor: "#f3f4f6",
                    borderRadius: "6px",
                    borderLeft: "4px solid #3b82f6",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "20px",
                          fontWeight: "bold",
                          color: "#3b82f6",
                        }}
                      >
                        {analysis.match_score}%
                      </span>
                      <span style={{ color: "#6b7280", marginLeft: "10px" }}>
                        {analysis.timestamp}
                      </span>
                    </div>
                    <div style={{ fontSize: "12px", color: "#6b7280" }}>
                      Skills: {analysis.keywords?.length || 0} | Missing:{" "}
                      {analysis.missing_skills?.length || 0}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <CVAnalysisResults />
    </>
  );
}

export default ResumeAnalysisPage;
