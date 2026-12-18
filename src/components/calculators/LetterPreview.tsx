"use client";

import { useState } from "react";
import { KuendigungData, Kuendigungsart } from "@/lib/types/kuendigung";
import { formatGermanDate } from "@/lib/calculations/noticePeriodBGB";
import { Download, Printer, Copy, Check, FileCheck } from "lucide-react";

interface LetterPreviewProps {
  data: KuendigungData;
}

export function LetterPreview({ data }: LetterPreviewProps) {
  const [copied, setCopied] = useState(false);

  // jsPDF ist groß und wird erst beim Klick geladen, nicht schon mit der Seite
  const handleDownloadPDF = async () => {
    const { generateKuendigungPDF } = await import("@/lib/pdf/generateKuendigungPDF");
    generateKuendigungPDF(data);
  };

  const handlePrint = () => {
    window.print();
  };

  const buildPlainText = () => {
    const datumStr = formatGermanDate(data.datum);
    const ort = data.unterschriftOrt || "Ort";
    const austrittStr = formatGermanDate(data.austrittsdatum);

    return `${data.vorname} ${data.nachname}
${data.strasse}
${data.plzOrt}

${data.firma}
${data.ansprechpartner || "Personalabteilung"}
${data.empfaengerStrasse}
${data.empfaengerPlzOrt}

${ort}, den ${datumStr}

Betreff: ${getSubject(data.kuendigungsart)}${data.personalnummer ? ` (Personalnummer: ${data.personalnummer})` : ""}

Sehr geehrte Damen und Herren,

${getMainNoticeText(data, austrittStr)}

${data.arbeitszeugnis ? "Ich bitte Sie um die Ausstellung eines wohlwollenden, qualifizierten Arbeitszeugnisses.\n\n" : ""}${data.resturlaub ? "Meinen verbleibenden Resturlaub sowie Überstunden bitte ich mir bis zum Austrittstermin zu gewähren bzw. finanziell abzugelten.\n\n" : ""}${data.bestaetigung ? "Bitte bestätigen Sie mir den Erhalt dieses Kündigungsschreibens sowie das Beendigungsdatum schriftlich.\n\n" : ""}Für die bisherige Zusammenarbeit bedanke ich mich herzlich.

Mit freundlichen Grüßen,

${data.vorname} ${data.nachname}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(buildPlainText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const austrittStr = formatGermanDate(data.austrittsdatum);
  const datumStr = formatGermanDate(data.datum);
  const ortStr = data.unterschriftOrt || (data.plzOrt ? data.plzOrt.replace(/^[0-9\s]+/, "") : "Ort");

  const metaInfo = [
    data.personalnummer ? `Personalnummer: ${data.personalnummer}` : null,
    data.eintrittsdatum ? `Eintrittsdatum: ${formatGermanDate(data.eintrittsdatum, "short")}` : null,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <div className="space-y-3">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 text-white p-3 sm:p-3.5 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2">
          <FileCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Live-Briefvorschau
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 text-slate-200"
            title="Text in die Zwischenablage kopieren"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? "Kopiert!" : "Kopieren"}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 text-slate-200"
            title="Direkt drucken"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Drucken</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:shadow-md hover:shadow-emerald-500/25 transition-all active:scale-95 duration-150"
            title="PDF herunterladen"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PDF Download</span>
          </button>
        </div>
      </div>

      {/* DIN 5008 Paper Sheet Preview */}
      <div
        id="letter-paper-preview"
        className="relative bg-white rounded-2xl border border-slate-200/90 shadow-md p-4 sm:p-8 md:p-10 font-sans text-xs sm:text-sm text-slate-800 leading-relaxed min-h-[520px] sm:min-h-[580px] break-words max-w-full overflow-hidden"
      >
        {/* Subtle folding marks (DIN 5008 Faltmarken) */}
        <div className="absolute left-1.5 top-[105px] w-2 h-[1px] bg-slate-300 pointer-events-none hidden sm:block" />
        <div className="absolute left-1.5 top-[210px] w-2 h-[1px] bg-slate-300 pointer-events-none hidden sm:block" />

        {/* 1. Return address line (Absenderzeile klein) */}
        <div className="text-[10px] text-slate-400 pb-1 border-b border-slate-100 max-w-sm truncate">
          <span>{data.vorname || "Max"} {data.nachname || "Mustermann"}</span>
          <span> • </span>
          <span>{data.strasse || "Musterstraße 1"}</span>
          <span> • </span>
          <span>{data.plzOrt || "12345 Musterstadt"}</span>
        </div>

        {/* 2. Recipient Address Block */}
        <div className="mt-4 mb-8 min-h-[70px] space-y-0.5 text-slate-900">
          <p className="font-bold">{data.firma || "Musterfirma GmbH"}</p>
          {data.ansprechpartner ? <p className="text-slate-600">{data.ansprechpartner}</p> : null}
          <p>{data.empfaengerStrasse || "Geschäftsführung / Personal"}</p>
          <p>{data.empfaengerPlzOrt || "Musterstraße 10, 10115 Berlin"}</p>
        </div>

        {/* 3. Date & Place (Right aligned) */}
        <div className="text-right text-xs text-slate-500 mb-6">
          {ortStr}, den {datumStr}
        </div>

        {/* 4. Subject Line (Bold) */}
        <div className="mb-6 space-y-1">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">
            {getSubject(data.kuendigungsart)}
          </h3>
          {metaInfo ? <p className="text-xs text-slate-500">{metaInfo}</p> : null}
        </div>

        {/* 5. Salutation */}
        <p className="mb-4">
          {data.ansprechpartner
            ? `Sehr geehrte Damen und Herren, sehr geehrte(r) ${data.ansprechpartner},`
            : "Sehr geehrte Damen und Herren,"}
        </p>

        {/* 6. Body Paragraphs */}
        <div className="space-y-3.5 text-slate-700">
          {renderNoticeParagraph(data, austrittStr)}

          {data.arbeitszeugnis ? (
            <p>
              Zudem bitte ich Sie höflich um die Ausstellung eines wohlwollenden, qualifizierten Arbeitszeugnisses,
              welches sich auf meine Führung und meine Leistungen erstreckt.
            </p>
          ) : null}

          {data.zwischenzeugnis ? (
            <p>Bitte stellen Sie mir zeitnah ein qualifiziertes Zwischenzeugnis aus.</p>
          ) : null}

          {data.resturlaub ? (
            <p>
              Meinen verbleibenden Resturlaub sowie etwaige Überstundenguthaben bitte ich mir bis zum Austrittstermin zu
              gewähren. Sollte dies aus betrieblichen Gründen nicht möglich sein, erbitte ich die entsprechende finanzielle
              Abgeltung.
            </p>
          ) : null}

          {data.freistellung ? (
            <p>
              Ich ersuche Sie um eine widerrufliche bzw. unwiderrufliche Freistellung von der Arbeitsleistung unter
              Fortzahlung der vertraglichen Vergütung bis zum Beendigungszeitpunkt.
            </p>
          ) : null}

          {data.bestaetigung ? (
            <p>
              Bitte bestätigen Sie mir den Erhalt dieses Kündigungsschreibens sowie das Beendigungsdatum schriftlich.
            </p>
          ) : null}

          <p>
            Ich bedanke mich für die bisherige Zusammenarbeit und wünsche dem Unternehmen sowie allen Kolleginnen und
            Kollegen für die Zukunft weiterhin viel Erfolg.
          </p>
        </div>

        {/* 7. Closing & Signature */}
        <div className="mt-8 space-y-12">
          <p>Mit freundlichen Grüßen,</p>
          <div className="border-t border-slate-300 w-48 pt-1.5 text-xs text-slate-500">
            {data.vorname || "Vorname"} {data.nachname || "Nachname"}
          </div>
        </div>

        {/* 8. Employer receipt acknowledgement slip if requested */}
        {data.bestaetigung ? (
          <div className="mt-10 pt-4 border-t border-dashed border-slate-300 text-[11px] text-slate-500 space-y-1.5">
            <p className="font-bold text-slate-700">
              Empfangsbestätigung des Arbeitgebers (optional bei persönlicher Übergabe):
            </p>
            <p>Das vorstehende Kündigungsschreiben wurde am _______________ persönlich übergeben / erhalten.</p>
            <p className="pt-2 text-slate-400">Datum, Stempel &amp; Unterschrift Arbeitgeber</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function getSubject(art: Kuendigungsart): string {
  switch (art) {
    case "probezeit":
      return "Kündigung meines Arbeitsvertrages in der Probezeit";
    case "fristlos":
      return "Außerordentliche, fristlose Kündigung meines Arbeitsvertrages";
    case "aufhebung":
      return "Bitte um Abschluss eines Aufhebungsvertrages";
    case "ordentlich":
    default:
      return "Kündigung meines Arbeitsvertrages";
  }
}

function getMainNoticeText(data: KuendigungData, austrittStr: string): string {
  if (data.kuendigungsart === "probezeit") {
    return `hiermit kündige ich mein mit Ihnen bestehendes Arbeitsverhältnis ordentlich und fristgerecht innerhalb der vereinbarten Probezeit zum ${austrittStr}.${data.hilfsweiseZumNaechstmoeglichen ? " Hilfsweise kündige ich zum nächstmöglichen Termin." : ""}`;
  }
  if (data.kuendigungsart === "fristlos") {
    return "hiermit kündige ich das mit Ihnen bestehende Arbeitsverhältnis aus wichtigem Grund außerordentlich und mit sofortiger Wirkung, hilfsweise zum nächstzulässigen Termin.";
  }
  if (data.kuendigungsart === "aufhebung") {
    return `hiermit bitte ich Sie um die einvernehmliche Auflösung meines Arbeitsverhältnisses im Rahmen eines Aufhebungsvertrages zum ${austrittStr}.`;
  }
  return `hiermit kündige ich mein bestehendes Arbeitsverhältnis ordentlich und fristgerecht zum ${austrittStr}.${data.hilfsweiseZumNaechstmoeglichen ? " Hilfsweise kündige ich zum nächstmöglichen Zeitpunkt." : ""}`;
}

function renderNoticeParagraph(data: KuendigungData, austrittStr: string) {
  if (data.kuendigungsart === "probezeit") {
    return (
      <p>
        <span>hiermit kündige ich mein mit Ihnen bestehendes Arbeitsverhältnis ordentlich und fristgerecht innerhalb der vereinbarten Probezeit zum </span>
        <strong>{austrittStr}</strong>
        <span>.{data.hilfsweiseZumNaechstmoeglichen ? " Hilfsweise kündige ich zum nächstmöglichen Termin." : ""}</span>
      </p>
    );
  }

  if (data.kuendigungsart === "fristlos") {
    return (
      <p>
        <span>hiermit kündige ich das mit Ihnen bestehende Arbeitsverhältnis aus wichtigem Grund außerordentlich und mit sofortiger Wirkung, hilfsweise zum nächstzulässigen Termin.</span>
      </p>
    );
  }

  if (data.kuendigungsart === "aufhebung") {
    return (
      <p>
        <span>hiermit bitte ich Sie um die einvernehmliche Auflösung meines Arbeitsverhältnisses im Rahmen eines Aufhebungsvertrages zum </span>
        <strong>{austrittStr}</strong>
        <span>.</span>
      </p>
    );
  }

  return (
    <p>
      <span>hiermit kündige ich mein bestehendes Arbeitsverhältnis ordentlich und fristgerecht zum </span>
      <strong>{austrittStr}</strong>
      <span>.{data.hilfsweiseZumNaechstmoeglichen ? " Hilfsweise kündige ich zum nächstmöglichen Zeitpunkt." : ""}</span>
    </p>
  );
}
