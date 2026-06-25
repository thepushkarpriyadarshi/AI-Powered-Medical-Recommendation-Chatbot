export const features = [
  { icon: "MessageSquareHeart", title: "AI Medical Chatbot", desc: "Chat with an AI assistant trained on health knowledge for instant guidance." },
  { icon: "Stethoscope", title: "Symptom-Based Recommendations", desc: "Describe symptoms and receive structured next-step suggestions." },
  { icon: "UserRoundSearch", title: "Doctor-Only Suggestions", desc: "Get the right doctor/specialist recommendation based on symptoms." },
  { icon: "UserRound", title: "Doctor Recommendations", desc: "Discover qualified doctors near you, filtered by specialty." },
  { icon: "HeartPulse", title: "Health Tips", desc: "Daily, evidence-based tips for nutrition, sleep, fitness, and mind." },
  { icon: "History", title: "Chat History", desc: "Revisit prior conversations and recommendations anytime." },
];

export const testimonials = [
  { name: "Sarah K.", role: "Nurse", quote: "MediAssist AI helps my patients understand their symptoms before visits." },
  { name: "Dr. Imran A.", role: "GP", quote: "A thoughtful triage companion — clearly built with care for safety." },
  { name: "Priya M.", role: "Parent", quote: "Quick, calm answers when my kids feel unwell. Game changer." },
];

export const faqs = [
  { q: "Is MediAssist AI a replacement for a doctor?", a: "No. It offers informational guidance only. Always consult a qualified clinician." },
  { q: "Is my chat data private?", a: "Conversations are stored securely and never sold. You can delete history anytime." },
  { q: "Does it support emergencies?", a: "No. For emergencies call your local emergency number immediately." },
  { q: "Which languages are supported?", a: "English at launch, with more languages coming soon." },
];

export const doctors = [
  { name: "Dr. Aisha Khan", specialty: "Cardiologist", experience: 12, rating: 4.9, available: true, location: "Apollo Clinic, Mumbai" },
  { name: "Dr. Rohit Sharma", specialty: "Dermatologist", experience: 8, rating: 4.7, available: true, location: "Skin Care Center, Delhi" },
  { name: "Dr. Meera Patel", specialty: "Pediatrician", experience: 15, rating: 4.95, available: false, location: "Sunrise Children's, Pune" },
  { name: "Dr. Arjun Verma", specialty: "General Physician", experience: 10, rating: 4.6, available: true, location: "Wellness Clinic, Bengaluru" },
  { name: "Dr. Neha Singh", specialty: "Neurologist", experience: 14, rating: 4.85, available: true, location: "BrainCare, Hyderabad" },
  { name: "Dr. Sameer Joshi", specialty: "Orthopedist", experience: 11, rating: 4.7, available: false, location: "BoneFit, Chennai" },
];


export const tips = [
  { category: "Nutrition", title: "Eat the rainbow", desc: "Aim for 5 colors of fruits & vegetables daily for diverse micronutrients." },
  { category: "Fitness", title: "Move every hour", desc: "Short walks reduce stiffness and improve circulation." },
  { category: "Mental Health", title: "Box breathing", desc: "4-4-4-4 breathing calms the nervous system in 60 seconds." },
  { category: "Hydration", title: "Start with water", desc: "A glass of water first thing in the morning jump-starts metabolism." },
  { category: "Sleep", title: "Wind-down ritual", desc: "Dim lights 60 minutes before bed for deeper sleep." },
  { category: "Nutrition", title: "Mind the sugar", desc: "Keep added sugars below 25g/day for better long-term health." },
  { category: "Fitness", title: "Strength twice a week", desc: "Resistance training preserves muscle and bone density." },
  { category: "Mental Health", title: "Gratitude journal", desc: "Three lines a night improves mood over time." },
];

export const symptomChips = ["Fever", "Headache", "Cold", "Cough", "Stomach Pain", "Body Pain"];

export const DISCLAIMER =
  "This chatbot provides basic health guidance only. Please consult a qualified doctor for diagnosis or treatment.";

  export const mockChat = [
  {
    role: "ai",
    text: "Hi! I'm MediAssist AI. Describe your symptoms and I'll suggest the right doctor.",
  },
];

export const recentChats = [
  { title: "Fever guidance", time: "Today" },
  { title: "Headache check", time: "Yesterday" },
  { title: "Cough symptoms", time: "2 days ago" },
];