/**
 * Centralized sample data for the GIMS Arena Design Kit.
 * Replace this file (or connect it to an API layer) when integrating the real backend.
 * Note: Game titles appear as plain text only — no copyrighted game logos or art are used.
 */

import arenaImg from '../assets/event-arena.jpg';
import keyboardImg from '../assets/event-keyboard.jpg';
import headsetImg from '../assets/event-headset.jpg';
import esportsImg from '../assets/event-esports.jpg';
import controllerImg from '../assets/event-controller.jpg';
import codingImg from '../assets/event-coding.jpg';
import hackathonImg from '../assets/event-hackathon.jpg';
import rgbImg from '../assets/event-rgb.jpg';

// Helper to build future ISO dates relative to today so countdown timers stay live
const daysFromNow = (days, hour = 10) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

export const HERO_COLLAGE = [
  {
    id: 'collage-1',
    title: 'Main Arena Stage',
    tag: 'LAN FINALS',
    image: arenaImg,
  },
  {
    id: 'collage-2',
    title: 'Tekken 8 Showdown',
    tag: '1V1 BRACKET',
    image: controllerImg,
  },
  {
    id: 'collage-3',
    title: 'Speed Programming',
    tag: 'ALGO SPRINT',
    image: codingImg,
  },
];

export const MOCK_EVENTS = [
  {
    id: 'evt-tekken-8',
    title: 'Tekken 8: Iron Fist Clash',
    category: 'Gaming',
    subCategory: 'Fighting • 1v1',
    status: 'Live',
    fee: 'PKR 800',
    prize: 'PKR 45,000',
    dateLabel: 'DEC 12 • 10:00 AM',
    venue: 'GIMS Main Auditorium',
    slotsLeft: '6 / 64 Slots',
    targetDate: daysFromNow(3, 10),
    image: controllerImg,
    featured: true,
    description:
      'Double-elimination 1v1 fighting bracket on standardized tournament setups. Bring your own controller or use arena pads.',
  },
  {
    id: 'evt-pubg-squad',
    title: 'PUBG Mobile: Campus Royale',
    category: 'Gaming',
    subCategory: 'Battle Royale • Squad (4)',
    status: 'Open',
    fee: 'PKR 2,000 / Squad',
    prize: 'PKR 80,000',
    dateLabel: 'DEC 14 • 01:00 PM',
    venue: 'Arena Hall B • Gujrat',
    slotsLeft: '11 / 32 Squads',
    targetDate: daysFromNow(6, 13),
    image: esportsImg,
    featured: true,
    description:
      'Four-map Erangel & Miramar championship with live shoutcasting and point leaderboard updates every round.',
  },
  {
    id: 'evt-speed-prog',
    title: 'Speed Programming Rush',
    category: 'Programming',
    subCategory: 'C++ / Python • Duo',
    status: 'Open',
    fee: 'PKR 1,200 / Team',
    prize: 'PKR 50,000',
    dateLabel: 'DEC 15 • 09:30 AM',
    venue: 'CS Computing Lab 01',
    slotsLeft: '9 / 40 Teams',
    targetDate: daysFromNow(7, 9),
    image: codingImg,
    featured: true,
    description:
      'Three hours, eight algorithmic problems, and live ICPC-style penalty scoreboard. Open to all university CS/SE students.',
  },
  {
    id: 'evt-valorant-5v5',
    title: 'Valorant: Redline Tactical',
    category: 'Gaming',
    subCategory: 'FPS • 5v5 LAN',
    status: 'Upcoming',
    fee: 'PKR 3,500 / Team',
    prize: 'PKR 100,000',
    dateLabel: 'DEC 18 • 11:00 AM',
    venue: 'GIMS Esports Lab',
    slotsLeft: 'Opening Soon',
    targetDate: daysFromNow(11, 11),
    image: arenaImg,
    featured: true,
    description:
      'High-stakes 5v5 tactical shooter LAN qualifier leading to a best-of-three grand final on the main stage.',
  },
  {
    id: 'evt-uiux-sprint',
    title: 'Web & UI/UX Build Sprint',
    category: 'Programming',
    subCategory: 'Design + Code • Duo',
    status: 'Open',
    fee: 'PKR 1,000 / Team',
    prize: 'PKR 35,000',
    dateLabel: 'DEC 19 • 10:00 AM',
    venue: 'Innovation Studio',
    slotsLeft: '14 / 25 Teams',
    targetDate: daysFromNow(12, 10),
    image: hackathonImg,
    featured: true,
    description:
      'Receive a secret campus product brief on spot and ship a clickable prototype + responsive landing UI in 4 hours.',
  },
  {
    id: 'evt-fc25-cup',
    title: 'EA FC 25: Gujrat Derby',
    category: 'Gaming',
    subCategory: 'Sports • 1v1 Knockout',
    status: 'Closed',
    fee: 'PKR 700',
    prize: 'PKR 25,000',
    dateLabel: 'DEC 05 • 02:00 PM',
    venue: 'Student Lounge',
    slotsLeft: 'Bracket Full',
    targetDate: daysFromNow(1, 14),
    image: headsetImg,
    featured: true,
    description:
      'Single-elimination football knockout cup with 6-minute halves and golden-goal overtime in semi-finals.',
  },
];

