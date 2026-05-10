import { downloadPDF, downloadDOC } from '../utils/downloadUtils';

export default function Preview({ data }) {
  return (
    <div className="preview">
      <div className="download-buttons">
        <button onClick={() => downloadPDF(data)}>Download PDF</button>
        <button onClick={() => downloadDOC(data)}>Download DOC</button>
      </div>

      <div className="resume">
        <h1>{data.personal?.name || "Your Name"}</h1>
        <h3>{data.personal?.title}</h3>

        <p>
          {data.personal?.email} | {data.personal?.phone} | {data.personal?.location}
        </p>

        {data.personal?.linkedin && <p>{data.personal.linkedin}</p>}
        {data.personal?.website && <p>{data.personal.website}</p>}

        {data.summary && (
          <>
            <h4>PROFESSIONAL SUMMARY</h4>
            <p>{data.summary}</p>
          </>
        )}

        {(data.skills?.technical?.length > 0 || data.skills?.soft?.length > 0 || data.skills?.tools?.length > 0) && (
          <>
            <h4>SKILLS</h4>
            {data.skills.technical?.length > 0 && (
              <p><strong>Technical:</strong> {data.skills.technical.join(", ")}</p>
            )}
            {data.skills.soft?.length > 0 && (
              <p><strong>Soft:</strong> {data.skills.soft.join(", ")}</p>
            )}
            {data.skills.tools?.length > 0 && (
              <p><strong>Tools:</strong> {data.skills.tools.join(", ")}</p>
            )}
          </>
        )}

        {data.experience?.filter(exp => exp.role || exp.company).length > 0 && (
          <>
            <h4>EXPERIENCE</h4>
            {data.experience.filter(exp => exp.role || exp.company).map((exp) => (
              <div key={exp.id}>
                <h5>{exp.role} at {exp.company} ({exp.startDate} - {exp.endDate || "Present"})</h5>
                <p>{exp.location}</p>
                <ul>
                  {exp.bulletPoints?.filter(point => point).map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}

        {data.education?.filter(edu => edu.degree || edu.college).length > 0 && (
          <>
            <h4>EDUCATION</h4>
            {data.education.filter(edu => edu.degree || edu.college).map((edu) => (
              <p key={edu.id}>
                <strong>{edu.degree} in {edu.field}</strong> - {edu.college} ({edu.year}) {edu.gpa && `GPA: ${edu.gpa}`}
              </p>
            ))}
          </>
        )}

        {data.projects?.filter(proj => proj.name).length > 0 && (
          <>
            <h4>PROJECTS</h4>
            {data.projects.filter(proj => proj.name).map((proj) => (
              <div key={proj.id}>
                <h5>{proj.name}</h5>
                <p>{proj.description}</p>
                {proj.techStack?.length > 0 && <p><strong>Tech Stack:</strong> {proj.techStack.join(", ")}</p>}
                <p>
                  {proj.github && <a href={proj.github}>GitHub</a>}
                  {proj.liveLink && <a href={proj.liveLink}>Live Demo</a>}
                </p>
              </div>
            ))}
          </>
        )}

        {data.languages?.filter(lang => lang.language).length > 0 && (
          <>
            <h4>LANGUAGES</h4>
            <ul>
              {data.languages.filter(lang => lang.language).map((lang) => (
                <li key={lang.id}>{lang.language} - {lang.proficiency}</li>
              ))}
            </ul>
          </>
        )}

        {data.certifications && (
          <>
            <h4>CERTIFICATIONS</h4>
            <p>{data.certifications}</p>
          </>
        )}

        {data.interests?.filter(interest => interest).length > 0 && (
          <>
            <h4>INTERESTS</h4>
            <p>{data.interests.filter(interest => interest).join(", ")}</p>
          </>
        )}
      </div>
    </div>
  );
}