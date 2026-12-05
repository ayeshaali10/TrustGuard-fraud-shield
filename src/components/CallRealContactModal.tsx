import React, { useState } from 'react';
import { PhoneCall, ShieldCheck, HeartHandshake, CheckCircle } from 'lucide-react';

interface CallRealContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  guardianName: string;
  guardianPhone: string;
  guardianRelation: string;
}

export const CallRealContactModal: React.FC<CallRealContactModalProps> = ({
  isOpen,
  onClose,
  guardianName,
  guardianPhone,
  guardianRelation,
}) => {
  const [callInitiated, setCallInitiated] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl max-w-lg w-full p-6 sm:p-7 text-[#1F2933] shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-[#E5F3EC] text-[#1F5E4B] rounded-xl border border-[#D1E7DD]">
            <HeartHandshake className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1F2933]">Call Real Saved Family Member</h3>
            <p className="text-xs sm:text-sm text-[#64748B]">Bypass spoofed numbers & AI voice clones completely</p>
          </div>
        </div>

        <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-5 mb-4 text-center">
          <p className="text-xs uppercase tracking-wider text-[#64748B] font-bold mb-1">
            Verified Emergency Contact ({guardianRelation})
          </p>
          <h4 className="text-2xl font-black text-[#1F2933] mb-1">{guardianName}</h4>
          <p className="font-mono text-xl text-[#1F5E4B] font-bold bg-[#E5F3EC] inline-block px-4 py-1.5 rounded-lg border border-[#BCE1D1] my-2">
            {guardianPhone}
          </p>
          <p className="text-xs text-[#475569] mt-2">
            This number is saved in your secure family contact list and cannot be spoofed by an incoming call.
          </p>
        </div>

        <div className="space-y-3 mb-4">
          {!callInitiated ? (
            <a
              href={`tel:${guardianPhone.replace(/\s+/g, '')}`}
              onClick={() => setCallInitiated(true)}
              className="w-full py-4 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-black text-lg flex items-center justify-center gap-3 transition shadow-sm"
            >
              <PhoneCall className="w-6 h-6 animate-bounce" />
              <span>Call {guardianName} Now</span>
            </a>
          ) : (
            <div className="bg-[#E5F3EC] border border-[#BCE1D1] rounded-xl p-4 text-center">
              <CheckCircle className="w-8 h-8 text-[#1F5E4B] mx-auto mb-2" />
              <p className="text-base font-bold text-[#144738]">
                Connecting to {guardianName}...
              </p>
              <p className="text-xs text-[#334155] mt-1">
                Tell them you received a suspicious call. You are safe.
              </p>
            </div>
          )}

          <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD1] flex items-center gap-2.5 text-xs text-[#475569]">
            <ShieldCheck className="w-4 h-4 text-[#1F5E4B] shrink-0" />
            <span>Reminder: Hang up the suspicious caller before dialing your real family member.</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2 text-[#64748B] hover:text-[#1F2933] text-xs font-semibold text-center"
        >
          Close Window
        </button>
      </div>
    </div>
  );
};
