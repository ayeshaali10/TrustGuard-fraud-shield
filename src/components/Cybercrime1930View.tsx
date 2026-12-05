import React, { useState } from 'react';
import {
  FileText,
  Download,
  Copy,
  Check,
  ShieldAlert,
  PhoneCall,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { AnalysisResult, GuardianSettings } from '../types';

interface Cybercrime1930ViewProps {
  analysis: AnalysisResult;
  transcript: string;
  guardianSettings: GuardianSettings;
  onClose?: () => void;
}

export const Cybercrime1930View: React.FC<Cybercrime1930ViewProps> = ({
  analysis,
  transcript,
  guardianSettings,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  const incidentId = `TG-1930-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
  const dateFormatted = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });

  const reportText = `================================================================================
NATIONAL CYBER CRIME REPORTING PORTAL (1930) — INCIDENT DOSSIER
Generated via TrustGuard Scam Shield
================================================================================

INCIDENT IDENTIFIER: ${incidentId}
DATE & TIME: ${dateFormatted}
SEVERITY LEVEL: ${analysis.risk_score >= 65 ? 'CRITICAL (HIGH RISK SCAM)' : 'EVALUATION'}
CATEGORY: ${analysis.scam_type}

--------------------------------------------------------------------------------
1. SUSPECT / CALLER DETAILS
--------------------------------------------------------------------------------
- Extracted Scammer UPI ID(s): ${
    analysis.extracted_entities.upi_ids.length > 0
      ? analysis.extracted_entities.upi_ids.join(', ')
      : 'None detected in speech'
  }
- Suspect Calling Number(s): ${
    analysis.extracted_entities.phone_numbers.length > 0
      ? analysis.extracted_entities.phone_numbers.join(', ')
      : 'Masked VoIP / Spoofed Caller ID'
  }
- Impersonated Agencies: ${
    analysis.extracted_entities.authorities_claimed.length > 0
      ? analysis.extracted_entities.authorities_claimed.join(', ')
      : 'Unspecified'
  }
- Demanded Extortion Amount: ${
    analysis.extracted_entities.demanded_amount || 'Immediate fund transfer demanded'
  }

--------------------------------------------------------------------------------
2. MANIPULATION ANALYSIS & LEGAL NOTICE
--------------------------------------------------------------------------------
- Danger Level: ${analysis.risk_score} / 100
- Key Red Flags:
${analysis.red_flags.map((flag, idx) => `  [${idx + 1}] ${flag}`).join('\n')}

- Legal Finding:
  "Digital Arrest" is a complete legal fiction without any statutory basis in the
  Indian Penal Code (IPC), Bharatiya Nyaya Sanhita (BNS), or Code of Criminal Procedure (CrPC).
  Law enforcement agencies never conduct video-conferencing custodial interrogations
  or demand funds transfers to 'clearance accounts'.

--------------------------------------------------------------------------------
3. RECORDED CALL TRANSCRIPT
--------------------------------------------------------------------------------
"${transcript || 'No transcript text recorded.'}"

--------------------------------------------------------------------------------
4. PROTECTIVE ACTIONS TAKEN BY TRUSTGUARD
--------------------------------------------------------------------------------
- Real-time plain-English warning shown to user
- Family Safe-Word challenge initiated (${guardianSettings.safeWord})
- Direct family verification enabled (${guardianSettings.guardianName} @ ${guardianSettings.guardianPhone})
- Emergency 60-Second UPI Payment Pause triggered

--------------------------------------------------------------------------------
5. OFFICIAL HELPLINE
--------------------------------------------------------------------------------
- National Cyber Crime Helpline: Dial 1930 immediately (Toll-Free 24x7)
- Official Website: https://cybercrime.gov.in
================================================================================
`;

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `Cybercrime_1930_Dossier_${incidentId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadJson = () => {
    const jsonDossier = {
      incidentId,
      timestamp: dateFormatted,
      riskScore: analysis.risk_score,
      scamType: analysis.scam_type,
      extractedEntities: analysis.extracted_entities,
      redFlags: analysis.red_flags,
      plainEnglishAdvice: analysis.plain_english_advice,
      fullTranscript: transcript,
      guardianContact: {
        name: guardianSettings.guardianName,
        phone: guardianSettings.guardianPhone,
      },
      legalNotice: 'Legal fiction of Digital Arrest and extortion attempt.',
    };

    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(jsonDossier, null, 2)], {
      type: 'application/json',
    });
    element.href = URL.createObjectURL(file);
    element.download = `Cybercrime_1930_Dossier_${incidentId}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleCopyClipboard = () => {
    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 sm:p-7 text-[#1F2933] shadow-sm max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD1]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#FDECE6] text-[#C84B31] rounded-xl border border-[#FCA5A5]">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-[#1F2933]">1930 Cybercrime Incident Report</h3>
              <span className="text-xs bg-[#FDECE6] text-[#8B1E0F] border border-[#FCA5A5] px-2.5 py-0.5 rounded-full font-mono font-bold">
                {incidentId}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Clean structured summary ready for cybercrime.gov.in or Police FIR
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-[#64748B] hover:text-[#1F2933] text-2xl font-bold px-2 py-1"
          >
            ×
          </button>
        )}
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleDownloadTxt}
            className="py-2.5 px-4 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-bold flex items-center gap-1.5 transition shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download .TXT</span>
          </button>
          <button
            onClick={handleDownloadJson}
            className="py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#334155] border border-[#E8DFD1] font-bold flex items-center gap-1.5 transition shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download .JSON</span>
          </button>
          <button
            onClick={handleCopyClipboard}
            className="py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#334155] border border-[#E8DFD1] font-bold flex items-center gap-1.5 transition shadow-xs"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#1F5E4B]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copied ? 'Copied to Clipboard' : 'Copy Text'}</span>
          </button>
        </div>

        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noreferrer"
          className="text-[#1F5E4B] hover:underline font-bold flex items-center gap-1.5"
        >
          <span>Official cybercrime.gov.in</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Dossier Preview Container */}
      <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E8DFD1] font-mono text-xs text-[#1F2933] leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto select-all">
        {reportText}
      </div>

      {/* Footer Info */}
      <div className="pt-3 border-t border-[#E8DFD1] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <div className="flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-[#1F5E4B] shrink-0" />
          <span>
            National Cybercrime Helpline: <strong>Dial 1930</strong> (Free 24x7 in India)
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[#64748B]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E4B]" />
          <span>Generated automatically from your recorded call</span>
        </div>
      </div>
    </div>
  );
};
