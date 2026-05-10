const generateId = () => Math.random().toString(36).substr(2, 9);

const Input = ({ label, value, onChange, type = "text", required, placeholder }) => (
  <div>
    <label>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      placeholder={placeholder}
    />
  </div>
);

const Textarea = ({ label, value, onChange, placeholder, maxLength }) => (
  <div>
    <label>{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      maxLength={maxLength}
    />
    {maxLength && <small>{value.length}/{maxLength} characters</small>}
  </div>
);

const ArrayField = ({ label, items, onAdd, onRemove, renderItem, placeholder }) => (
  <div>
    <label>{label}</label>
    {items.map((item, index) => (
      <div key={item.id} className="array-item">
        {renderItem(item, index)}
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    ))}
    <button onClick={onAdd}>+ Add {placeholder}</button>
  </div>
);

const SkillArray = ({ skills, onChange, category }) => (
  <div>
    <label>{category} Skills</label>
    {skills.map((skill, index) => (
      <div key={index} className="skill-item">
        <input
          value={skill}
          onChange={(e) => {
            const newSkills = [...skills];
            newSkills[index] = e.target.value;
            onChange(newSkills);
          }}
          placeholder={`Skill ${index + 1}`}
        />
        <button onClick={() => {
          const newSkills = skills.filter((_, i) => i !== index);
          onChange(newSkills);
        }}>Remove</button>
      </div>
    ))}
    <button onClick={() => onChange([...skills, ""])}>+ Add Skill</button>
  </div>
);

export default function Editor({ active, data, setData }) {
  const updatePersonal = (field, value) => {
    setData({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const updateSkills = (category, newSkills) => {
    setData({ ...data, skills: { ...data.skills, [category]: newSkills } });
  };

  const addExperience = () => {
    setData({
      ...data,
      experience: [...data.experience, {
        id: generateId(),
        role: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        bulletPoints: []
      }]
    });
  };

  const removeExperience = (id) => {
    setData({ ...data, experience: data.experience.filter(exp => exp.id !== id) });
  };

  const updateExperience = (id, field, value) => {
    setData({
      ...data,
      experience: data.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    });
  };

  const addBulletPoint = (expId) => {
    setData({
      ...data,
      experience: data.experience.map(exp =>
        exp.id === expId ? { ...exp, bulletPoints: [...exp.bulletPoints, ""] } : exp
      )
    });
  };

  const updateBulletPoint = (expId, index, value) => {
    setData({
      ...data,
      experience: data.experience.map(exp =>
        exp.id === expId ? {
          ...exp,
          bulletPoints: exp.bulletPoints.map((point, i) => i === index ? value : point)
        } : exp
      )
    });
  };

  const removeBulletPoint = (expId, index) => {
    setData({
      ...data,
      experience: data.experience.map(exp =>
        exp.id === expId ? {
          ...exp,
          bulletPoints: exp.bulletPoints.filter((_, i) => i !== index)
        } : exp
      )
    });
  };

  const addEducation = () => {
    setData({
      ...data,
      education: [...data.education, {
        id: generateId(),
        degree: "",
        field: "",
        college: "",
        year: "",
        gpa: ""
      }]
    });
  };

  const removeEducation = (id) => {
    setData({ ...data, education: data.education.filter(edu => edu.id !== id) });
  };

  const updateEducation = (id, field, value) => {
    setData({
      ...data,
      education: data.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    });
  };

  const addProject = () => {
    setData({
      ...data,
      projects: [...data.projects, {
        id: generateId(),
        name: "",
        description: "",
        techStack: [],
        github: "",
        liveLink: ""
      }]
    });
  };

  const removeProject = (id) => {
    setData({ ...data, projects: data.projects.filter(proj => proj.id !== id) });
  };

  const updateProject = (id, field, value) => {
    setData({
      ...data,
      projects: data.projects.map(proj =>
        proj.id === id ? { ...proj, [field]: value } : proj
      )
    });
  };

  const addLanguage = () => {
    setData({
      ...data,
      languages: [...data.languages, {
        id: generateId(),
        language: "",
        proficiency: ""
      }]
    });
  };

  const removeLanguage = (id) => {
    setData({ ...data, languages: data.languages.filter(lang => lang.id !== id) });
  };

  const updateLanguage = (id, field, value) => {
    setData({
      ...data,
      languages: data.languages.map(lang =>
        lang.id === id ? { ...lang, [field]: value } : lang
      )
    });
  };

  const addInterest = () => {
    setData({ ...data, interests: [...data.interests, ""] });
  };

  const updateInterest = (index, value) => {
    const newInterests = [...data.interests];
    newInterests[index] = value;
    setData({ ...data, interests: newInterests });
  };

  const removeInterest = (index) => {
    setData({ ...data, interests: data.interests.filter((_, i) => i !== index) });
  };

  return (
    <div className="editor">
      {active === "personal" && (
        <div className="card">
          <h3>Personal Information</h3>
          <Input label="Full Name" value={data.personal.name} onChange={(v) => updatePersonal("name", v)} required />
          <Input label="Professional Title" value={data.personal.title} onChange={(v) => updatePersonal("title", v)} required />
          <div className="row">
            <Input label="Email" type="email" value={data.personal.email} onChange={(v) => updatePersonal("email", v)} required />
            <Input label="Phone" value={data.personal.phone} onChange={(v) => updatePersonal("phone", v)} />
          </div>
          <div className="row">
            <Input label="Location" value={data.personal.location} onChange={(v) => updatePersonal("location", v)} />
            <Input label="Website" type="url" value={data.personal.website} onChange={(v) => updatePersonal("website", v)} />
          </div>
          <Input label="LinkedIn" type="url" value={data.personal.linkedin} onChange={(v) => updatePersonal("linkedin", v)} />
        </div>
      )}

      {active === "summary" && (
        <div className="card">
          <h3>Professional Summary</h3>
          <Textarea
            label="Summary"
            value={data.summary}
            onChange={(v) => setData({ ...data, summary: v })}
            placeholder="3-4 lines with skills + experience + achievement"
            maxLength={500}
          />
        </div>
      )}

      {active === "skills" && (
        <div className="card">
          <h3>Skills</h3>
          <SkillArray skills={data.skills.technical} onChange={(s) => updateSkills("technical", s)} category="Technical" />
          <SkillArray skills={data.skills.soft} onChange={(s) => updateSkills("soft", s)} category="Soft" />
          <SkillArray skills={data.skills.tools} onChange={(s) => updateSkills("tools", s)} category="Tools" />
        </div>
      )}

      {active === "experience" && (
        <div className="card">
          <h3>Work Experience</h3>
          <ArrayField
            label="Experience"
            items={data.experience}
            onAdd={addExperience}
            onRemove={removeExperience}
            placeholder="Experience"
            renderItem={(exp) => (
              <div className="block">
                <div className="row">
                  <Input placeholder="Job Title" value={exp.role} onChange={(v) => updateExperience(exp.id, "role", v)} />
                  <Input placeholder="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, "company", v)} />
                </div>
                <Input placeholder="Location" value={exp.location} onChange={(v) => updateExperience(exp.id, "location", v)} />
                <div className="row">
                  <Input label="Start Date" type="date" value={exp.startDate} onChange={(v) => updateExperience(exp.id, "startDate", v)} />
                  <Input label="End Date" type="date" value={exp.endDate} onChange={(v) => updateExperience(exp.id, "endDate", v)} />
                </div>
                <div>
                  <label>Bullet Points</label>
                  {exp.bulletPoints.map((point, i) => (
                    <div key={i} className="bullet-item">
                      <input
                        value={point}
                        onChange={(e) => updateBulletPoint(exp.id, i, e.target.value)}
                        placeholder="Achievement with metrics"
                      />
                      <button onClick={() => removeBulletPoint(exp.id, i)}>Remove</button>
                    </div>
                  ))}
                  <button onClick={() => addBulletPoint(exp.id)}>+ Add Bullet</button>
                </div>
              </div>
            )}
          />
        </div>
      )}

      {active === "education" && (
        <div className="card">
          <h3>Education</h3>
          <ArrayField
            label="Education"
            items={data.education}
            onAdd={addEducation}
            onRemove={removeEducation}
            placeholder="Education"
            renderItem={(edu) => (
              <div className="block">
                <Input placeholder="Degree" value={edu.degree} onChange={(v) => updateEducation(edu.id, "degree", v)} />
                <Input placeholder="Field of Study" value={edu.field} onChange={(v) => updateEducation(edu.id, "field", v)} />
                <Input placeholder="College/University" value={edu.college} onChange={(v) => updateEducation(edu.id, "college", v)} />
                <div className="row">
                  <Input placeholder="Year" value={edu.year} onChange={(v) => updateEducation(edu.id, "year", v)} />
                  <Input placeholder="GPA" value={edu.gpa} onChange={(v) => updateEducation(edu.id, "gpa", v)} />
                </div>
              </div>
            )}
          />
        </div>
      )}

      {active === "projects" && (
        <div className="card">
          <h3>Projects</h3>
          <ArrayField
            label="Projects"
            items={data.projects}
            onAdd={addProject}
            onRemove={removeProject}
            placeholder="Project"
            renderItem={(proj) => (
              <div className="block">
                <Input placeholder="Project Name" value={proj.name} onChange={(v) => updateProject(proj.id, "name", v)} />
                <Textarea placeholder="Description" value={proj.description} onChange={(v) => updateProject(proj.id, "description", v)} />
                <Input placeholder="Tech Stack (comma separated)" value={proj.techStack.join(", ")} onChange={(v) => updateProject(proj.id, "techStack", v.split(", ").filter(Boolean))} />
                <div className="row">
                  <Input placeholder="GitHub Link" type="url" value={proj.github} onChange={(v) => updateProject(proj.id, "github", v)} />
                  <Input placeholder="Live Link" type="url" value={proj.liveLink} onChange={(v) => updateProject(proj.id, "liveLink", v)} />
                </div>
              </div>
            )}
          />
        </div>
      )}

      {active === "languages" && (
        <div className="card">
          <h3>Languages</h3>
          <ArrayField
            label="Languages"
            items={data.languages}
            onAdd={addLanguage}
            onRemove={removeLanguage}
            placeholder="Language"
            renderItem={(lang) => (
              <div className="block">
                <div className="row">
                  <Input placeholder="Language" value={lang.language} onChange={(v) => updateLanguage(lang.id, "language", v)} />
                  <select value={lang.proficiency} onChange={(e) => updateLanguage(lang.id, "proficiency", e.target.value)}>
                    <option value="">Select Proficiency</option>
                    <option value="Native">Native</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Basic">Basic</option>
                  </select>
                </div>
              </div>
            )}
          />
        </div>
      )}

      {active === "certifications" && (
        <div className="card">
          <h3>Certifications</h3>
          <Textarea
            label="Certifications"
            value={data.certifications}
            onChange={(v) => setData({ ...data, certifications: v })}
            placeholder="List your certifications"
          />
        </div>
      )}

      {active === "interests" && (
        <div className="card">
          <h3>Interests</h3>
          <div>
            <label>Interests</label>
            {data.interests.map((interest, index) => (
              <div key={index} className="interest-item">
                <input
                  value={interest}
                  onChange={(e) => updateInterest(index, e.target.value)}
                  placeholder="Interest"
                />
                <button onClick={() => removeInterest(index)}>Remove</button>
              </div>
            ))}
            <button onClick={addInterest}>+ Add Interest</button>
          </div>
        </div>
      )}
    </div>
  );
}