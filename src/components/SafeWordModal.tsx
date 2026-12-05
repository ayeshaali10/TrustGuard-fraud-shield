import React from 'react';
import { KeyRound, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

interface SafeWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  safeWord: string;
  guardianName: string;
  onFailedSafeWord: () => void;
  onPassedSafeWord: () => void;
}

export const SafeWordModal: React.FC<SafeWordModalProps> = ({
  isOpen,
  onClose,
  safeWord,
  guardianName,
  onFailedSafeWord,
  onPassedSafeWord,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl max-w-lg w-full p-6 sm:p-7 text-[#1F2933] shadow-xl relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-[#FEF3D6] text-[#D97706] rounded-xl border border-[#FDE68A]">
            <KeyRound className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1F2933]">Family Safe-Word Test</h3>
            <p className="text-xs sm:text-sm text-[#64748B]">Fast 10-second proof against AI voice clones & imposters</p>
          </div>
        </div>

        <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-4.5 mb-4">
          <p className="text-sm text-[#334155] mb-2 font-medium">
            Ask the caller this exact question right now:
          </p>
          <div className="bg-white border-2 border-[#FDE68A] rounded-xl p-3.5 text-center my-3 shadow-xs">
            <p className="text-lg font-bold text-[#78350F] tracking-wide">
              "What is our family secret safe-word?"
            </p>
          </div>
          <p className="text-xs text-[#64748B]">
            Your agreed family word is: <span className="font-mono font-bold text-[#1F5E4B] bg-[#E5F3EC] px-2.5 py-1 rounded border border-[#BCE1D1] text-sm">{safeWord}</span> (shared only with {guardianName}).
          </p>
        </div>

        <div className="bg-[#FEF3D6] border border-[#FDE68A] rounded-xl p-3.5 mb-5 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <p className="text-xs text-[#78350F] leading-relaxed">
            <strong>Golden Rule:</strong> An AI voice clone or fake police officer will make excuses, stall, or get furious. A real family member will answer or know it immediately.
          </p>
        </div>

        <div className="space-y-2.5">
          <button
            onClick={() => {
              onFailedSafeWord();
              onClose();
            }}
            className="w-full py-3.5 px-5 rounded-xl bg-[#C84B31] hover:bg-[#B03D26] text-white font-extrabold text-base flex items-center justify-center gap-2.5 transition shadow-sm"
          >
            <XCircle className="w-5 h-5 text-white" />
            <span>They Couldn't Answer / Got Angry (Scam!)</span>
          </button>

          <button
            onClick={() => {
              onPassedSafeWord();
              onClose();
            }}
            className="w-full py-3 px-5 rounded-xl bg-[#E5F3EC] hover:bg-[#D4EDE2] text-[#144738] font-bold text-sm flex items-center justify-center gap-2 border border-[#BCE1D1] transition"
          >
            <CheckCircle2 className="w-4 h-4 text-[#1F5E4B]" />
            <span>They Answered "{safeWord}" Correctly</span>
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-3.5 w-full text-center text-xs font-semibold text-[#64748B] hover:text-[#1F2933] py-1.5"
        >
          Close test window
        </button>
      </div>
    </div>
  );
};
