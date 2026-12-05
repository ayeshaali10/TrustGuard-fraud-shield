import React, { useState, useCallback } from 'react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Mic,
  MicOff,
  Sparkles,
  PhoneCall,
  KeyRound,
  Bot,
  RotateCcw,
  Send,
  FileSpreadsheet,
  Users,
  User,
  UserCheck,
  HeartHandshake,
  CheckCircle,
  Lock,
  PhoneOff,
  Check,
  AlertTriangle,
  Radio,
  Settings,
  Smartphone,
  FileText,
} from 'lucide-react';

import {
  AnalysisResult,
  AppMode,
  GuardianSettings,
  BlockedTransactionRecord,
  ScamScenario,
  NavTab,
} from './types';
import { SCAM_SCENARIOS } from './services/scenarios';
import { analyzeTranscript, analyzeLocally } from './services/analyzer';
import { useSpeechListener } from './hooks/useSpeechListener';
import { AudioWaveform } from './components/AudioWaveform';
import { PanicBanner } from './components/PanicBanner';
import { SafeWordModal } from './components/SafeWordModal';
import { DecoyBotModal } from './components/DecoyBotModal';
import { CallRealContactModal } from './components/CallRealContactModal';
import { UpiCoolingOffLock } from './components/UpiCoolingOffLock';
import { FamilyGuardianDashboard } from './components/FamilyGuardianDashboard';
import { Cybercrime1930Modal } from './components/Cybercrime1930Modal';
import { DecoyBotView } from './components/DecoyBotView';
import { Cybercrime1930View } from './components/Cybercrime1930View';
import { SettingsModal } from './components/SettingsModal';
import { playChime } from './utils/audioChimes';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('check');
  const [transcript, setTranscript] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);

  // Default Guardian Settings
  const [guardianSettings, setGuardianSettings] = useState<GuardianSettings>({
    safeWord: 'BlueMango',
    guardianName: 'Rahul (Son)',
    guardianPhone: '+91 98765 43210',
    guardianRelation: 'Son',
    emergencyPIN: '4829',
    remoteLockActive: false,
    soundAlerts: true,
  });

  // Blocked Transactions History
  const [blockedHistory, setBlockedHistory] = useState<BlockedTransactionRecord[]>([]);

  // Current analysis state
  const [analysis, setAnalysis] = useState<AnalysisResult>({
    risk_score: 10,
    scam_type: 'Protected & Safe',
    red_flags: [],
    plain_english_advice:
      'You are protected by TrustGuard. If a caller demands money or claims to be police, stay calm: you can listen live or paste their words to check.',
    decoy_reply: "I need to check with my family before taking any action.",
    extracted_entities: {
      upi_ids: [],
      phone_numbers: [],
      demanded_amount: '',
      authorities_claimed: [],
    },
    source: 'local_heuristic',
    timestamp: Date.now(),
  });

  // Modals
  const [showSafeWordModal, setShowSafeWordModal] = useState(false);
  const [showDecoyModal, setShowDecoyModal] = useState(false);
  const [showCallRealModal, setShowCallRealModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Speech listener update
  const handleSpeechTranscript = useCallback((newChunk: string) => {
    setTranscript((prev) => {
      const updated = prev ? `${prev} ${newChunk}` : newChunk;
      return updated;
    });
  }, []);

  const {
    isListening,
    speechError,
    analyserNode,
    startListening,
    stopListening,
  } = useSpeechListener(handleSpeechTranscript);

  // Trigger analysis
  const triggerAnalysis = async (textToAnalyze: string) => {
    if (!textToAnalyze.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeTranscript(textToAnalyze);
      setAnalysis(result);
      if (guardianSettings.soundAlerts) {
        if (result.risk_score >= 65) {
          playChime('alert');
        } else if (result.risk_score < 35) {
          playChime('safe');
        }
      }
    } catch (e) {
      console.error('Analysis failed, using local brain:', e);
      const fallback = analyzeLocally(textToAnalyze);
      setAnalysis(fallback);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleEvaluate = () => {
    triggerAnalysis(transcript);
  };

  const handleLoadScenario = (scenario: ScamScenario) => {
    setActiveScenarioId(scenario.id);
    setTranscript(scenario.transcript);
    setActiveTab('check');
    triggerAnalysis(scenario.transcript);
  };

  const handleReset = () => {
    setTranscript('');
    setActiveScenarioId(null);
    setAnalysis({
      risk_score: 10,
      scam_type: 'Protected & Safe',
      red_flags: [],
      plain_english_advice:
        'You are protected by TrustGuard. If a caller demands money or claims to be police, stay calm: you can listen live or paste their words to check.',
      decoy_reply: "I need to check with my family before taking any action.",
      extracted_entities: {
        upi_ids: [],
        phone_numbers: [],
        demanded_amount: '',
        authorities_claimed: [],
      },
      source: 'local_heuristic',
      timestamp: Date.now(),
    });
  };

  const handleUpdateGuardianSettings = (newSettings: Partial<GuardianSettings>) => {
    setGuardianSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleRecordBlockedTransaction = (record: BlockedTransactionRecord) => {
    setBlockedHistory((prev) => [record, ...prev]);
    if (guardianSettings.soundAlerts) {
      playChime('freeze');
    }
  };

  const handleFailedSafeWord = () => {
    setAnalysis((prev) => ({
      ...prev,
      risk_score: 100,
      scam_type: 'Confirmed Imposter Call',
      plain_english_advice:
        'IMPOSTER CONFIRMED. The caller failed your family secret safe-word. Hang up immediately and do not send any money.',
      red_flags: [
        'FAILED SECRET SAFE-WORD: Caller could not provide the agreed family safe-word.',
        ...prev.red_flags,
      ],
    }));
    playChime('alert');
  };

  const handlePassedSafeWord = () => {
    setAnalysis((prev) => ({
      ...prev,
      risk_score: 15,
      scam_type: 'Verified Family Member',
      plain_english_advice:
        'Caller answered your secret safe-word correctly. Remember to remain calm.',
    }));
    playChime('safe');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F2933] flex flex-col font-sans selection:bg-[#E5F3EC] selection:text-[#1F5E4B] pb-12">
      {/* Universal Top Header in Crisp White */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8DFD1] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Warm Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E5F3EC] border border-[#BCE1D1] text-[#1F5E4B] flex items-center justify-center shadow-xs">
              <Shield className="w-6 h-6 text-[#1F5E4B]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#1F2933]">
                  TrustGuard
                </h1>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E5F3EC] border border-[#BCE1D1] text-[#144738]">
                  Shield Ready
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                Family Fraud & Call Shield
              </p>
            </div>
          </div>

          {/* Right Header Controls: Mode Switcher & Settings/API Key */}
          <div className="flex items-center gap-2.5">
            <div className="flex items-center bg-[#F5EFE6] p-1 rounded-xl border border-[#E8DFD1]">
              <button
                onClick={() => setActiveTab('check')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                  activeTab !== 'guardian'
                    ? 'bg-[#1F5E4B] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1F2933]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Parent Shield</span>
              </button>

              <button
                onClick={() => setActiveTab('guardian')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition ${
                  activeTab === 'guardian'
                    ? 'bg-[#1F5E4B] text-white shadow-xs'
                    : 'text-[#475569] hover:text-[#1F2933]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Family Guardian</span>
              </button>
            </div>

            <button
              onClick={() => setShowSettingsModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8DFD1] bg-white hover:bg-[#FAF7F2] text-[#334155] text-xs sm:text-sm font-bold shadow-2xs transition"
              title="Settings & AI Engine configuration"
            >
              <Settings className="w-4 h-4 text-[#64748B]" />
              <span className="hidden sm:inline">Settings / API Key</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 flex-1">
        {/* Structured Description Banner under TrustGuard Header */}
        <div className="bg-white border border-[#E8DFD1] rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="text-sm sm:text-base font-medium text-[#1F2933]">
            Real-time protection for elderly parents against{' '}
            <span className="font-bold text-[#1F5E4B]">AI voice-clones</span> &{' '}
            <span className="font-bold text-[#C84B31]">Digital Arrest</span> scams
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#E5F3EC] text-[#144738] border border-[#BCE1D1]">
              <Lock className="w-3.5 h-3.5 text-[#1F5E4B]" />
              <span>100% Private</span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#FEF3D6] text-[#78350F] border border-[#FDE68A]">
              <Radio className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Real-Time Hook Detection</span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-[#FDECE6] text-[#8B1E0F] border border-[#FCA5A5]">
              <PhoneCall className="w-3.5 h-3.5 text-[#C84B31]" />
              <span>1930 Helpline Ready</span>
            </span>
          </div>
        </div>

        {/* Clean, Spacious Navigation Tabs matching screenshot */}
        <div className="bg-white border border-[#E8DFD1] rounded-2xl p-1.5 mb-4 shadow-xs overflow-x-auto scrollbar-none">
          <nav className="flex space-x-1.5">
            <button
              onClick={() => setActiveTab('check')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                activeTab === 'check'
                  ? 'bg-[#E5F3EC] text-[#1F5E4B] border border-[#BCE1D1] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1F2933] hover:bg-[#FAF7F2]'
              }`}
            >
              <PhoneCall className="w-4 h-4 text-[#1F5E4B]" />
              <span>Call & Message Shield</span>
            </button>

            <button
              onClick={() => setActiveTab('upi-lock')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                activeTab === 'upi-lock'
                  ? 'bg-[#E5F3EC] text-[#1F5E4B] border border-[#BCE1D1] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1F2933] hover:bg-[#FAF7F2]'
              }`}
            >
              <Smartphone className="w-4 h-4 text-[#64748B]" />
              <span>UPI Payment Guard</span>
            </button>

            <button
              onClick={() => setActiveTab('decoy-bot')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                activeTab === 'decoy-bot'
                  ? 'bg-[#E5F3EC] text-[#1F5E4B] border border-[#BCE1D1] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1F2933] hover:bg-[#FAF7F2]'
              }`}
            >
              <Bot className="w-4 h-4 text-[#64748B]" />
              <span>AI Decoy Bot</span>
            </button>

            <button
              onClick={() => setActiveTab('report-1930')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                activeTab === 'report-1930'
                  ? 'bg-[#E5F3EC] text-[#1F5E4B] border border-[#BCE1D1] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1F2933] hover:bg-[#FAF7F2]'
              }`}
            >
              <FileText className="w-4 h-4 text-[#64748B]" />
              <span>1930 Evidence</span>
            </button>

            <button
              onClick={() => setActiveTab('guardian')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition whitespace-nowrap ${
                activeTab === 'guardian'
                  ? 'bg-[#E5F3EC] text-[#1F5E4B] border border-[#BCE1D1] shadow-2xs'
                  : 'text-[#64748B] hover:text-[#1F2933] hover:bg-[#FAF7F2]'
              }`}
            >
              <Users className="w-4 h-4 text-[#64748B]" />
              <span>Family Guardian</span>
            </button>
          </nav>
        </div>

        {/* Sleek Compact "Quick Demo:" Pill Bar in Warm Sand */}
        <div className="bg-[#F5EFE6] border border-[#E8DFD1] rounded-2xl py-2.5 px-4 sm:px-6 mb-5">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] shrink-0 flex items-center gap-1.5 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Quick Demo:</span>
            </span>

            <div className="flex items-center gap-2 shrink-0">
              {SCAM_SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => handleLoadScenario(sc)}
                  className={`py-1.5 px-3.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 border shadow-2xs ${
                    activeScenarioId === sc.id
                      ? 'bg-[#1F5E4B] text-white border-[#1F5E4B] shadow-xs'
                      : 'bg-white text-[#334155] hover:text-[#1F2933] hover:bg-[#FAF7F2] border-[#E8DFD1]'
                  }`}
                >
                  <span>{sc.pillLabel || sc.title}</span>
                </button>
              ))}

              {transcript && (
                <button
                  onClick={handleReset}
                  className="py-1.5 px-3 rounded-full text-xs font-bold text-[#64748B] hover:text-[#1F2933] bg-white border border-[#E8DFD1] flex items-center gap-1 transition"
                  title="Clear transcript and reset"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tab 1: Check Call (Clean 2-Column Desktop Layout) */}
        {activeTab === 'check' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch animate-in fade-in">
            {/* Left Card: Listen or Paste Message */}
            <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 sm:p-7 shadow-sm flex flex-col justify-between h-full min-h-[460px]">
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3.5 border-b border-[#E8DFD1] mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#E5F3EC] text-[#1F5E4B] rounded-xl border border-[#D1E7DD]">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#1F2933]">
                        Listen or Paste Message
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        Check if an incoming call, voicemail, or SMS is safe
                      </p>
                    </div>
                  </div>

                  {transcript && (
                    <button
                      onClick={handleReset}
                      className="text-xs font-semibold text-[#64748B] hover:text-[#1F2933] flex items-center gap-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {/* Large "Start Listening" Mic Button in Deep Sage Green */}
                <div className="mb-4">
                  {!isListening ? (
                    <button
                      onClick={startListening}
                      className="w-full py-4 px-5 rounded-2xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-extrabold text-lg flex items-center justify-center gap-3 transition shadow-sm"
                    >
                      <Mic className="w-6 h-6 animate-pulse text-[#E5F3EC]" />
                      <span>Start Listening to Call</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopListening}
                      className="w-full py-4 px-5 rounded-2xl bg-[#C84B31] hover:bg-[#B03D26] text-white font-extrabold text-lg flex items-center justify-center gap-3 transition shadow-sm animate-pulse"
                    >
                      <MicOff className="w-6 h-6" />
                      <span>Stop Listening (Active)</span>
                    </button>
                  )}
                </div>

                {/* Clean Audio Waveform */}
                <div className="mb-4">
                  <AudioWaveform
                    isListening={isListening}
                    analyserNode={analyserNode}
                    riskScore={analysis.risk_score}
                  />
                </div>

                {speechError && (
                  <p className="text-xs text-[#78350F] bg-[#FEF3D6] border border-[#FDE68A] p-3 rounded-xl mb-3">
                    {speechError}
                  </p>
                )}

                {/* Editable Message Box */}
                <div>
                  <textarea
                    rows={4}
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Type or paste what the caller is saying... (e.g. 'This is police inspector... you are under arrest...')"
                    className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl p-3.5 text-[#1F2933] placeholder-[#94A3B8] text-sm leading-relaxed focus:outline-none focus:border-[#1F5E4B] resize-none shadow-xs"
                  />
                </div>
              </div>

              {/* Bottom Action Row */}
              <div className="pt-4 border-t border-[#E8DFD1] flex items-center justify-between gap-3">
                <span className="text-xs text-[#64748B]">
                  {transcript
                    ? `${transcript.split(/\s+/).filter(Boolean).length} words recorded`
                    : 'Paste words or click a Quick Demo above'}
                </span>

                <button
                  onClick={handleEvaluate}
                  disabled={isAnalyzing || !transcript.trim()}
                  className="py-3 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] disabled:opacity-50 text-white font-bold text-sm flex items-center gap-2 transition shadow-sm"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Check Safety Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Card: Live Safety Verdict (PanicBanner) */}
            <div className="h-full">
              <PanicBanner
                analysis={analysis}
                onOpenSafeWord={() => setShowSafeWordModal(true)}
                onOpenCallReal={() => setShowCallRealModal(true)}
                onOpenDecoyBot={() => {
                  setActiveTab('decoy-bot');
                }}
                onLockUpi={() => {
                  setActiveTab('upi-lock');
                }}
                onHangUpCall={handleReset}
                guardianName={guardianSettings.guardianName}
              />
            </div>
          </div>
        )}

        {/* Tab 2: UPI Safety Lock */}
        {activeTab === 'upi-lock' && (
          <div className="animate-in fade-in py-2">
            <UpiCoolingOffLock
              currentRiskScore={analysis.risk_score}
              remoteLockActive={guardianSettings.remoteLockActive}
              emergencyPIN={guardianSettings.emergencyPIN}
              suggestedUpi={analysis.extracted_entities.upi_ids[0] || ''}
              demandedAmount={analysis.extracted_entities.demanded_amount || ''}
              onRecordBlockedTransaction={handleRecordBlockedTransaction}
            />
          </div>
        )}

        {/* Tab 3: AI Decoy Bot */}
        {activeTab === 'decoy-bot' && (
          <div className="animate-in fade-in py-2">
            <DecoyBotView
              defaultDecoyReply={analysis.decoy_reply}
              scamType={analysis.scam_type}
              extractedEntities={analysis.extracted_entities}
            />
          </div>
        )}

        {/* Tab 4: 1930 Cybercrime Report */}
        {activeTab === 'report-1930' && (
          <div className="animate-in fade-in py-2">
            <Cybercrime1930View
              analysis={analysis}
              transcript={transcript}
              guardianSettings={guardianSettings}
            />
          </div>
        )}

        {/* Tab 5: Family Guardian Co-Pilot */}
        {activeTab === 'guardian' && (
          <div className="animate-in fade-in py-2">
            <FamilyGuardianDashboard
              currentAnalysis={analysis}
              transcript={transcript}
              guardianSettings={guardianSettings}
              onUpdateSettings={handleUpdateGuardianSettings}
              blockedHistory={blockedHistory}
              onOpenReport={() => setShowReportModal(true)}
            />
          </div>
        )}
      </main>

      {/* Floating Interactive Modals */}
      <SafeWordModal
        isOpen={showSafeWordModal}
        onClose={() => setShowSafeWordModal(false)}
        safeWord={guardianSettings.safeWord}
        guardianName={guardianSettings.guardianName}
        onFailedSafeWord={handleFailedSafeWord}
        onPassedSafeWord={handlePassedSafeWord}
      />

      <DecoyBotModal
        isOpen={showDecoyModal}
        onClose={() => setShowDecoyModal(false)}
        defaultDecoyReply={analysis.decoy_reply}
        scamType={analysis.scam_type}
        extractedEntities={analysis.extracted_entities}
      />

      <CallRealContactModal
        isOpen={showCallRealModal}
        onClose={() => setShowCallRealModal(false)}
        guardianName={guardianSettings.guardianName}
        guardianPhone={guardianSettings.guardianPhone}
        guardianRelation={guardianSettings.guardianRelation}
      />

      <Cybercrime1930Modal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        analysis={analysis}
        transcript={transcript}
        guardianSettings={guardianSettings}
      />

      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />
    </div>
  );
}
