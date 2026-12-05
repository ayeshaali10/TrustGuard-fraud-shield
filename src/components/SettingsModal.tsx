import React, { useState } from 'react';
import { Settings, Key, ShieldCheck, Check, Sparkles, Server, Lock } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('TRUSTGUARD_USER_API_KEY') || '');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('TRUSTGUARD_USER_API_KEY', apiKey.trim());
    } else {
      localStorage.removeItem('TRUSTGUARD_USER_API_KEY');
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl max-w-lg w-full p-6 text-[#1F2933] shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD1]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#E5F3EC] text-[#1F5E4B] rounded-xl border border-[#D1E7DD]">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1F2933]">Settings & AI Engine</h3>
              <p className="text-xs text-[#64748B]">Configure AI keys and privacy preferences</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#64748B] hover:text-[#1F2933] text-2xl font-bold px-2 py-1"
          >
            ×
          </button>
        </div>

        <div className="space-y-4 my-5 text-xs">
          {/* Active Status */}
          <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#334155] flex items-center gap-1.5">
                <Server className="w-4 h-4 text-[#1F5E4B]" />
                Primary AI Model:
              </span>
              <span className="font-bold text-[#1F5E4B] bg-[#E5F3EC] border border-[#BCE1D1] px-2.5 py-0.5 rounded-full">
                Gemini 3.5 Flash Lite
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#334155] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1F5E4B]" />
                Offline Safety Fallback:
              </span>
              <span className="font-bold text-[#144738] bg-[#E5F3EC] border border-[#BCE1D1] px-2.5 py-0.5 rounded-full">
                Active & Standby
              </span>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="bg-[#E5F3EC] border border-[#BCE1D1] rounded-xl p-4 text-[#144738]">
            <div className="font-bold text-sm flex items-center gap-1.5 mb-1">
              <Lock className="w-4 h-4 text-[#1F5E4B]" />
              100% Private & In-Browser Speech
            </div>
            <p className="text-xs text-[#1F5E4B] leading-relaxed">
              Your live call audio is processed directly on your device via the Web Speech API. No audio recordings are ever stored or sold.
            </p>
          </div>

          {/* Custom API Key Override Form */}
          <form onSubmit={handleSave} className="space-y-3">
            <div>
              <label className="block font-bold text-[#334155] uppercase tracking-wider mb-1">
                Custom Gemini API Key (Optional):
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Managed automatically by server (or enter custom key)"
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-3.5 py-2.5 text-xs text-[#1F2933] font-mono focus:outline-none focus:border-[#1F5E4B]"
              />
              <span className="text-[11px] text-[#64748B] mt-1 block">
                Leave blank to use TrustGuard's pre-configured cloud environment key.
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              {saved ? <Check className="w-4 h-4" /> : <Key className="w-4 h-4" />}
              <span>{saved ? 'Settings Saved' : 'Save Key Preferences'}</span>
            </button>
          </form>
        </div>

        <div className="pt-3 border-t border-[#E8DFD1] flex justify-end">
          <button
            onClick={onClose}
            className="py-2 px-5 bg-[#FAF7F2] hover:bg-[#E8DFD1] text-[#334155] rounded-xl font-bold text-xs transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