export const LIVE_STRIP_EVENTS = [
  {
    id: 'strip-1',
    title: 'Tekken 8: Iron Fist Clash',
    status: 'Live',
    meta: 'Main Auditorium • Round of 16',
    targetDate: daysFromNow(3, 10),
  },
  {
    id: 'strip-2',
    title: 'PUBG Mobile: Campus Royale',
    status: 'Open',
    meta: '11 Squad Slots Left • PKR 80K Pool',
    targetDate: daysFromNow(6, 13),
  },
  {
    id: 'strip-3',
    title: 'Speed Programming Rush',
    status: 'Open',
    meta: 'CS Lab 01 • C++ / Python / Java',
    targetDate: daysFromNow(7, 9),
  },
  {
    id: 'strip-4',
    title: 'Valorant: Redline Tactical',
    status: 'Upcoming',
    meta: '5v5 LAN • Registrations Open Dec 01',
    targetDate: daysFromNow(11, 11),
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Find an Event',
    description:
      'Browse gaming brackets and coding contests across GIMS Gujrat—no account needed to explore.',
  },
  {
    step: '02',
    title: 'Sign Up & Team Up',
    description:
      'Register solo or create your squad roster with player IDs and university details.',
  },
  {
    step: '03',
    title: 'Pay & Get QR Pass',
    description:
      'Submit your entry fee proof and unlock a personal encrypted-style QR gate pass.',
  },
  {
    step: '04',
    title: 'Show Up & Play',
    description:
      'Scan your QR pass at the GIMS campus gate, check in at your station, and compete.',
  },
];

export const ARENA_STATS = [
  {
    id: 'stat-prize',
    label: 'Total Prize Pool',
    value: 350,
    prefix: 'PKR ',
    suffix: 'K+',
    note: 'Cash & hardware awards',
  },
  {
    id: 'stat-players',
    label: 'Registered Competitors',
    value: 1480,
    prefix: '',
    suffix: '+',
    note: 'Across Gujrat & nearby cities',
  },
  {
    id: 'stat-universities',
    label: 'Invited Campuses',
    value: 18,
    prefix: '',
    suffix: '',
    note: 'Universities & colleges',
  },
  {
    id: 'stat-events',
    label: 'Active Tournaments',
    value: 12,
    prefix: '',
    suffix: '',
    note: 'Gaming & programming tracks',
  },
];

