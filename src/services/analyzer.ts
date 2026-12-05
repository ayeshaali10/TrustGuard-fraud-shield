import { AnalysisResult, ExtractedEntities } from '../types';

export function extractEntities(text: string): ExtractedEntities {
  const upiRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/gi;
  const phoneRegex = /(?:\+?91[\s-]?)?[6789]\d{9}\b/g;
  const amountRegex = /(?:₹|rs\.?|inr|rupees)\s*(\d+(?:,\d+)*(?:\.\d+)?)/gi;

  const upi_ids = Array.from(new Set(text.match(upiRegex) || []));
  const phone_numbers = Array.from(new Set(text.match(phoneRegex) || []));

  let demanded_amount = '';
  const amtMatch = text.match(amountRegex);
  if (amtMatch && amtMatch.length > 0) {
    demanded_amount = amtMatch[0];
  }

  const authorities_claimed: string[] = [];
  const lower = text.toLowerCase();
  if (lower.includes('cbi')) authorities_claimed.push('CBI (Central Bureau of Investigation)');
  if (lower.includes('police') || lower.includes('cyber crime cell') || lower.includes('cop') || lower.includes('inspector')) authorities_claimed.push('Police / Cyber Crime Cell');
  if (lower.includes('rbi')) authorities_claimed.push('RBI (Reserve Bank of India)');
  if (lower.includes('fedex') || lower.includes('customs') || lower.includes('parcel') || lower.includes('narcotics')) authorities_claimed.push('Customs / FedEx Narcotics');
  if (lower.includes('court') || lower.includes('judge') || lower.includes('warrant')) authorities_claimed.push('Supreme Court / Non-Bailable Warrant');
  if (lower.includes('hospital') || lower.includes('doctor') || lower.includes('icu') || lower.includes('accident')) authorities_claimed.push('Emergency Trauma Hospital');
  if (lower.includes('electricity') || lower.includes('discom') || lower.includes('power cut')) authorities_claimed.push('State Electricity Board');

  return { upi_ids, phone_numbers, demanded_amount, authorities_claimed };
}

