// backend/src/services/export.js
import { Parser } from "json2csv";
import PDFDocument from "pdfkit";
import fs from "fs";

/** Export reports to CSV */
export function exportCSV(reports) {
  const parser = new Parser();
  return parser.parse(reports);
}

/** Export reports to JSON */
export function exportJSON(reports) {
  return JSON.stringify(reports, null, 2);
}

/** Export reports to PDF */
export function exportPDF(reports, filePath) {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));
  doc.fontSize(20).text("Hazard Reports", { align: "center" });
  reports.forEach(r => {
    doc.fontSize(12).text(`${r.hazardType} - ${r.description}`);
    doc.text(`Location: ${r.location.coordinates.join(", ")}`);
    doc.text(`Time: ${new Date(r.createdAt).toLocaleString()}`);
    doc.moveDown();
  });
  doc.end();
  return filePath;
}
