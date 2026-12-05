import React, { useState, useEffect } from 'react';
import {
  Lock,
  ShieldCheck,
  ShieldAlert,
  Clock,
  ArrowRight,
  RefreshCw,
  Key,
  CheckCircle,
  Ban,
  Shield,
} from 'lucide-react';
import { BlockedTransactionRecord } from '../types';

interface UpiCoolingOffLockProps {
  currentRiskScore: number;
  remoteLockActive: boolean;
  emergencyPIN: string;
  suggestedUpi: string;
  demandedAmount: string;
  onRecordBlockedTransaction: (record: BlockedTransactionRecord) => void;
}

export const UpiCoolingOffLock: React.FC<UpiCoolingOffLockProps> = ({
  currentRiskScore,
  remoteLockActive,
  emergencyPIN,
  suggestedUpi,
  demandedAmount,
  onRecordBlockedTransaction,
}) => {
  const [payeeUpi, setPayeeUpi] = useState(suggestedUpi || 'cbi.investigation.cell@sbi');
  const [amount, setAmount] = useState('25000');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [unlockedByPin, setUnlockedByPin] = useState(false);
  const [paymentState, setPaymentState] = useState<'idle' | 'frozen' | 'success'>('idle');
  const [cooldownSeconds, setCooldownSeconds] = useState(60);

  // Update payee UPI if suggested changed
  useEffect(() => {
    if (suggestedUpi) {
      setPayeeUpi(suggestedUpi);
    }
  }, [suggestedUpi]);

  // Handle 60s cooldown timer
  useEffect(() => {
    let timer: any = null;
    if (paymentState === 'frozen' && cooldownSeconds > 0) {
      timer = setInterval(() => {
        setCooldownSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [paymentState, cooldownSeconds]);

  const handleAttemptPay = (e: React.FormEvent) => {
    e.preventDefault();
    const isRisky = currentRiskScore >= 65 || remoteLockActive;

    if (isRisky && !unlockedByPin) {
      setPaymentState('frozen');
      setCooldownSeconds(60);
      onRecordBlockedTransaction({
        id: `TXN-${Date.now().toString().slice(-6)}`,
        timestamp: new Date().toLocaleTimeString(),
        amount: `₹${Number(amount || 0).toLocaleString()}`,
        payeeUpi: payeeUpi,
        reason: remoteLockActive
          ? 'Guardian Remote Freeze Active'
          : `High Danger Call (${currentRiskScore}%) Blocked`,
        riskScore: currentRiskScore,
      });
    } else {
      setPaymentState('success');
    }
  };

  const handleVerifyPin = () => {
    if (pinInput.trim() === emergencyPIN) {
      setUnlockedByPin(true);
      setPinError(false);
      setPaymentState('idle');
    } else {
      setPinError(true);
    }
  };

  const resetSimulator = () => {
    setPaymentState('idle');
    setUnlockedByPin(false);
    setPinInput('');
    setPinError(false);
    setCooldownSeconds(60);
  };

  return (
    <div className="bg-white border-2 border-[#E8DFD1] rounded-2xl p-6 sm:p-7 text-[#1F2933] shadow-sm relative overflow-hidden max-w-3xl mx-auto">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E8DFD1]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#E5F3EC] text-[#1F5E4B] rounded-xl border border-[#D1E7DD]">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#1F2933]">Emergency UPI Payment Lock</h3>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Test how TrustGuard automatically pauses payments during suspicious calls
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          {remoteLockActive ? (
            <span className="bg-[#FDECE6] text-[#C84B31] border border-[#FCA5A5] px-3 py-1 rounded-full flex items-center gap-1.5 font-bold">
              <Lock className="w-3.5 h-3.5" /> Guardian Lock Active
            </span>
          ) : currentRiskScore >= 65 ? (
            <span className="bg-[#FDECE6] text-[#C84B31] border border-[#FCA5A5] px-3 py-1 rounded-full flex items-center gap-1.5 font-bold">
              <ShieldAlert className="w-3.5 h-3.5" /> High Danger: Freeze Armed
            </span>
          ) : (
            <span className="bg-[#E5F3EC] text-[#144738] border border-[#BCE1D1] px-3 py-1 rounded-full flex items-center gap-1.5 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F5E4B]" /> Safe Standby
            </span>
          )}
        </div>
      </div>

      {paymentState === 'frozen' ? (
        /* Frozen State Overlay in Light Pastel Coral */
        <div className="mt-6 bg-[#FDECE6] border-2 border-[#C84B31] rounded-2xl p-6 sm:p-8 text-center animate-in zoom-in-95 shadow-md shadow-red-100">
          <div className="w-18 h-18 bg-[#C84B31] rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-md animate-pulse">
            <Ban className="w-10 h-10" />
          </div>

          <span className="text-xs font-extrabold uppercase tracking-widest text-[#8B1E0F] bg-[#FCA5A5]/60 px-3.5 py-1 rounded-full border border-[#C84B31]/30">
            PAYMENT PAUSED FOR YOUR SAFETY
          </span>

          <h4 className="text-2xl sm:text-3xl font-black text-[#8B1E0F] mt-3 mb-2">
            TRANSFER AUTOMATICALLY FROZEN!
          </h4>

          <p className="text-[#334155] text-base max-w-md mx-auto mb-6">
            TrustGuard protected <span className="font-bold text-[#1F2933]">₹{Number(amount).toLocaleString()}</span> from being sent to{' '}
            <span className="font-mono text-[#8B1E0F] font-bold break-all bg-white px-2 py-0.5 rounded border border-[#FCA5A5]">{payeeUpi}</span>.
          </p>

          {/* 60s Cooling-Off Timer Display in Soft Butter */}
          <div className="bg-[#FEF3D6] border border-[#FDE68A] rounded-xl p-5 max-w-sm mx-auto mb-6 shadow-xs">
            <div className="flex items-center justify-center gap-2 text-[#92400E] text-sm font-bold mb-1">
              <Clock className="w-4 h-4 animate-spin text-[#D97706]" />
              <span>Calming 60-Second Cooldown</span>
            </div>
            <div className="font-mono text-5xl font-black text-[#78350F]">
              00:{cooldownSeconds < 10 ? `0${cooldownSeconds}` : cooldownSeconds}
            </div>
            <p className="text-xs text-[#92400E] mt-2 leading-relaxed">
              Take 3 deep breaths. Scammers rush people into panic transfers. Real police or banks never demand immediate online payments.
            </p>
          </div>

          {/* 2FA PIN Unlock */}
          <div className="bg-white border border-[#E8DFD1] rounded-xl p-5 max-w-sm mx-auto text-left shadow-sm">
            <label className="text-xs uppercase font-bold text-[#334155] tracking-wider flex items-center gap-1.5 mb-2">
              <Key className="w-4 h-4 text-[#D97706]" />
              Family Guardian PIN to Unlock (Demo PIN: 4829):
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                placeholder="Enter 4829"
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-lg px-3 py-2.5 text-[#1F2933] font-mono text-center tracking-widest text-lg font-bold focus:outline-none focus:border-[#1F5E4B]"
              />
              <button
                type="button"
                onClick={handleVerifyPin}
                className="bg-[#D97706] hover:bg-[#B45309] text-white font-extrabold px-5 py-2.5 rounded-lg text-sm transition shadow-sm"
              >
                Unlock
              </button>
            </div>
            {pinError && (
              <p className="text-xs text-[#C84B31] mt-2 font-medium">
                Incorrect PIN. For this demo, enter: <span className="font-mono font-bold">4829</span>.
              </p>
            )}
            <p className="text-xs text-[#64748B] mt-2.5">
              This ensures an elderly parent under pressure cannot send money without their family's consent.
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={resetSimulator}
              className="text-xs text-[#64748B] hover:text-[#1F2933] underline flex items-center justify-center gap-1 mx-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset test payment
            </button>
          </div>
        </div>
      ) : paymentState === 'success' ? (
        /* Success State in Soft Mint */
        <div className="mt-6 bg-[#E5F3EC] border border-[#BCE1D1] rounded-2xl p-8 text-center shadow-xs">
          <CheckCircle className="w-16 h-16 text-[#1F5E4B] mx-auto mb-3" />
          <h4 className="text-2xl font-bold text-[#144738]">Test Payment Allowed</h4>
          <p className="text-sm text-[#334155] mt-2 max-w-md mx-auto">
            Simulated transfer of ₹{Number(amount).toLocaleString()} cleared because the call is verified safe (or unlocked with Guardian PIN).
          </p>
          <button
            onClick={resetSimulator}
            className="mt-5 px-6 py-2.5 bg-[#1F5E4B] hover:bg-[#184A3B] text-white rounded-xl text-sm font-bold shadow-sm"
          >
            Reset Simulator
          </button>
        </div>
      ) : (
        /* Standard Payment Form */
        <form onSubmit={handleAttemptPay} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#334155] uppercase tracking-wider mb-1.5">
                Target Payee UPI Address:
              </label>
              <input
                type="text"
                value={payeeUpi}
                onChange={(e) => setPayeeUpi(e.target.value)}
                placeholder="e.g. cbi.clearance@sbi or dr.deshmukh88@okaxis"
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-4 py-3 text-[#1F2933] font-mono text-sm focus:outline-none focus:border-[#1F5E4B]"
                required
              />
              <span className="text-xs text-[#64748B] mt-1 block">
                {suggestedUpi ? 'Filled automatically from caller speech' : 'Enter payee or test scam UPI'}
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#334155] uppercase tracking-wider mb-1.5">
                Amount to Send (₹ INR):
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="25000"
                className="w-full bg-[#FAF7F2] border border-[#E8DFD1] rounded-xl px-4 py-3 text-[#1F2933] font-mono text-xl font-bold focus:outline-none focus:border-[#1F5E4B]"
                required
              />
              <span className="text-xs text-[#64748B] mt-1 block">
                Common scam demand range: ₹25,000 – ₹85,000
              </span>
            </div>
          </div>

          <div className="bg-[#FEF3D6] rounded-xl p-4 border border-[#FDE68A] flex items-start sm:items-center justify-between gap-3 text-xs text-[#78350F]">
            <span className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#D97706] shrink-0" />
              <span>
                Safety Rule: Transfers automatically freeze if danger level is high or Family Guardian lock is ON.
              </span>
            </span>
            <span className="font-mono text-[#92400E] shrink-0 font-bold">
              Danger: {currentRiskScore}%
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-[#1F5E4B] hover:bg-[#184A3B] text-white font-extrabold text-lg flex items-center justify-center gap-2 shadow-sm transition"
          >
            <span>Test UPI Transfer (₹{Number(amount || 0).toLocaleString()})</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      )}
    </div>
  );
};