export function analyzeLocally(transcript: string): AnalysisResult {
  const text = transcript.toLowerCase();
  const entities = extractEntities(transcript);

  let riskScore = 12;
  const redFlags: string[] = [];
  let scamType = 'Safe / Verified Communication';
  let advice = 'No urgent threat detected. Still remember: never share your NetBanking password, debit card PIN, or SMS OTP with anyone.';
  let decoyReply = "Thank you for the update. I will verify this with my family and call back during normal working hours.";

  // High-confidence Digital Arrest patterns
  const hasDigitalArrest = 
    text.includes('digital arrest') || 
    ((text.includes('cbi') || text.includes('police') || text.includes('cyber cell') || text.includes('customs') || text.includes('fedex')) && 
     (text.includes('warrant') || text.includes('drugs') || text.includes('mdma') || text.includes('skype') || text.includes('aadhaar') || text.includes('passports') || text.includes('parcel') || text.includes('lockup')));

  // Voice clone emergency patterns
  const hasVoiceClone = 
    (text.includes('dad') || text.includes('mom') || text.includes('papa') || text.includes('mummy') || text.includes('accident') || text.includes('icu') || text.includes('sobbing') || text.includes('crying') || text.includes('bail')) &&
    (text.includes('urgent') || text.includes('lost my phone') || text.includes("don't tell") || text.includes('rupees') || text.includes('upi') || text.includes('hospital') || text.includes('jail'));

  // Urgent utility or KYC scam
  const hasKycOrUtility = 
    (text.includes('power cut') || text.includes('electricity') || text.includes('disconnected tonight') || text.includes('kyc') || text.includes('account blocked') || text.includes('sim blocked')) &&
    (text.includes('immediately') || text.includes('penalty') || text.includes('pay') || text.includes('upi'));

  // Explicit safe signals
  const hasSafeSignals = 
    text.includes('never ask for your') || 
    (text.includes('no immediate payment') && text.includes('visit your home branch'));

  if (hasDigitalArrest) {
    riskScore = 96;
    scamType = 'Digital Arrest (Fake Police/CBI Extortion)';
    redFlags.push('Legal Fallacy: "Digital Arrest" is 100% fictional. Indian Law contains no such concept.');
    redFlags.push('Extreme Isolation Tactic: Demanding you stay on Skype/video and forbid speaking to family.');
    redFlags.push('Fabricated Criminal Allegations: Contraband drugs/parcel in foreign countries linked to your Aadhaar.');
    redFlags.push('Government Account Scam: Demanding money transfer to an alleged "audit/clearance account".');
    advice = 'HANG UP RIGHT NOW. Real Police or CBI officers CANNOT arrest you over video or telephone calls. You are safe. Do not send any money.';
    decoyReply = "Sir, my hearing aid battery is low and my spectacles are in the other room. Can you give me your police station landline and officer badge ID so my son can come visit you there right now?";
  } else if (hasVoiceClone) {
    riskScore = 93;
    scamType = 'Cloned Voice Relative Emergency (Impersonation)';
    redFlags.push('Voice Cloning Illusion: Deepfake crying audio engineered to hijack your emotional parental response.');
    redFlags.push('Secrecy Command: "Do NOT call Mom / family" — prevents you from discovering the relative is safe at home.');
    redFlags.push('Last-Mile UPI Push: Demanding instant bail or doctor fee payment to an unknown UPI ID.');
    advice = 'STOP AND BREATHE. Scammers clone voices in minutes using AI. Hang up immediately and dial your child\'s real saved telephone number.';
    decoyReply = "Wait, beta, my phone screen is flickering and my banking app is asking for your childhood nickname and our secret family password. What was it again?";
  } else if (hasKycOrUtility) {
    riskScore = 85;
    scamType = 'Urgent Utility / KYC Phishing';
    redFlags.push('Artificial Deadline Panic: Threatens power cutoff or bank freeze tonight.');
    redFlags.push('Direct payment to personal UPI or request to install remote assistance apps.');
    advice = 'DO NOT transfer money or call the unverified mobile number. Check your official electricity or bank bill statement.';
    decoyReply = "I have already paid my bill via the government portal. I am visiting the electrical office with the printed receipt.";
  } else if (hasSafeSignals) {
    riskScore = 8;
    scamType = 'Safe Official Advisory';
    redFlags.push('Standard Security Notice: Caller explicitly confirms they will never ask for PIN or OTP.');
    redFlags.push('Zero Coercion: Invites customer to visit physical branch at their own convenience.');
    advice = 'This caller conforms to bank security guidelines. No urgent action is required.';
    decoyReply = "Thank you for the notification. I will review it at the branch at my convenience.";
  } else {
    // General text assessment
    let score = 20;
    if (text.includes('urgent') || text.includes('immediate')) {
      score += 25;
      redFlags.push('Heightened urgency in speech.');
    }
    if (text.includes('money') || text.includes('transfer') || text.includes('upi') || text.includes('rupees') || text.includes('rs')) {
      score += 25;
      redFlags.push('Financial transfer requested.');
    }
    if (text.includes('police') || text.includes('arrest') || text.includes('court') || text.includes('law')) {
      score += 30;
      redFlags.push('Authority pressure referenced.');
    }
    riskScore = Math.min(score, 88);
    if (riskScore >= 65) {
      scamType = 'High Suspicion Pressure Call';
      advice = 'Exercise high caution. Stop and talk to family before following any instructions or transferring money.';
      decoyReply = "Please hold on, my daughter is an advocate and is listening on the extension line.";
    }
  }

  return {
    risk_score: riskScore,
    scam_type: scamType,
    red_flags: redFlags.length > 0 ? redFlags : ['No overt scam signals detected.'],
    plain_english_advice: advice,
    decoy_reply: decoyReply,
    extracted_entities: entities,
    source: 'local_heuristic',
    timestamp: Date.now()
  };
}

export async function analyzeTranscript(transcript: string): Promise<AnalysisResult> {
  const trimmed = transcript.trim();
  if (!trimmed) {
    return analyzeLocally('');
  }

  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: trimmed }),
    });

    if (res.ok) {
      const data = await res.json();
      return {
        ...data,
        timestamp: Date.now(),
      };
    }
  } catch (err) {
    console.warn('Backend /api/analyze failed, falling back to local analyzer', err);
  }

  // Automatic reliable local English fallback
  return analyzeLocally(trimmed);
}
