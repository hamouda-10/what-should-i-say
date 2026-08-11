import { MessageSquare, Briefcase, Heart, Coffee, ShieldAlert, GraduationCap, XOctagon, Banknote, HelpCircle, FileText } from 'lucide-react';

export const CATEGORIES = [
  {
    id: 'work',
    titleEn: 'Work & Career',
    titleAr: 'العمل والمسار المهني',
    descriptionEn: 'Interviews, salaries, resignations, and manager communication.',
    descriptionAr: 'المقابلات، الرواتب، الاستقالة، والتواصل مع المديرين.',
    icon: Briefcase,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    id: 'social',
    titleEn: 'Social & Friends',
    titleAr: 'الأصدقاء والمناسبات',
    descriptionEn: 'Apologies, congratulations, invitations, and casual chats.',
    descriptionAr: 'الاعتذارات، التهنئة، الدعوات، والمحادثات الودية.',
    icon: Coffee,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10'
  },
  {
    id: 'difficult',
    titleEn: 'Difficult Conversations',
    titleAr: 'المواقف الصعبة',
    descriptionEn: 'Saying no, boundaries, conflicts, and giving bad news.',
    descriptionAr: 'الرفض، وضع الحدود، الخلافات، وإيصال الأخبار السيئة.',
    icon: ShieldAlert,
    color: 'text-red-500',
    bg: 'bg-red-500/10'
  },
  {
    id: 'academic',
    titleEn: 'Academic',
    titleAr: 'الدراسة والجامعة',
    descriptionEn: 'Professors, extensions, emails, and classmates.',
    descriptionAr: 'الدكاترة، طلب تمديد، الإيميلات، وزملاء الدراسة.',
    icon: GraduationCap,
    color: 'text-indigo-500',
    bg: 'bg-indigo-500/10'
  },
  {
    id: 'business',
    titleEn: 'Business & Freelance',
    titleAr: 'العمل الحر والتجارة',
    descriptionEn: 'Clients, pricing, complaints, and negotiation.',
    descriptionAr: 'العملاء، التسعير، الشكاوى، والمفاوضات.',
    icon: Banknote,
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10'
  },
  {
    id: 'love',
    titleEn: 'Relationships',
    titleAr: 'العلاقات العاطفية',
    descriptionEn: 'Partner communication, resolving misunderstandings.',
    descriptionAr: 'التواصل مع شريك الحياة، وحل سوء التفاهم.',
    icon: Heart,
    color: 'text-pink-500',
    bg: 'bg-pink-500/10'
  },
  {
    id: 'support',
    titleEn: 'Requests & Help',
    titleAr: 'الطلبات والمساعدة',
    descriptionEn: 'Asking for favors, support, or specific information.',
    descriptionAr: 'طلب خدمة، دعم، أو معلومات معينة.',
    icon: HelpCircle,
    color: 'text-cyan-500',
    bg: 'bg-cyan-500/10'
  },
  {
    id: 'general',
    titleEn: 'General Everyday',
    titleAr: 'مواقف عامة',
    descriptionEn: 'Everyday messages, quick replies, and more.',
    descriptionAr: 'الرسائل اليومية، الردود السريعة، والمزيد.',
    icon: MessageSquare,
    color: 'text-zinc-500',
    bg: 'bg-zinc-500/10'
  }
];

export const TONES = [
  { id: 'professional', en: 'Professional', ar: 'احترافي' },
  { id: 'friendly', en: 'Friendly', ar: 'ودي' },
  { id: 'formal', en: 'Formal', ar: 'رسمي' },
  { id: 'casual', en: 'Casual', ar: 'غير رسمي / عفوي' },
  { id: 'confident', en: 'Confident', ar: 'واثق' },
  { id: 'polite', en: 'Polite', ar: 'مهذب جدًا' },
  { id: 'direct', en: 'Direct', ar: 'مباشر' },
  { id: 'diplomatic', en: 'Diplomatic', ar: 'دبلوماسي' },
  { id: 'persuasive', en: 'Persuasive', ar: 'مُقنع' },
  { id: 'empathetic', en: 'Empathetic', ar: 'متعاطف' }
];

export const PLATFORMS = [
  { id: 'whatsapp', en: 'WhatsApp', ar: 'واتساب' },
  { id: 'email', en: 'Email', ar: 'إيميل' },
  { id: 'linkedin', en: 'LinkedIn', ar: 'لينكد إن' },
  { id: 'sms', en: 'SMS', ar: 'رسالة نصية' },
  { id: 'instagram', en: 'Instagram', ar: 'إنستجرام' },
  { id: 'messenger', en: 'Messenger', ar: 'ماسنجر' },
  { id: 'verbal', en: 'Verbal / Spoken', ar: 'كلام مباشر' }
];

export const LENGTHS = [
  { id: 'short', en: 'Short & Concise', ar: 'قصير ومختصر' },
  { id: 'medium', en: 'Medium', ar: 'متوسط' },
  { id: 'detailed', en: 'Detailed', ar: 'مُفصّل' }
];
