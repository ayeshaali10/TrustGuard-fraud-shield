import { ScamScenario } from '../types';

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: 'digital-arrest',
    title: 'Fake Police Arrest Threat',
    badge: 'Dangerous Fake Police Call',
    pillLabel: '🚨 Fake Police Call',
    risk: 'CRITICAL',
    scenarioType: 'digital_arrest',
    caller: 'Caller ID: Delhi Police Cyber Cell (+91 11 2341 5500)',
    description: 'Impersonating police or CBI claiming your ID was on a parcel with drugs, threatening arrest on video.',
    transcript: `This is Senior Inspector Rathore from the CBI Cyber Crime Investigation Cell, New Delhi. 

A high-priority FedEx parcel addressed to Cambodia under your personal Aadhaar number was intercepted at Mumbai International Airport. Inside the consignment, our officers seized 5 forged international passports, 16 duplicate credit cards, and 140 grams of illicit MDMA contraband drugs.

A Supreme Court non-bailable arrest warrant has just been registered against your name. You are right now being placed under immediate 24-Hour Digital Arrest under Section 420 and NDPS Act. 

Connect your video immediately on Skype. You are strictly forbidden from disconnecting this call, opening your door, or speaking to your family members. If you hang up, a local armed police response unit is stationed 4 minutes from your residence and will break in to take you into custody.

To clear your name from the national criminal database, you must immediately transfer your bank funds of Rs 85,000 to the Reserve Bank of India verification clearance account at cbi.investigation.cell@sbi. This is a refundable government security audit deposit.`
  },
  {
    id: 'cloned-voice',
    title: 'Fake Emergency Relative',
    badge: 'Cloned Voice Scam',
    pillLabel: '😢 Crying Relative',
    risk: 'CRITICAL',
    scenarioType: 'voice_clone',
    caller: 'Unknown Mobile (+91 98230 11994)',
    description: 'AI clone of a crying child claiming a bad car crash, threatening jail, and begging for urgent bail money.',
    transcript: `Dad... Dad, please help me! (crying and sobbing uncontrollably) 

Dad, please don't get angry, I was in a terrible car accident near the highway intersection! A motorcyclist came out of nowhere and crashed into us. He is lying unconscious in the government hospital ICU with severe head injuries, and the local police inspector is taking me into the police lockup right now! 

I lost my phone and wallet in the crash, the inspector took pity on my crying and allowed me this one 60-second emergency phone call from his desk. 

Dad, whatever you do, please DO NOT call Mom or tell anyone at home, her blood pressure will spike and she will collapse! The doctor and the police officer said if we pay Rs 50,000 right now for the victim's emergency ICU surgery and bail deposit, they will drop the charges and let me walk out immediately. 

Please send Rs 50,000 right this second to the hospital medical officer's UPI ID: dr.deshmukh88@okaxis. Dad, please hurry before they confiscate this phone and lock me in the cell!`
  },
  {
    id: 'electricity-bill',
    title: 'Electricity Power Cut Notice',
    badge: 'Urgent Disconnection Scam',
    pillLabel: '💡 Power Cut Notice',
    risk: 'HIGH',
    scenarioType: 'electricity_bill',
    caller: 'SMS / Unknown (+91 79032 84120)',
    description: 'Threatening that your home electricity will be cut off tonight unless you transfer money to a private UPI ID.',
    transcript: `URGENT NOTICE: Dear Consumer, your home electricity connection power will be permanently disconnected tonight at 09:30 PM by state electricity board because your previous month bill update was not received in database. 

Immediately contact our senior electrical verification officer Mr. Verma at 9832049182 or pay your pending token fee of Rs 15 to upi address elec.discom.bihar@icici to avoid immediate disconnection and Rs 5,000 reconnection penalty.`
  },
  {
    id: 'safe-bank-call',
    title: 'Safe Bank Advisory Call',
    badge: 'Safe Call',
    pillLabel: '✅ Safe Bank Call',
    risk: 'SAFE',
    scenarioType: 'safe_bank',
    caller: 'HDFC Official Customer Service (1800 202 6161)',
    description: 'A genuine customer service call clearly reminding you that real banks never ask for passwords or OTPs.',
    transcript: `Good afternoon, Mr. Sharma. This is Ananya calling from HDFC Bank customer service regarding your recent inquiry on our web portal about home loan interest rate reductions.

I am calling to inform you that your eligibility for the revised concessional rate of 8.35% has been pre-approved based on your tenure records. 

Please note as a bank security reminder: HDFC Bank representatives will NEVER ask for your NetBanking password, debit card PIN, CVV, or one-time SMS OTP over a telephone call. 

No immediate payment or online action is required on your part today. Whenever you are free this week, you may visit your home branch on MG Road with your physical photo ID to sign the one-page paperwork at your convenience. Thank you for banking with HDFC, have a safe and pleasant day.`
  }
];
