import React, { useState } from 'react';
import {
  Bot,
  Volume2,
  Copy,
  Check,
  ShieldAlert,
  Sparkles,
  Phone,
  CreditCard,
  Building,
} from 'lucide-react';
import { ExtractedEntities } from '../types';

interface DecoyBotViewProps {
  defaultDecoyReply: string;
  scamType: string;
  extractedEntities: ExtractedEntities;
  onClose?: () => void;
}

const PRESET_DECOYS = [
  {
    label: 'Hearing Aid / Glasses Excuse (Universal Staller)',
    text: "Sir, my hearing aid battery is very weak and my reading spectacles are in the other room. Can you please repeat your police station address so my son can come visit you there right now?",
  },
  {
    label: 'Slow Banking / OTP Confusion (UPI Blocker)',
    text: "Beta, my phone screen is flickering and my banking app is asking for your childhood nickname and our secret family password. What was it again?",
  },
  {
    label: 'Advocate Daughter Extension (Authority Trap)',
    text: "Officer, my daughter is an advocate and just arrived in the driveway. She is connecting her phone to this speaker right now to take your station diary entry number.",
  },
  {
    label: 'WiFi Router Restart Delay (Time Gainer)',
    text: "Hello? Hello? The WiFi router just rebooted for security updates. Please hold on for 3 minutes while the connection re-establishes.",
  },
];

export const DecoyBotView: React.FC<DecoyBotViewProps> = ({
  defaultDecoyReply,
  scamType,
  extractedEntities,
  onClose,
}) => {
  const [selectedText, setSelectedText] = useState(
    defaultDecoyReply || PRESET_DECOYS[0].text
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState<string | null>(null);

  const handleSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.88; // gentle, slower elderly pace
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleCopyUpi = (upi: string) => {
    navigator.clipboard.writeText(upi);
    setCopiedUpi(upi);
    setTimeout(() => setCopiedUpi(null), 2000);
  };

  return (
    <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 sm:p-7 text-[#1F2933] shadow-sm max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD1]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#FEF3D6] text-[#D97706] rounded-xl border border-[#FDE68A]">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-[#1F2933]">AI Decoy Staller Bot</h3>
              <span className="text-xs bg-[#FEF3D6] text-[#78350F] border border-[#FDE68A] px-2.5 py-0.5 rounded-full font-bold">
                Active Stalling Shield
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Stalls the scammer with polite, confused responses while logging their UPI and phone evidence.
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

      {/* Featured Decoy Line Box in Soft Butter */}
      <div className="bg-[#FEF3D6] border-2 border-[#FDE68A] rounded-2xl p-5 sm:p-6 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#92400E] uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#D97706]" />
            Polite Stalling Response (Read Aloud or Play to Caller):
          </span>
          <button
            onClick={() => handleCopy(selectedText)}
            className="text-xs bg-white hover:bg-[#FAF7F2] text-[#78350F] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-[#FDE68A] transition shadow-xs"
          >
            {copiedText ? (
              <Check className="w-3.5 h-3.5 text-[#1F5E4B]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedText ? 'Copied' : 'Copy Response'}</span>
          </button>
        </div>

        <p className="text-lg sm:text-xl text-[#1F2933] font-semibold leading-relaxed bg-white p-5 rounded-xl border border-[#FDE68A]">
          "{selectedText}"
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {!isSpeaking ? (
            <button
              onClick={() => handleSpeak(selectedText)}
              className="py-3 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-extrabold flex items-center gap-2.5 transition shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
              <span>Speak Decoy Line Aloud (Elderly Voice)</span>
            </button>
          ) : (
            <button
              onClick={handleStopSpeaking}
              className="py-3 px-6 rounded-xl bg-[#C84B31] hover:bg-[#B03D26] text-white font-extrabold flex items-center gap-2.5 transition animate-pulse shadow-sm"
            >
              <Volume2 className="w-5 h-5" />
              <span>Stop Speaking</span>
            </button>
          )}
          <span className="text-xs text-[#78350F]">
            Plays gentle, slow elderly voice to waste scammer's time.
          </span>
        </div>
      </div>

      {/* Alternative Stalling Scripts */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#334155] mb-2.5">
          Select Alternative Stalling Tactic:
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {PRESET_DECOYS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedText(item.text)}
              className={`text-left p-3.5 rounded-xl border text-sm transition ${
                selectedText === item.text
                  ? 'bg-[#FEF3D6] border-[#D97706] text-[#78350F] shadow-xs'
                  : 'bg-white border-[#E8DFD1] text-[#334155] hover:bg-[#FAF7F2]'
              }`}
            >
              <div className="font-bold text-xs text-[#B45309] mb-1">
                {item.label}
              </div>
              <p className="text-xs text-[#475569] line-clamp-2">
                "{item.text}"
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Extracted Evidence Log */}
      <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl p-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2933] mb-3 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-[#C84B31]" />
          <span>Extracted Caller Information:</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {/* UPI IDs */}
          <div className="p-3 bg-white rounded-xl border border-[#E8DFD1] shadow-xs">
            <span className="text-[#64748B] font-semibold block mb-1.5 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-[#D97706]" />
              Scammer UPI IDs:
            </span>
            {extractedEntities.upi_ids.length > 0 ? (
              <div className="space-y-1">
                {extractedEntities.upi_ids.map((upi, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between font-mono bg-[#FDECE6] border border-[#FCA5A5] px-2 py-1 rounded text-[#8B1E0F] font-bold"
                  >
                    <span className="truncate">{upi}</span>
                    <button
                      onClick={() => handleCopyUpi(upi)}
                      className="text-xs text-[#8B1E0F] hover:underline ml-2 shrink-0"
                    >
                      {copiedUpi === upi ? '✓' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-[#94A3B8] italic">None mentioned yet</span>
            )}
          </div>

          {/* Phone Numbers */}
          <div className="p-3 bg-white rounded-xl border border-[#E8DFD1] shadow-xs">
            <span className="text-[#64748B] font-semibold block mb-1.5 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#1F5E4B]" />
              Caller Telephone:
            </span>
            {extractedEntities.phone_numbers.length > 0 ? (
              <div className="space-y-1">
                {extractedEntities.phone_numbers.map((ph, i) => (
                  <div
                    key={i}
                    className="font-mono bg-[#FAF7F2] border border-[#E8DFD1] px-2 py-1 rounded text-[#1F2933] font-bold"
                  >
                    {ph}
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-[#94A3B8] italic">Masked or private call</span>
            )}
          </div>

          {/* Claimed Authority */}
          <div className="p-3 bg-white rounded-xl border border-[#E8DFD1] shadow-xs">
            <span className="text-[#64748B] font-semibold block mb-1.5 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-[#1F5E4B]" />
              Impersonated Offices:
            </span>
            {extractedEntities.authorities_claimed.length > 0 ? (
              <div className="space-y-1">
                {extractedEntities.authorities_claimed.map((auth, i) => (
                  <div
                    key={i}
                    className="bg-[#FDECE6] border border-[#FCA5A5] px-2 py-1 rounded text-[#8B1E0F] text-[11px] font-semibold"
                  >
                    {auth}
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-[#94A3B8] italic">None identified</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