export const CATEGORY_ITEMS = [
  { name: 'Gaming', count: '07 Events', icon: 'Gamepad2' },
  { name: 'Programming', count: '04 Events', icon: 'Terminal' },
  { name: 'Fighting 1v1', count: 'Tekken 8', icon: 'Swords' },
  { name: 'Battle Royale', count: 'PUBG Mobile', icon: 'Crosshair' },
  { name: 'UI/UX Sprint', count: 'Design + Code', icon: 'Layers' },
  { name: 'Tactical FPS', count: 'Valorant 5v5', icon: 'ShieldAlert' },
  { name: 'Speed Coding', count: 'ICPC Style', icon: 'Cpu' },
  { name: 'Sports Arena', count: 'EA FC 25', icon: 'Trophy' },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Can students from other universities register for GIMS Arena?',
    answer:
      'Yes! GIMS Arena is open to students from all universities across Gujrat and neighboring cities, as well as invited public players. Just bring your student CNIC/University ID alongside your QR pass at the campus gate.',
  },
  {
    id: 'faq-2',
    question: 'Do I need an account just to view tournaments and rules?',
    answer:
      'No. Anyone can freely browse events, schedules, prize pools, and rules. You only sign up or log in when you click Register to lock your slot and receive your QR pass.',
  },
  {
    id: 'faq-3',
    question: 'How does the personal QR pass work at the campus entrance?',
    answer:
      'Once your entry fee is verified, your ticket pass switches to Paid and displays your personal QR code. Security and event coordinators scan it at the GIMS main gate to mark you Checked in.',
  },
  {
    id: 'faq-4',
    question: 'What if I register as a squad (PUBG Mobile or Valorant)?',
    answer:
      'Your team captain creates a squad, adds teammate names/game IDs, and pays one combined team entry fee. Every team member receives pass access under that squad registration.',
  },
  {
    id: 'faq-5',
    question: 'Are peripherals or laptops provided for programming & gaming?',
    answer:
      'Lab PCs and monitors are provided for Speed Programming and LAN FPS matches. For console fighting games and UI sprints, you may bring your own controller, headset, or laptop if you prefer.',
  },
];

export const SAMPLE_TICKET_PASS = {
  passCode: 'GIMS-26-TK8-0419',
  playerName: 'Hamza Tariq',
  university: 'GIMS Gujrat — BSCS 5th',
  eventTitle: 'Tekken 8: Iron Fist Clash',
  category: '1v1 Fighting Bracket',
  venue: 'Main Auditorium • Station 04',
  dateLabel: 'DEC 12, 2026 • 10:00 AM',
  status: 'Paid',
  seatOrSlot: 'Seed #14 • Group B',
  rulesNote: 'Bring CNIC + University Card. Arrive 20 mins before bracket lock.',
};

export const DESIGN_TOKENS_LIST = [
  { name: '--bg', hex: '#07070B', usage: 'Primary canvas background' },
  { name: '--surface', hex: '#101018', usage: 'Cards, panels, drawers' },
  { name: '--surface-2', hex: '#181822', usage: 'Inputs, elevated rows, chat user bubble' },
  { name: '--border', hex: '#2A2A38', usage: '1px structural borders & dividers' },
  { name: '--text', hex: '#F4F4F7', usage: 'Primary readable text' },
  { name: '--muted', hex: '#9B9BB0', usage: 'Secondary labels & metadata' },
  { name: '--accent', hex: '#FF2D3F', usage: 'Primary CTA, HUD brackets, live focus' },
  { name: '--accent-deep', hex: '#B0101F', usage: 'Gradient depth & pressed states' },
  { name: '--glow', hex: 'rgba(255,45,63,.35)', usage: 'Red hover/CTA aura' },
  { name: '--success', hex: '#2EE6A6', usage: 'STRICTLY Paid & Checked-in status only' },
  { name: '--ai', hex: '#4CC9F0', usage: 'STRICTLY Ask Arena AI chat UI only' },
];

export const EXTRA_ASSETS = {
  rgbImg,
  headsetImg,
  arenaImg,
  keyboardImg,
};
