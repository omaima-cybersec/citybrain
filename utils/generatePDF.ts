import jsPDF from "jspdf";

import html2canvas from "html2canvas";

export const generatePDF = async () => {

  const element = document.getElementById("pdf-report");

  if (!element) return;

  const canvas = await html2canvas(element, {

    scale: 2,

    backgroundColor: "#ffffff",

  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = 210;

  const pdfHeight = 297;

  const imgWidth = pdfWidth;

  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;

  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

  heightLeft -= pdfHeight;

  while (heightLeft > 0) {

    position = heightLeft - imgHeight;

    pdf.addPage();

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

    heightLeft -= pdfHeight;

  }

  pdf.save("CityBrain_Report.pdf");

};
 
