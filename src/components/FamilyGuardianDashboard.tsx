import React, { useState } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Lock,
  Unlock,
  KeyRound,
  FileSpreadsheet,
  History,
  Smartphone,
  Eye,
  Check,
} from 'lucide-react';
import { AnalysisResult, GuardianSettings, BlockedTransactionRecord } from '../types';

interface FamilyGuardianDashboardProps {
  currentAnalysis: AnalysisResult;
  transcript: string;
  guardianSettings: GuardianSettings;
  onUpdateSettings: (newSettings: Partial<GuardianSettings>) => void;
  blockedHistory: BlockedTransactionRecord[];
  onOpenReport: () => void;
}

export const FamilyGuardianDashboard: React.FC<FamilyGuardianDashboardProps> = ({
  currentAnalysis,
  transcript,
  guardianSettings,
  onUpdateSettings,
  blockedHistory,
  onOpenReport,
}) => {
  const isHighRisk = currentAnalysis.risk_score >= 65;
  const isMediumRisk = currentAnalysis.risk_score >= 35 && currentAnalysis.risk_score < 65;

  const [editSafeWord, setEditSafeWord] = useState(guardianSettings.safeWord);
  const [editPhone, setEditPhone] = useState(guardianSettings.guardianPhone);
  const [editPin, setEditPin] = useState(guardianSettings.emergencyPIN);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveConfigs = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      safeWord: editSafeWord.trim() || 'BlueMango',
      guardianPhone: editPhone.trim() || '+91 98765 43210',
      emergencyPIN: editPin.trim() || '4829',
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 text-[#1F2933] animate-in fade-in max-w-6xl mx-auto">
      {/* Top Banner: Parent Phone Live Status */}
      <div
        className={`rounded-2xl p-6 border-2 transition-all shadow-sm ${
          isHighRisk
            ? 'bg-[#FDECE6] border-[#C84B31] shadow-red-100'
            : isMediumRisk
            ? 'bg-[#FEF3D6] border-[#FDE68A]'
            : 'bg-[#E5F3EC] border-[#BCE1D1]'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`p-3.5 rounded-2xl shrink-0 ${
                isHighRisk
                  ? 'bg-[#C84B31] text-white animate-pulse'
                  : isMediumRisk
                  ? 'bg-[#D97706] text-white'
                  : 'bg-[#1F5E4B] text-white shadow-xs'
              }`}
            >
              <Smartphone className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-extrabold tracking-wider bg-white text-[#334155] px-3 py-0.5 rounded-full border border-[#E8DFD1]">
                  Parent Phone Status
                </span>
                <span className="text-xs text-[#64748B]">Protected Connection</span>
              </div>
              <h2 className="text-2xl font-black mt-1 text-[#1F2933]">
                {isHighRisk
                  ? '🚨 PARENT IS RECEIVING A SUSPICIOUS SCAM CALL'
                  : isMediumRisk
                  ? '⚠️ Suspicious Call Detected on Parent Phone'
                  : '✅ Parent Is Safe — No Scam Activity'}
              </h2>
              <p className="text-sm text-[#475569] mt-0.5">
                Current Threat Level: <span className="font-bold text-[#1F2933]">{currentAnalysis.risk_score}%</span> —{' '}
                <span className="italic">{currentAnalysis.scam_type}</span>
              </p>
            </div>
          </div>

          {/* 1-Tap Remote Freeze Parent UPI */}
          <button
            onClick={() => onUpdateSettings({ remoteLockActive: !guardianSettings.remoteLockActive })}
            className={`py-3.5 px-6 rounded-xl font-extrabold text-base flex items-center justify-center gap-2.5 transition shadow-sm ${
              guardianSettings.remoteLockActive
                ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                : 'bg-[#C84B31] hover:bg-[#B03D26] text-white'
            }`}
          >
            {guardianSettings.remoteLockActive ? (
              <>
                <Unlock className="w-5 h-5" />
                <span>UNFREEZE PARENT UPI</span>
              </>
            ) : (
              <>
                <Lock className="w-5 h-5" />
                <span>REMOTE FREEZE PARENT UPI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Control Center & Live Intercepts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Guardian Settings & Safe-Word */}
        <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-2 text-[#1F5E4B] pb-3 border-b border-[#E8DFD1]">
            <Shield className="w-5 h-5" />
            <h3 className="font-bold text-base text-[#1F2933]">Guardian Safety Protocols</h3>
          </div>

          <form onSubmit={handleSaveConfigs} className="space-y-4 text-xs">
            <div>
              <label className="block text-[#334155] font-bold uppercase tracking-wider mb-1">
                Family Secret Safe-Word:
              </label>
              <input
                type="text"
                value={editSafeWord}
                onChange={(e) => setEditSafeWord(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 text-sm text-[#1F5E4B] font-mono font-bold focus:outline-none focus:border-[#1F5E4B]"
              />
              <span className="text-[11px] text-[#64748B] mt-1 block">
                Parent can challenge caller with this word during voice clone calls.
              </span>
            </div>

            <div>
              <label className="block text-[#334155] font-bold uppercase tracking-wider mb-1">
                Guardian Emergency Mobile:
              </label>
              <input
                type="text"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 text-sm text-[#1F2933] font-mono font-bold focus:outline-none focus:border-[#1F5E4B]"
              />
              <span className="text-[11px] text-[#64748B] mt-1 block">
                One-tap dialed when parent presses "Call Rahul".
              </span>
            </div>

            <div>
              <label className="block text-[#334155] font-bold uppercase tracking-wider mb-1">
                Emergency PIN to Unlock (Demo: 4829):
              </label>
              <input
                type="text"
                maxLength={6}
                value={editPin}
                onChange={(e) => setEditPin(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 text-sm text-[#D97706] font-mono font-bold tracking-widest focus:outline-none focus:border-[#1F5E4B]"
              />
              <span className="text-[11px] text-[#64748B] mt-1 block">
                Secret PIN to authorize UPI unlock.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              {saveSuccess ? <Check className="w-4 h-4 text-white" /> : null}
              <span>{saveSuccess ? 'Settings Updated!' : 'Save Guardian Security Config'}</span>
            </button>
          </form>

          {/* Quick 1930 Cybercrime Dossier Export */}
          <div className="pt-4 border-t border-[#E8DFD1]">
            <button
              onClick={onOpenReport}
              className="w-full py-3 rounded-xl bg-white hover:bg-[#FAF7F2] text-[#1F2933] border border-[#E8DFD1] font-bold text-xs flex items-center justify-center gap-2 transition shadow-xs"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#1F5E4B]" />
              <span>Export Official 1930 Cybercrime Dossier</span>
            </button>
          </div>
        </div>

        {/* Center & Right Column: Live Intercept Transcript & Blocked UPI Log */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Transcript View */}
          <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD1] mb-3">
              <div className="flex items-center gap-2 text-[#1F5E4B]">
                <Eye className="w-5 h-5" />
                <h3 className="font-bold text-base text-[#1F2933]">Live Call Audio Monitor</h3>
              </div>
              <span className="text-xs bg-[#FAF7F2] text-[#475569] px-3 py-1 rounded-full border border-[#E8DFD1] font-medium">
                Auto-Synced Audio Feed
              </span>
            </div>

            <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#E8DFD1] font-mono text-xs text-[#334155] max-h-48 overflow-y-auto leading-relaxed">
              {transcript ? (
                <span>{transcript}</span>
              ) : (
                <span className="text-[#94A3B8] italic">No incoming audio or transcript at this moment.</span>
              )}
            </div>

            {/* Extracted Flags */}
            <div className="mt-3.5 flex flex-wrap gap-2">
              {currentAnalysis.extracted_entities.authorities_claimed.map((auth, i) => (
                <span
                  key={i}
                  className="bg-[#FDECE6] border border-[#FCA5A5] text-[#8B1E0F] text-xs px-2.5 py-1 rounded-full font-semibold"
                >
                  Impersonated: {auth}
                </span>
              ))}
              {currentAnalysis.extracted_entities.demanded_amount && (
                <span className="bg-[#FEF3D6] border border-[#FDE68A] text-[#78350F] text-xs px-2.5 py-1 rounded-full font-semibold">
                  Demanded: {currentAnalysis.extracted_entities.demanded_amount}
                </span>
              )}
              {currentAnalysis.extracted_entities.upi_ids.map((upi, i) => (
                <span
                  key={i}
                  className="bg-[#FAF7F2] border border-[#E8DFD1] text-[#1F2933] text-xs px-2.5 py-1 rounded-full font-mono font-bold"
                >
                  Scammer UPI: {upi}
                </span>
              ))}
            </div>
          </div>

          {/* Blocked UPI Transaction History */}
          <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD1] mb-3">
              <div className="flex items-center gap-2 text-[#1F5E4B]">
                <History className="w-5 h-5" />
                <h3 className="font-bold text-base text-[#1F2933]">Blocked Fraud Transfers Log</h3>
              </div>
              <span className="text-xs text-[#64748B] font-mono font-bold">
                {blockedHistory.length} Interceptions
              </span>
            </div>

            {blockedHistory.length === 0 ? (
              <div className="text-center py-6 text-[#94A3B8] text-xs italic">
                No fraudulent payments intercepted yet. Simulated transfers are guarded.
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {blockedHistory.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-3 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#C84B31]">{item.amount}</span>
                        <span className="text-[#334155] font-mono">→ {item.payeeUpi}</span>
                      </div>
                      <p className="text-[11px] text-[#64748B] mt-0.5">{item.reason}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[#94A3B8] font-mono block">{item.timestamp}</span>
                      <span className="text-[#1F5E4B] font-bold text-[11px]">SAFELY BLOCKED</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
