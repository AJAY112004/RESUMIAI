import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Document, Packer, Paragraph, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

export const downloadPDF = async () => {
  const resumeElement = document.querySelector('.resume');
  if (!resumeElement) return;

  const canvas = await html2canvas(resumeElement);
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF();
  const imgWidth = 210; // A4 width in mm
  const pageHeight = 295; // A4 height in mm
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  let heightLeft = imgHeight;

  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft >= 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save('resume.pdf');
};

export const downloadDOC = async (data) => {
  const children = [];

  if (data.personal?.name) {
    children.push(new Paragraph({
      text: data.personal.name,
      heading: HeadingLevel.TITLE,
    }));
  }

  if (data.personal?.title) {
    children.push(new Paragraph({
      text: data.personal.title,
      heading: HeadingLevel.HEADING_3,
    }));
  }

  const contactInfo = [
    data.personal?.email,
    data.personal?.phone,
    data.personal?.location
  ].filter(Boolean).join(' | ');

  if (contactInfo) {
    children.push(new Paragraph({ text: contactInfo }));
  }

  if (data.personal?.linkedin) {
    children.push(new Paragraph({ text: data.personal.linkedin }));
  }

  if (data.summary) {
    children.push(new Paragraph({
      text: "PROFESSIONAL SUMMARY",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.summary }));
  }

  if (data.skills?.technical?.length > 0) {
    children.push(new Paragraph({
      text: "TECHNICAL SKILLS",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.skills.technical.join(', ') }));
  }

  if (data.skills?.soft?.length > 0) {
    children.push(new Paragraph({
      text: "SOFT SKILLS",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.skills.soft.join(', ') }));
  }

  if (data.skills?.tools?.length > 0) {
    children.push(new Paragraph({
      text: "TOOLS",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.skills.tools.join(', ') }));
  }

  if (data.experience?.filter(exp => exp.role || exp.company).length > 0) {
    children.push(new Paragraph({
      text: "EXPERIENCE",
      heading: HeadingLevel.HEADING_4,
    }));

    data.experience.filter(exp => exp.role || exp.company).forEach(exp => {
      children.push(new Paragraph({
        text: `${exp.role} at ${exp.company} (${exp.startDate} - ${exp.endDate || 'Present'})`,
        heading: HeadingLevel.HEADING_5,
      }));
      if (exp.location) {
        children.push(new Paragraph({ text: exp.location }));
      }
      exp.bulletPoints?.filter(point => point).forEach(point => {
        children.push(new Paragraph({ text: `• ${point}`, bullet: { level: 0 } }));
      });
    });
  }

  if (data.education?.filter(edu => edu.degree || edu.college).length > 0) {
    children.push(new Paragraph({
      text: "EDUCATION",
      heading: HeadingLevel.HEADING_4,
    }));

    data.education.filter(edu => edu.degree || edu.college).forEach(edu => {
      children.push(new Paragraph({
        text: `${edu.degree} in ${edu.field} - ${edu.college} (${edu.year})${edu.gpa ? ` GPA: ${edu.gpa}` : ''}`,
      }));
    });
  }

  if (data.projects?.filter(proj => proj.name).length > 0) {
    children.push(new Paragraph({
      text: "PROJECTS",
      heading: HeadingLevel.HEADING_4,
    }));

    data.projects.filter(proj => proj.name).forEach(proj => {
      children.push(new Paragraph({
        text: proj.name,
        heading: HeadingLevel.HEADING_5,
      }));
      if (proj.description) {
        children.push(new Paragraph({ text: proj.description }));
      }
      if (proj.techStack?.length > 0) {
        children.push(new Paragraph({ text: `Tech Stack: ${proj.techStack.join(', ')}` }));
      }
      const links = [proj.github && `GitHub: ${proj.github}`, proj.liveLink && `Live: ${proj.liveLink}`].filter(Boolean);
      if (links.length > 0) {
        children.push(new Paragraph({ text: links.join(' | ') }));
      }
    });
  }

  if (data.languages?.filter(lang => lang.language).length > 0) {
    children.push(new Paragraph({
      text: "LANGUAGES",
      heading: HeadingLevel.HEADING_4,
    }));

    data.languages.filter(lang => lang.language).forEach(lang => {
      children.push(new Paragraph({
        text: `${lang.language} - ${lang.proficiency}`,
        bullet: { level: 0 }
      }));
    });
  }

  if (data.certifications) {
    children.push(new Paragraph({
      text: "CERTIFICATIONS",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.certifications }));
  }

  if (data.interests?.filter(interest => interest).length > 0) {
    children.push(new Paragraph({
      text: "INTERESTS",
      heading: HeadingLevel.HEADING_4,
    }));
    children.push(new Paragraph({ text: data.interests.filter(interest => interest).join(', ') }));
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children,
    }],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'resume.docx');
};