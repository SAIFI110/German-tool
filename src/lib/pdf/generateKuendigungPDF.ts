import { jsPDF } from "jspdf";
import { KuendigungData } from "../types/kuendigung";
import { formatGermanDate } from "../calculations/noticePeriodBGB";

export function generateKuendigungPDF(data: KuendigungData): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const leftMargin = 25;
  const rightMargin = 20;
  const contentWidth = pageWidth - leftMargin - rightMargin; // 165 mm
  let currentY = 25;

  // 1. Return address line (Absenderzeile klein über dem Empfänger nach DIN 5008)
  const returnAddress = `${data.vorname || "Vorname"} ${data.nachname || "Nachname"} • ${data.strasse || "Straße"} • ${data.plzOrt || "PLZ Ort"}`;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(120, 120, 120);
  doc.text(returnAddress, leftMargin, currentY);

  // 2. Recipient address block
  currentY += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 20);

  const recipientLines: string[] = [];
  if (data.firma) recipientLines.push(data.firma);
  if (data.ansprechpartner) recipientLines.push(data.ansprechpartner);
  if (data.empfaengerStrasse) recipientLines.push(data.empfaengerStrasse);
  if (data.empfaengerPlzOrt) recipientLines.push(data.empfaengerPlzOrt);

  if (recipientLines.length === 0) {
    recipientLines.push("Musterfirma GmbH", "Personalabteilung", "Musterweg 1", "12345 Musterstadt");
  }

  recipientLines.forEach((line) => {
    doc.text(line, leftMargin, currentY);
    currentY += 5;
  });

  // 3. Date & Place (Right aligned)
  currentY = Math.max(currentY + 6, 68);
  const ort = data.unterschriftOrt || (data.plzOrt ? data.plzOrt.replace(/^[0-9\s]+/, "") : "Ort");
  const datumStr = formatGermanDate(data.datum || new Date().toISOString().split("T")[0]);
  const dateLine = `${ort}, den ${datumStr}`;

  doc.setFontSize(9.5);
  doc.setTextColor(60, 60, 60);
  doc.text(dateLine, pageWidth - rightMargin, currentY, { align: "right" });

  // 4. Subject line (Betreff - bold)
  currentY += 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(10, 10, 10);

  let subject = "Kündigung meines Arbeitsvertrages";
  if (data.kuendigungsart === "probezeit") {
    subject = "Kündigung meines Arbeitsvertrages in der Probezeit";
  } else if (data.kuendigungsart === "fristlos") {
    subject = "Außerordentliche, fristlose Kündigung meines Arbeitsvertrages";
  } else if (data.kuendigungsart === "aufhebung") {
    subject = "Bitte um Abschluss eines Aufhebungsvertrages";
  }

  doc.text(subject, leftMargin, currentY);
  currentY += 5;

  // Optional subtitle: Personalnummer / Eintrittsdatum
  const metaParts: string[] = [];
  if (data.personalnummer) metaParts.push(`Personalnummer: ${data.personalnummer}`);
  if (data.eintrittsdatum) metaParts.push(`Eintrittsdatum: ${formatGermanDate(data.eintrittsdatum, "short")}`);

  if (metaParts.length > 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(metaParts.join(" • "), leftMargin, currentY);
    currentY += 6;
  } else {
    currentY += 3;
  }

  // 5. Salutation
  currentY += 4;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 20);

  const salutation = data.ansprechpartner
    ? `Sehr geehrte Damen und Herren, sehr geehrte(r) ${data.ansprechpartner},`
    : "Sehr geehrte Damen und Herren,";
  doc.text(salutation, leftMargin, currentY);
  currentY += 7;

  // 6. Main Body Text
  const austrittStr = formatGermanDate(data.austrittsdatum);

  let mainNotice = "";
  if (data.kuendigungsart === "probezeit") {
    mainNotice = `hiermit kündige ich mein mit Ihnen bestehendes Arbeitsverhältnis ordentlich und fristgerecht innerhalb der vereinbarten Probezeit zum ${austrittStr}.`;
    if (data.hilfsweiseZumNaechstmoeglichen) {
      mainNotice += " Hilfsweise kündige ich zum nächstmöglichen Termin.";
    }
  } else if (data.kuendigungsart === "fristlos") {
    mainNotice = `hiermit kündige ich das mit Ihnen bestehende Arbeitsverhältnis aus wichtigem Grund außerordentlich und mit sofortiger Wirkung, hilfsweise zum nächstzulässigen Termin.`;
  } else if (data.kuendigungsart === "aufhebung") {
    mainNotice = `hiermit bitte ich Sie um die einvernehmliche Auflösung meines Arbeitsverhältnisses im Rahmen eines Aufhebungsvertrages zum ${austrittStr}.`;
  } else {
    // Standard ordentlich
    mainNotice = `hiermit kündige ich mein bestehendes Arbeitsverhältnis ordentlich und fristgerecht zum ${austrittStr}.`;
    if (data.hilfsweiseZumNaechstmoeglichen) {
      mainNotice += " Hilfsweise kündige ich zum nächstmöglichen Zeitpunkt.";
    }
  }

  const printParagraph = (text: string) => {
    const lines = doc.splitTextToSize(text, contentWidth);
    doc.text(lines, leftMargin, currentY);
    currentY += lines.length * 5 + 3.5;
  };

  printParagraph(mainNotice);

  // Optional clauses
  if (data.arbeitszeugnis) {
    printParagraph(
      "Zudem bitte ich Sie höflich um die Ausstellung eines wohlwollenden, qualifizierten Arbeitszeugnisses, welches sich auf meine Führung und meine Leistungen erstreckt."
    );
  }

  if (data.zwischenzeugnis) {
    printParagraph(
      "Bitte stellen Sie mir zeitnah ein qualifiziertes Zwischenzeugnis aus."
    );
  }

  if (data.resturlaub) {
    printParagraph(
      "Meinen verbleibenden Resturlaub sowie etwaige Überstundenguthaben bitte ich mir bis zum Austrittstermin zu gewähren. Sollte dies aus betrieblichen Gründen nicht möglich sein, erbitte ich die entsprechende finanzielle Abgeltung."
    );
  }

  if (data.freistellung) {
    printParagraph(
      "Ich ersuche Sie um eine widerrufliche bzw. unwiderrufliche Freistellung von der Arbeitsleistung unter Fortzahlung der vertraglichen Vergütung bis zum Beendigungszeitpunkt."
    );
  }

  if (data.bestaetigung) {
    printParagraph(
      "Bitte bestätigen Sie mir den Erhalt dieses Kündigungsschreibens sowie das Beendigungsdatum schriftlich."
    );
  }

  // Thanks & closing
  printParagraph(
    "Ich bedanke mich für die bisherige Zusammenarbeit und wünsche dem Unternehmen sowie allen Kolleginnen und Kollegen für die Zukunft weiterhin viel Erfolg."
  );

  currentY += 4;
  doc.text("Mit freundlichen Grüßen,", leftMargin, currentY);

  currentY += 18; // Space for signature

  // Signature line
  const fullName = `${data.vorname || ""} ${data.nachname || ""}`.trim() || "Unterschrift";
  doc.text(fullName, leftMargin, currentY);

  // 7. Optional Confirmation Slip at bottom (Empfangsbestätigung)
  if (data.bestaetigung && currentY < 235) {
    currentY = Math.max(currentY + 12, 240);
    doc.setDrawColor(200, 200, 200);
    doc.setLineDashPattern([2, 2], 0);
    doc.line(leftMargin, currentY, pageWidth - rightMargin, currentY);

    currentY += 5;
    doc.setFontSize(8.5);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(80, 80, 80);
    doc.text("Empfangsbestätigung des Arbeitgebers (vom Arbeitgeber auszufüllen):", leftMargin, currentY);

    currentY += 4.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(110, 110, 110);
    doc.text(
      "Das vorstehende Kündigungsschreiben wurde am _______________ persönlich übergeben / erhalten.",
      leftMargin,
      currentY
    );

    currentY += 6;
    doc.text(
      "Datum, Stempel & Unterschrift Arbeitgeber: ____________________________________________",
      leftMargin,
      currentY
    );
  }

  // Output filename
  const cleanNachname = (data.nachname || "Mitarbeiter").replace(/[^a-zA-Z0-9_-]/g, "_");
  const cleanFirma = (data.firma || "Arbeitgeber").replace(/[^a-zA-Z0-9_-]/g, "_");
  const fileName = `Kuendigung_${cleanNachname}_${cleanFirma}.pdf`;

  doc.save(fileName);
}
