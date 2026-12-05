import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneOff,
  KeyRound,
  PhoneCall,
  Bot,
  Lock,
  Info,
  AlertTriangle,
} from 'lucide-react';
import { AnalysisResult } from '../types';

interface PanicBannerProps {
  analysis: AnalysisResult;
  onOpenSafeWord: () => void;
  onOpenCallReal: () => void;
  onOpenDecoyBot: () => void;
  onLockUpi: () => void;
  onHangUpCall: () => void;
  guardianName: string;
}

export const PanicBanner: React.FC<PanicBannerProps> = ({
  analysis,
  onOpenSafeWord,
  onOpenCallReal,
  onOpenDecoyBot,
  onLockUpi,
  onHangUpCall,
  guardianName,
}) => {
  const isHighRisk = analysis.risk_score >= 65;

  // Safe or Low Risk State (< 65%)
  if (!isHighRisk) {
    return (
      <div className="bg-[#E5F3EC] border-2 border-[#BCE1D1] rounded-2xl p-6 text-[#1F2933] shadow-sm flex flex-col justify-between h-full min-h-[460px]">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-[#D1E7DD]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1F5E4B] animate-pulse" />
              <span className="text-xs uppercase font-extrabold tracking-wider text-[#1F5E4B]">
                Live Safety Verdict
              </span>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#D4EDE2] text-[#144738] border border-[#BCE1D1]">
              Status: Verified Safe
            </span>
          </div>

          {/* Large Calm Green Shield */}
          <div className="my-7 text-center">
            <div className="w-24 h-24 rounded-3xl bg-[#D4EDE2] border-2 border-[#BCE1D1] flex items-center justify-center mx-auto mb-4 text-[#1F5E4B] shadow-sm">
              <ShieldCheck className="w-14 h-14" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#144738]">
              Everything Looks Safe
            </h3>
            <p className="text-[#1F5E4B] font-semibold text-sm mt-1">
              {analysis.scam_type || 'Normal, verified communication'}
            </p>
          </div>

          {/* Warm Reassuring Advice Box */}
          <div className="bg-white border border-[#D1E7DD] rounded-xl p-4.5 shadow-sm text-left">
            <p className="text-[#1F2933] text-sm sm:text-base leading-relaxed font-medium">
              {analysis.plain_english_advice ||
                'No scam patterns or pressure tactics detected. You are safe.'}
            </p>
            <div className="mt-3 pt-3 border-t border-[#E8DFD1] text-xs text-[#475569] flex items-center gap-2">
              <Info className="w-4 h-4 text-[#1F5E4B] shrink-0" />
              <span>
                Remember: Genuine banks and police officers will <strong>never</strong> ask for your password, PIN, or OTP over the phone.
              </span>
            </div>
          </div>
        </div>

        {/* Quick Family Contact Reassurance */}
        <div className="mt-6 pt-4 border-t border-[#D1E7DD] flex items-center justify-between">
          <span className="text-xs text-[#475569]">Need quick reassurance?</span>
          <button
            onClick={onOpenCallReal}
            className="text-xs font-bold text-[#1F5E4B] hover:text-[#144738] flex items-center gap-1.5 bg-white border border-[#1F5E4B]/40 px-3.5 py-1.5 rounded-xl shadow-xs transition"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call {guardianName}</span>
          </button>
        </div>
      </div>
    );
  }

  // Dangerous / Scam State (Risk >= 65%)
  let trickExplanation =
    'The caller is trying to frighten you into making a hasty decision before you have time to speak with your family.';

  const scamLower = (analysis.scam_type || '').toLowerCase();
  const redFlagsLower = (analysis.red_flags || []).join(' ').toLowerCase();

  if (scamLower.includes('police') || scamLower.includes('arrest') || scamLower.includes('cbi') || redFlagsLower.includes('digital arrest')) {
    trickExplanation =
      'Under Indian law, there is NO legal process called "Digital Arrest". Real Police and CBI officers CANNOT arrest anyone over phone or video calls, and NEVER demand money or bank transfers.';
  } else if (scamLower.includes('voice') || scamLower.includes('relative') || scamLower.includes('accident') || redFlagsLower.includes('voice clone')) {
    trickExplanation =
      'Scammers use computer programs to copy your relative’s voice with crying or shouting. Real police never demand quick UPI bail transfers on the phone.';
  } else if (scamLower.includes('electricity') || scamLower.includes('power') || scamLower.includes('bill')) {
    trickExplanation =
      'Threatening that your home power will be cut off tonight is a common trick to rush you into sending money to a stranger’s UPI address.';
  }

  return (
    <div className="bg-[#FDECE6] border-2 border-[#C84B31] rounded-2xl p-6 text-[#1F2933] shadow-md shadow-red-100 flex flex-col justify-between h-full min-h-[460px] animate-pulse-border">
      <div>
        {/* Top Danger Bar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-[#FCA5A5]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C84B31] animate-ping" />
            <span className="text-xs uppercase font-extrabold tracking-wider text-white bg-[#C84B31] px-3 py-1 rounded-full shadow-xs">
              ⚠️ DANGER: FAKE CALL DETECTED
            </span>
          </div>

          {/* Quick Hang Up Button */}
          <button
            onClick={onHangUpCall}
            className="py-1.5 px-3.5 rounded-xl bg-[#C84B31] hover:bg-[#B03D26] text-white font-extrabold text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <PhoneOff className="w-3.5 h-3.5" />
            <span>Hang Up Now</span>
          </button>
        </div>

        {/* Big Alert Heading */}
        <div className="my-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-[#C84B31] text-white rounded-2xl shrink-0 mt-0.5 shadow-sm">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#8B1E0F] leading-tight">
                {analysis.scam_type || 'High Danger Scam Call'}
              </h3>
              <p className="text-[#C84B31] font-bold text-xs mt-0.5">
                Threat Level: High ({analysis.risk_score}%)
              </p>
            </div>
          </div>
        </div>

        {/* Plain-English Truth: How the trick works */}
        <div className="bg-[#FEF3D6] border border-[#FDE68A] rounded-xl p-4 mb-3.5 text-left shadow-xs">
          <div className="flex items-center gap-1.5 text-[#92400E] font-bold text-xs uppercase tracking-wider mb-1">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Important Legal Truth:</span>
          </div>
          <p className="text-[#78350F] text-sm font-semibold leading-relaxed">
            {trickExplanation}
          </p>
        </div>

        {/* Plain-English Action Advice */}
        <div className="bg-white border-2 border-[#FCA5A5] rounded-xl p-4 mb-4 text-left shadow-xs">
          <p className="text-[#1F2933] text-base sm:text-lg font-black leading-snug">
            {analysis.plain_english_advice ||
              'Hang up right now. You are safe. Do not send any money.'}
          </p>
        </div>
      </div>

      {/* 3 Big Action Buttons */}
      <div className="pt-3 border-t border-[#FCA5A5]/80 space-y-2.5">
        <div className="text-[11px] uppercase font-bold text-[#8B1E0F] tracking-wider">
          Take Safe Action:
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Button 1: Verify Family Safe-Word */}
          <button
            onClick={onOpenSafeWord}
            className="p-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>Verify Safe-Word</span>
          </button>

          {/* Button 2: Hand Off to AI Decoy Bot */}
          <button
            onClick={onOpenDecoyBot}
            className="p-3 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <Bot className="w-4 h-4 shrink-0" />
            <span>AI Decoy Bot</span>
          </button>

          {/* Button 3: Lock UPI Payments */}
          <button
            onClick={onLockUpi}
            className="p-3 rounded-xl bg-[#C84B31] hover:bg-[#B03D26] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition"
          >
            <Lock className="w-4 h-4 shrink-0" />
            <span>Lock UPI Payments</span>
          </button>
        </div>

        {/* Emergency Real Contact Shortcut */}
        <div className="flex items-center justify-between text-xs pt-1">
          <button
            onClick={onOpenCallReal}
            className="text-[#1F5E4B] hover:text-[#184A3B] font-bold flex items-center gap-1.5"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call {guardianName} Directly</span>
          </button>

          <button
            onClick={onHangUpCall}
            className="text-[#64748B] hover:text-[#1F2933] underline"
          >
            Dismiss / Reset
          </button>
        </div>
      </div>
    </div>
  );
};
