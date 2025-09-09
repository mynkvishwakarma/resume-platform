import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PDFExport = ({ resume }) => {
  const generatePDF = async () => {
    const element = document.createElement('div');
    element.style.width = '210mm';
    element.style.padding = '20mm';
    element.style.fontFamily = 'Arial, sans-serif';
    
    element.innerHTML = `
      <h1 style="text-align: center; margin-bottom: 20px;">${resume.personalDetails.name}</h1>
      <div style="text-align: center; margin-bottom: 30px;">
        ${resume.personalDetails.email} | ${resume.personalDetails.phone} | ${resume.personalDetails.address}
      </div>
      
      ${resume.personalDetails.summary ? `
        <h2>Summary</h2>
        <p>${resume.personalDetails.summary}</p>
      ` : ''}
      
      ${resume.education.length > 0 ? `
        <h2>Education</h2>
        ${resume.education.map(edu => `
          <div style="margin-bottom: 15px;">
            <h3>${edu.institution}</h3>
            <p>${edu.degree} (${edu.startYear} - ${edu.endYear})</p>
            <p>${edu.description}</p>
          </div>
        `).join('')}
      ` : ''}
      
      ${resume.experience.length > 0 ? `
        <h2>Experience</h2>
        ${resume.experience.map(exp => `
          <div style="margin-bottom: 15px;">
            <h3>${exp.company}</h3>
            <p>${exp.role} (${exp.startDate} - ${exp.endDate})</p>
            <p>${exp.description}</p>
          </div>
        `).join('')}
      ` : ''}
      
      ${resume.skills.length > 0 ? `
        <h2>Skills</h2>
        <p>${resume.skills.join(', ')}</p>
      ` : ''}
    `;

    document.body.appendChild(element);
    
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = canvas.height * imgWidth / canvas.width;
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

    document.body.removeChild(element);
    pdf.save(`${resume.personalDetails.name}_Resume.pdf`);
  };

  return (
    <button onClick={generatePDF} style={{ padding: '5px 10px', backgroundColor: '#17a2b8', color: 'white', border: 'none' }}>
      Download PDF
    </button>
  );
};

export default PDFExport;