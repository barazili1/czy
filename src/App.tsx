import React, { useState, useEffect, useMemo } from 'react';
import { 
  BrowserRouter,
  Routes,
  Route,
  useSearchParams,
  useLocation,
  Link,
  useNavigate
} from 'react-router-dom';
import { 
  Check, 
  Copy, 
  Send, 
  Youtube, 
  Download, 
  Wallet, 
  User, 
  Image as ImageIcon, 
  ChevronRight,
  Loader2,
  RefreshCcw,
  ShieldCheck,
  IdCard,
  ImagePlus,
  ArrowRight,
  Upload,
  CheckCircle,
  Shield,
  X,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronDown,
  LayoutGrid,
  Menu,
  Home,
  Plane,
  Apple,
  Flame,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DotLottiePlayer } from '@dotlottie/react-player';

// --- Constants & Data ---

const LANGUAGES = [
  { id: 1, name: 'uz', img: 'https://brazzil10.lineorgs.com/img/UZ.png' },
  { id: 2, name: 'fr', img: 'https://brazzil10.lineorgs.com/img/FR.png' },
  { id: 3, name: 'en', img: 'https://brazzil10.lineorgs.com/img/br.png' },
  { id: 5, name: 'ar', img: 'https://brazzil10.lineorgs.com/img/AR.png' },
  { id: 6, name: 'ru', img: 'https://brazzil10.lineorgs.com/img/RU.png' },
  { id: 7, name: 'pt', img: 'https://brazzil10.lineorgs.com/img/PT.png' },
  { id: 8, name: 'bd', img: 'https://brazzil10.lineorgs.com/img/BD.png' },
];

const PAYMENT_METHODS = [
  { id: 1, name: 'all', imgs: ['https://brazzil10.lineorgs.com/img/pays/all/visa.svg', 'https://brazzil10.lineorgs.com/img/pays/all/mastercard.svg', 'https://brazzil10.lineorgs.com/img/pays/all/webmoney.svg', 'https://brazzil10.lineorgs.com/img/pays/all/gpay.svg'] },
  { id: 2, name: 'bd', imgs: ['https://brazzil10.lineorgs.com/img/pays/bang/bcash.svg', 'https://brazzil10.lineorgs.com/img/pays/bang/nogod.svg', 'https://brazzil10.lineorgs.com/img/pays/bang/rocket.svg', 'https://brazzil10.lineorgs.com/img/pays/bang/pay.svg', 'https://brazzil10.lineorgs.com/img/pays/bang/visa.svg', 'https://brazzil10.lineorgs.com/img/pays/bang/mastercard.svg'] },
  { id: 4, name: 'uz', imgs: ['https://brazzil10.lineorgs.com/img/pays/uz/humo.svg', 'https://brazzil10.lineorgs.com/img/pays/uz/uzcard.svg', 'https://brazzil10.lineorgs.com/img/pays/uz/visa.svg', 'https://brazzil10.lineorgs.com/img/pays/uz/mastercard.svg'] },
  { id: 6, name: 'ru', imgs: ['https://brazzil10.lineorgs.com/img/pays/rus/visa.svg', 'https://brazzil10.lineorgs.com/img/pays/rus/mastercard.svg', 'https://brazzil10.lineorgs.com/img/pays/rus/mir.svg', 'https://brazzil10.lineorgs.com/img/pays/rus/webmoney.svg', 'https://brazzil10.lineorgs.com/img/pays/rus/gpay.svg'] },
  { id: 7, name: 'sn', imgs: ['https://brazzil10.lineorgs.com/img/pays/senegal/or.svg', 'https://brazzil10.lineorgs.com/img/pays/senegal/fm.svg'] },
  { id: 8, name: 'ci', imgs: ['https://brazzil10.lineorgs.com/img/pays/coted/or.svg', 'https://brazzil10.lineorgs.com/img/pays/coted/mtn.svg', 'https://brazzil10.lineorgs.com/img/pays/coted/mm.svg'] },
];

const TRANSLATIONS: Record<string, any> = {
  ar: {
    heroTitle: '<span class="text-brand-blue">1xBet</span><br/>احصل على مكافأة من',
    heroLeft: 'احصل على ما يصل <span class="text-brand-blue font-bold">إلى 100</span> دولار <br/> على إيداعك الأول',
    heroRight: '<span class="text-brand-blue font-bold">سهولة التسجيل والسحب السريع</span>',
    btnBonus: 'احصل على مكافأة',
    copied: 'تم النسخ',
    footerRights: 'جميع الحقوق محفوظة.',
    livePreview: 'المعاينة المباشرة للعبة',
    liveSync: 'مزامنة مباشرة',
    accessRequirements: 'متطلبات الوصول',
    stepPrefix: 'الخطوة',
    installApp: 'تثبيت تطبيق 1xbet',
    appRequired: 'تطبيق الهاتف الرسمي مطلوب',
    installBtn: 'تثبيت',
    registerAccount: 'تسجيل حساب',
    accessCode: 'استخدم كود الوصول الحصري',
    initialDeposit: 'الإيداع الأول',
    minDeposit: 'الحد الأدنى المطلوب: <span class="text-emerald-400 font-bold">5$</span> أو <span class="text-emerald-400 font-bold">250 ج.م</span>',
    verifyTransaction: 'التحقق من المعاملة',
    enterIdAndUpload: 'أدخل المعرف وارفع إثبات الإيداع',
    userIdPlaceholder: 'أدخل معرف المستخدم (من 9 إلى 12 رقم)',
    minDigits: 'من 9 إلى 12 رقم',
    changeImage: 'تغيير الصورة',
    depositProof: 'إثبات الإيداع',
    idProfile: 'هوية الحساب',
    verifyBtn: 'التحقق والوصول',
    systemVerification: 'التحقق من النظام',
    analyzingManifest: 'تحليل البيانات',
    validatingId: 'التحقق من المعرف:',
    adminApproved: 'تمت الموافقة من المسؤول',
    waitingAdmin: 'في انتظار المسؤول...',
    redirecting: 'جاري التوجيه...',
    connecting: 'جاري الاتصال بالعقد...',
    verificationComplete: 'اكتمل التحقق',
    onlineStatus: 'المستخدمون المتاحون حالياً للمكافأة',
    secureGateway: 'بوابة آمنة',
    accessRequirementsFoot: 'بالتحقق، فإنك تؤكد أنك أكملت جميع المتطلبات. نظام التحقق الآلي v1.3 نشط.',
    verificationSubmitted: 'تم تقديم طلب التحقق بنجاح!',
    tutorialVideo: 'فيديو تعليمي',
    getBonusLabel: 'احصل على مكافأة 1XBET',
    chooseGame: 'اختر لعبتك',
    closeMenu: 'إغلاق القائمة',
    totalLoss: 'مجموع خسائر اليوم',
    totalProfit: 'مجموع ربح اليوم',
    onlineUsers: 'المستخدمين الان',
    odds: 'الاحتمال',
    levelOne: 'المستوي الاول',
    start: 'بدأ',
    reset: 'اعاده بدأ',
    hours: 'ساعة',
    minutes: 'دقيقة',
    seconds: 'ثانية',
    termsTitle: 'الشروط والاحكام',
    step1Title: 'التواصل الاجتماعي والتعليمات',
    step2Title: 'جاهزية النظام',
    step3Title: 'البروموكود VIP',
    step4Title: 'متطلبات الاستثمار',
    step5Title: 'تحديد الهوية',
    step6Title: 'أدلة التحقق (إجباري)',
    watchVideoFirst: 'شاهد الفيديو اولاً',
    vipPromoLabel: 'البروموكود VIP',
    enterIdInput: 'أدخل الـ ID الخاص بك (من 9 إلى 12 رقم)',
    promoScreenshot: 'سكرين شوت البروموكود (إجباري)',
    depositScreenshot: 'سكرين شوت الإيداع (إجباري)',
    sendRequest: 'إرسال الطلب',
    verifyingImages: 'جاري التحقق من الصور...',
    socialTasks: [
      { label: "انضم لقناة التليجرام", icon: Send, color: "text-blue-400", link: "https://t.me/IIIIIIIIIIIIIIIIIIIIII00" },
      { label: "انضم لقناة اليوتيوب", icon: Youtube, color: "text-red-500", link: "https://youtube.com/@1xbet1113?si=5RF5f_flB5N-cGHt" }
    ],
    join: 'انضم',
    minDepositLabel: 'الحد الأدنى للإيداع',
    copiedSuccess: 'تم النسخ بنجاح',
    systemStatus: 'حالة النظام',
    authenticated: 'تم التوثيق',
    verifyingIdentity: 'جاري التحقق من الهوية...',
    unauthorizedMessage: 'انت غير مسجل بالبروموكود الخاص بينا',
    unauthorizedAccess: 'دخول غير مصرح به',
    liveSignalActive: 'إشارة مباشرة نشطة',
    onlineUsersLabel: 'المستخدمون نشطون:',
    back: 'رجوع',
    slides: [
      { title: 'CRASH', content: 'توقع متى ستتوقف الطائرة وضاعف أموالك في ثوانٍ.', icon: 'https://brazzil10.lineorgs.com/img/s1.png' },
      { title: 'APPLE OF FORTUNE', content: 'اختر الخلايا الصحيحة لتكبير أرباحك وتجنب التفاح الفاسد.', icon: 'https://brazzil10.lineorgs.com/img/s2.png' }
    ]
  },
  uz: {
    heroTitle: '<span class="text-brand-blue">1xBetdan</span><br/>bonusga ega bo\'ling',
    heroLeft: 'Birinchi depozitga <span class="text-brand-blue font-bold">1 300 000 UZS gacha</span> bonusga ega bo\'ling',
    heroRight: '<span class="text-brand-blue font-bold">Qulay ro\'yxatdan o\'tish va</span> mablag\'ni tez yechib olish.',
    btnBonus: 'Bonus olish',
    copied: 'Nusxalangan',
    footerRights: 'Barcha huquqlar himoyalangan.',
    totalLoss: 'Bugungi umumiy yo\'qotishlar',
    totalProfit: 'Bugungi umumiy foyda',
    onlineUsers: 'Hozirgi foydalanuvchilar',
    odds: 'Ehtimollik',
    levelOne: '1-daraja',
    start: 'Boshlash',
    reset: 'Qayta tiklash',
    hours: 'soat',
    minutes: 'daqiqa',
    seconds: 'soniya',
    termsTitle: 'Shartlar va qoidalar',
    step1Title: 'Ijtimoiy tarmoqlar va ko\'rsatmalar',
    step2Title: 'Tizim tayyorligi',
    step3Title: 'VIP Promokod',
    step4Title: 'Investitsiya talablari',
    step5Title: 'Identifikatsiya',
    step6Title: 'Tasdiqlash dalillari (Majburiy)',
    watchVideoFirst: 'Avval videoni ko\'ring',
    vipPromoLabel: 'VIP Promokod',
    enterIdInput: 'ID-ni kiriting (9 dan 12 gacha raqam)',
    promoScreenshot: 'Promokod skrinshoti (Majburiy)',
    depositScreenshot: 'Depozit skrinshoti (Majburiy)',
    sendRequest: 'So\'rov yuborish',
    verifyingImages: 'Rasmlar tekshirilmoqda...',
    socialTasks: [
      { label: "Telegram kanalga qo'shiling", icon: Send, color: "text-blue-400", link: "https://t.me/IIIIIIIIIIIIIIIIIIIIII00" },
      { label: "YouTube kanalga a'zo bo'ling", icon: Youtube, color: "text-red-500", link: "https://youtube.com/@1xbet1113?si=5RF5f_flB5N-cGHt" }
    ],
    join: "Qo'shilish",
    minDepositLabel: 'Minimal depozit',
    copiedSuccess: 'Muvaffaqiyatli nusxalandi',
    systemStatus: 'Tizim holati',
    authenticated: 'Tasdiqlangan',
    verifyingIdentity: 'Shaxsni tasdiqlash...',
    unauthorizedMessage: 'Siz bizning promokodimiz bilan ro\'yxatdan o\'tmagansiz',
    unauthorizedAccess: 'Ruxsatsiz kirish',
    liveSignalActive: 'Jonli signal faol',
    onlineUsersLabel: 'onlayn foydalanuvchilar:',
    back: 'Orqaga',
    slides: [
      { title: 'CRASH', content: 'Samolyot qachon to\'xtashini taxmin qiling va pulingizni bir necha soniyada ko\'paytiring.', icon: 'https://brazzil10.lineorgs.com/img/s1.png' },
      { title: 'APPLE OF FORTUNE', content: 'To\'g\'ri katakchalarni tanlang va yutuqlaringizni oshiring, chirigan olmalardan ehtiyot bo\'ling.', icon: 'https://brazzil10.lineorgs.com/img/s2.png' }
    ]
  },
  en: {
    heroTitle: 'Get <span class="text-brand-blue">1xBet</span> bonus',
    heroLeft: 'Get <span class="text-brand-blue font-bold">100$</span><br/> on the first deposit',
    heroRight: '<span class="text-brand-blue font-bold">Simple registration.</span><br/>Fast withdrawals.',
    btnBonus: 'Get Bonus',
    copied: 'Copied',
    footerRights: 'All rights reserved.',
    livePreview: 'Live Game Preview',
    liveSync: 'Live Sync',
    accessRequirements: 'Access Requirements',
    stepPrefix: 'STEP',
    installApp: 'Install 1xbet Application',
    appRequired: 'Official mobile application required',
    installBtn: 'Install',
    registerAccount: 'Register Account',
    accessCode: 'Use the exclusive access code',
    initialDeposit: 'Initial Deposit',
    minDeposit: 'Minimum required: <span class="text-emerald-400 font-bold">$5</span> or <span class="text-emerald-400 font-bold">250 EGP</span>',
    verifyTransaction: 'Verify Transaction',
    enterIdAndUpload: 'Enter ID & Upload proof of deposit',
    userIdPlaceholder: 'Enter 1xbet User ID (9-12 digits)',
    minDigits: '9 TO 12 DIGITS',
    changeImage: 'Change Image',
    depositProof: 'Deposit Proof',
    idProfile: 'ID Profile',
    verifyBtn: 'VERIFY & ACCESS',
    systemVerification: 'System Verification',
    analyzingManifest: 'Analyzing Manifest',
    validatingId: 'Validating ID:',
    adminApproved: 'Admin Approved',
    waitingAdmin: 'Waiting for Admin...',
    redirecting: 'Redirecting to engine...',
    connecting: 'Connecting to nodes...',
    verificationComplete: 'Verification Complete',
    onlineStatus: 'Users Get Bonus Online',
    secureGateway: 'Secure Gateway',
    accessRequirementsFoot: 'By verifying, you confirm that you have completed all requirements. Automated verification system v1.3 is active.',
    verificationSubmitted: 'Verification submitted successfully!',
    tutorialVideo: 'Tutorial Video',
    getBonusLabel: 'GET 1XBET BONUS',
    chooseGame: 'CHOOSE YOUR GAME',
    closeMenu: 'Close Menu',
    totalLoss: 'Total loss of the day',
    totalProfit: 'Total profit of the day',
    onlineUsers: 'Online users',
    odds: 'Odds',
    levelOne: 'Level 1',
    start: 'Start',
    reset: 'Reset',
    hours: 'hrs',
    minutes: 'min',
    seconds: 'sec',
    termsTitle: 'Terms & Conditions',
    step1Title: 'Social & Instructions',
    step2Title: 'System Readiness',
    step3Title: 'VIP Promocode',
    step4Title: 'Investment Requirements',
    step5Title: 'Identification',
    step6Title: 'Evidence Check (Required)',
    watchVideoFirst: 'Watch Video First',
    vipPromoLabel: 'VIP Promocode',
    enterIdInput: 'Enter your ID (9-12 digits)',
    promoScreenshot: 'Promocode Screenshot (Required)',
    depositScreenshot: 'Deposit Screenshot (Required)',
    sendRequest: 'Send Request',
    verifyingImages: 'Verifying images...',
    socialTasks: [
      { label: "Join Telegram Channel", icon: Send, color: "text-blue-400", link: "https://t.me/IIIIIIIIIIIIIIIIIIIIII00" },
      { label: "Join YouTube Channel", icon: Youtube, color: "text-red-500", link: "https://youtube.com/@1xbet1113?si=5RF5f_flB5N-cGHt" }
    ],
    join: 'Join',
    minDepositLabel: 'Minimum Deposit',
    copiedSuccess: 'Copied Successfully',
    systemStatus: 'System Status',
    authenticated: 'Authenticated',
    verifyingIdentity: 'Verifying Identity...',
    unauthorizedMessage: 'You are not registered with our promocode',
    unauthorizedAccess: 'Unauthorized Access',
    liveSignalActive: 'Live Signal Active',
    onlineUsersLabel: 'online users:',
    back: 'Back',
    slides: [
      { title: 'CRASH', content: 'Predict when the plane will stop and multiply your money in seconds.', icon: 'https://brazzil10.lineorgs.com/img/s1.png' },
      { title: 'APPLE OF FORTUNE', content: 'Pick the right cells to grow your wins and avoid the rotten apples.', icon: 'https://brazzil10.lineorgs.com/img/s2.png' }
    ]
  }
};
// Note: Other languages can be filled similarly, using English as fallback.
Object.keys(TRANSLATIONS).forEach(lang => {
  if (lang !== 'en' && lang !== 'ar' && lang !== 'uz') {
    TRANSLATIONS[lang] = { ...TRANSLATIONS.en, ...TRANSLATIONS[lang] };
  }
});

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`font-display font-black text-2xl md:text-4xl flex items-center select-none ${className}`}>
    <span className="text-brand-blue drop-shadow-[0_0_20px_rgba(0,123,255,0.4)]">1X</span>
    <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">BET</span>
  </div>
);

const VideoBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden select-none pointer-events-none">
    <video
      autoPlay
      muted
      loop
      playsInline
      className="absolute inset-0 w-full h-full object-cover scale-[1.02] opacity-90"
    >
      <source src="https://www.image2url.com/r2/default/videos/1778860213177-611365da-b8bd-4b98-98eb-c77a963cd278.mp4" type="video/mp4" />
    </video>
    <div className="absolute inset-0 bg-black/10 backdrop-blur-[0.5px]" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 opacity-50" />
  </div>
);

const Conditions = ({ t, promoHref = 'https://reffpa.com/L?tag=d_2845435m_27409c_&site=2845435&ad=27409' }: { t: any, promoHref?: string }) => {
  const [userID, setUserID] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [depositFile, setDepositFile] = useState<File | null>(null);
  const [promoFile, setPromoFile] = useState<File | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedGame, setSelectedGame] = useState("crash");

  useEffect(() => {
    const game = localStorage.getItem('selected_game');
    if (game) setSelectedGame(game);
  }, [location.key, location.pathname]);

  const handleCopy = () => {
    navigator.clipboard.writeText("KAJO117");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "deposit" | "promo") => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (type === "deposit") setDepositFile(file);
      else setPromoFile(file);
    }
  };

  const handleSubmit = () => {
    if (!userID || userID.length < 9 || userID.length > 12 || !depositFile || !promoFile) return;
    
    setIsVerifying(true);
    setTimeout(() => {
      setIsSubmitting(true);
      setIsVerifying(false);
      
      setTimeout(() => {
        setIsSubmitting(false);
        localStorage.setItem('validated_id', userID);
        navigate('/engine');
      }, 5000);
    }, 3000);
  };

  const isApple = selectedGame === 'apple';
  
  // Game theme variables for high precision design
  const themeColor = isApple ? 'text-red-500' : 'text-brand-blue';
  const themeColorLight = isApple ? 'text-red-400' : 'text-cyan-400';
  const themeBg = isApple ? 'bg-red-500' : 'bg-brand-blue';
  const themeBorder = isApple ? 'border-red-500/20' : 'border-brand-blue/20';
  const themeBorderFocus = isApple ? 'focus:border-red-500/50' : 'focus:border-brand-blue/50';
  const themeBorderActive = isApple ? 'hover:border-red-500/40' : 'hover:border-brand-blue/40';
  const themeGlowStyle = isApple 
    ? 'shadow-[0_0_30px_rgba(239,68,68,0.25)] border-red-500/30' 
    : 'shadow-[0_0_30px_rgba(0,123,255,0.25)] border-brand-blue/30';
  const themePillGlow = isApple 
    ? 'shadow-[0_0_15px_rgba(239,68,68,0.4)]' 
    : 'shadow-[0_0_15px_rgba(0,123,255,0.4)]';
  const stepIconBg = isApple ? 'bg-red-500/10 border-red-500/30' : 'bg-brand-blue/10 border-brand-blue/30';
  const primaryGlowGradient = isApple 
    ? 'from-red-600 to-rose-500 shadow-[0_0_25px_rgba(239,68,68,0.45)]' 
    : 'from-brand-blue to-cyan-500 shadow-[0_0_25px_rgba(0,123,255,0.45)]';

  // Animation Variant maps
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 200, damping: 25 } 
    }
  };

  return (
    <div className="flex flex-col min-h-screen max-w-lg mx-auto text-white overflow-x-hidden relative pt-20">
      <VideoBackground />

      {/* Decorative Subtle Background Orbs to boost visual immersion */}
      <div className="absolute top-[10%] left-[-15%] w-[180px] h-[180px] rounded-full bg-brand-blue/5 blur-[80px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-15%] w-[200px] h-[200px] rounded-full bg-red-500/5 blur-[90px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[150px] h-[150px] rounded-full bg-cyan-500/5 blur-[70px] pointer-events-none -z-10" />

      <motion.div 
        variants={listVariants}
        initial="hidden"
        animate="show"
        className="flex-1 overflow-y-auto px-6 py-6 pb-32 space-y-7 relative z-10 custom-scrollbar"
      >
        {/* Dynamic Header Box */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')} 
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all duration-300 group"
            >
              <RefreshCcw className="w-4.5 h-4.5 text-white/70 group-hover:rotate-180 transition-transform duration-500" />
            </button>
            <h2 className="text-xl md:text-2.5xl font-black font-display text-white uppercase tracking-tight">
              {t.termsTitle || 'الشروط والاحكام'}
            </h2>
          </div>
          
          <div className={`relative overflow-hidden bg-gradient-to-r from-[#04091a]/90 to-[#02040a]/90 border ${themeBorder} rounded-3xl p-5 shadow-[0_15px_40px_rgba(0,0,0,0.6),inset_0_1px_15px_rgba(255,255,255,0.05)] flex items-center gap-4.5 backdrop-blur-xl group transition-all duration-500 hover:border-white/15`}>
            {/* Ambient visual gradient inside the main display card */}
            <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full ${isApple ? 'bg-red-500/10' : 'bg-brand-blue/10'} blur-2xl transition-all duration-500 group-hover:scale-125`} />
            <div className="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            
            <div className={`p-3 bg-black/50 rounded-2xl border border-white/10 shadow-inner group-hover:scale-105 transition-transform duration-300 relative z-10`}>
              {isApple ? (
                <Apple className="w-7 h-7 text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.7)] animate-[pulse_2s_infinite]" />
              ) : (
                <Plane className="w-7 h-7 text-brand-blue drop-shadow-[0_0_10px_rgba(0,123,255,0.7)] rotate-45 animate-[pulse_1.5s_infinite]" />
              )}
            </div>
            
            <div className="text-left flex-1 relative z-10">
              <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] font-mono block mb-1">
                Active Game Channel
              </span>
              <span className="text-base md:text-lg font-black text-white uppercase tracking-tight block">
                {isApple 
                  ? (t.lang === 'ar' || t.termsTitle === 'الشروط والاحكام' ? 'لعبة تفاح الحظ' : 'Apple Of Fortune') 
                  : (t.lang === 'ar' || t.termsTitle === 'الشروط والاحكام' ? 'لعبة كراش (الطيارة)' : 'Crash Game Aviator')}
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full relative z-10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest font-mono">Live</span>
            </div>
          </div>
        </motion.div>

        {/* 1. Social Tasks Component Area */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>01</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.step1Title || 'التواصل الاجتماعي والتعليمات'}
            </h3>
          </div>

          {/* Majestic Video Embed Frame */}
          <div className="relative group overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-black/60">
            <div className={`absolute -inset-1 bg-gradient-to-r ${isApple ? 'from-red-500/10 to-transparent' : 'from-brand-blue/10 to-transparent'} opacity-50 group-hover:opacity-80 transition-opacity blur-xl rounded-[2rem]`}></div>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border border-white/5 bg-black/80">
              <video 
                className="absolute inset-0 w-full h-full object-cover rounded-3xl"
                controls
                playsInline
                src="https://www.image2url.com/r2/default/videos/1779210144315-363388cd-f342-42f2-ac6a-ba06e4bbbd49.mp4"
              ></video>
            </div>
            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-xl px-3 py-1.5 rounded-full border border-white/15 flex items-center gap-2 pointer-events-none">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
              <span className="text-[9px] font-black uppercase text-white/90 tracking-widest">{t.watchVideoFirst || 'شاهد الفيديو اولاً'}</span>
            </div>
          </div>

          {/* Social Links Rows */}
          <div className="grid grid-cols-1 gap-3.5">
            {(t.socialTasks || [
              { label: "انضم لقناة التليجرام", icon: Send, color: "text-blue-400", link: "https://t.me/IIIIIIIIIIIIIIIIIIIIII00" },
              { label: "انضم لقناة اليوتيوب", icon: Youtube, color: "text-red-500", link: "https://youtube.com/@1xbet1113?si=5RF5f_flB5N-cGHt" }
            ]).map((task: any, i: number) => {
              const TaskIcon = task.label.includes('Telegram') || task.label.includes('تليجرام') ? Send : Youtube;
              return (
                <div 
                  key={i} 
                  className="relative overflow-hidden flex flex-row-reverse items-center justify-between p-4 bg-gradient-to-r from-white/[0.02] to-transparent rounded-2.5xl border border-white/10 hover:border-white/15 transition-all duration-300 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <div className="flex flex-row-reverse items-center gap-3.5">
                    <div className="p-2 bg-white/5 rounded-xl border border-white/5 shadow-inner">
                      <TaskIcon className={`w-5 h-5 ${task.color} group-hover:scale-110 transition-transform`} />
                    </div>
                    <span className="text-sm font-black tracking-wide bg-gradient-to-l from-white to-white/70 bg-clip-text text-transparent">
                      {task.label}
                    </span>
                  </div>
                  
                  <a 
                    href={task.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative z-10 px-4.5 py-1.5 bg-white/5 border border-white/15 hover:border-white/30 rounded-full text-[10px] font-black text-white hover:text-white uppercase transition-all duration-300 shadow-xl`}
                  >
                    {t.join || 'انضم'}
                    {/* Inner glowing pulse line */}
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                  </a>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* 2. Application Download Area */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>02</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.step2Title || 'جاهزية النظام'}
            </h3>
          </div>
          
          <a 
            href={promoHref}
            target="_blank"
            rel="noreferrer"
            className={`relative overflow-hidden flex flex-row-reverse items-center justify-between p-5 bg-gradient-to-l from-[#09152b]/50 to-transparent rounded-3xl border border-white/10 hover:border-brand-blue/35 cursor-pointer hover:bg-brand-blue/[0.04] transition-all duration-300 group`}
          >
            {/* Sliding sheen visual */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000" />

            <div className="flex flex-row-reverse items-center gap-3.5">
              <div className="p-3 bg-brand-blue/15 border border-brand-blue/30 rounded-2xl group-hover:scale-105 transition-transform duration-300">
                <Download className="w-5 h-5 text-brand-blue animate-bounce" />
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-brand-blue/80 uppercase tracking-wider block mb-0.5 font-mono">Official Link 1.1s</span>
                <span className="text-sm font-black uppercase text-white tracking-wide block group-hover:text-cyan-300 transition-colors">
                  {t.installBtn || 'تحميل 1XBET'}
                </span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/30 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
          </a>
        </motion.section>

        {/* 3. VIP Promocode Component Card */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>03</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.vipPromoLabel || t.step3Title || 'البروموكود VIP'}
            </h3>
          </div>

          <div className={`relative group w-full ${themeGlowStyle} bg-gradient-to-b from-[#0b101c]/80 to-[#03060c]/80 border rounded-3xl overflow-hidden p-2 backdrop-blur-2xl transition-all duration-500`}>
            {/* Laser ambient reflections inside the coupon border */}
            <div className="absolute top-[1px] left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-90 animate-pulse" />
            <div className="absolute bottom-[1px] left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-90 animate-pulse" />

            <div className="flex items-center justify-between gap-3 relative z-0 w-full rounded-2xl bg-black/40 p-2.5 border border-white/5">
              <div className="flex-1 py-4 px-1 sm:px-3 font-mono text-xl sm:text-3xl md:text-4xl font-extrabold tracking-[0.15em] sm:tracking-[0.25em] text-white text-center select-all group-hover:text-cyan-300 transition-colors duration-300 pr-2 sm:pr-5">
                KAJO117
              </div>
              <button 
                onClick={handleCopy}
                className={`relative px-6 py-4 rounded-xl font-black text-xs flex items-center gap-2 transition-all shrink-0 cursor-pointer overflow-hidden ${
                  copied 
                    ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]" 
                    : `${themeBg} text-white ${themePillGlow} hover:brightness-110 active:scale-95`
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-[150%] animate-[shimmer_2s_infinite]" />
                {copied ? (t.copied || "تم النسخ") : <Copy className="w-[17px] h-[17px]" />}
              </button>
            </div>
            
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-emerald-500 rounded-3xl text-white font-black text-sm shadow-[0_0_40px_rgba(16,185,129,0.7)] border border-emerald-400"
                >
                  <div className="flex items-center gap-2.5">
                    <Check className="w-5 h-5 animate-bounce stroke-[3px]" />
                    <span className="uppercase tracking-widest">{t.copiedSuccess || "تم النسخ بنجاح"}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* 4. Minimum Investment Requirements Card */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>04</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.step4Title || 'متطلبات الاستثمار'}
            </h3>
          </div>

          <div className={`p-6 bg-gradient-to-br from-[#121c32]/80 via-[#070b14]/95 to-[#04060c]/95 rounded-3xl border border-white/10 flex flex-row-reverse items-center justify-between shadow-2xl relative overflow-hidden group hover:border-[#ffffff15] transition-all duration-300`}>
            {/* Holographic accent inside investment metric card */}
            <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-1 text-right relative z-10">
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest font-mono">
                {t.minDepositLabel || 'الحد الأدنى للإيداع'}
              </p>
              <p className="text-2xl md:text-3xl font-black text-white tracking-tight" dir="ltr">
                300 EGP <span className={`${themeColor} mx-1.5`}>|</span> 5$
              </p>
            </div>
            <div className="p-3.5 bg-white/5 rounded-2.5xl border border-white/5 shadow-inner relative z-10 group-hover:scale-105 transition-transform duration-300">
              <Wallet className="w-7 h-7 text-white/30 group-hover:text-white/60 transition-colors" />
            </div>
          </div>
        </motion.section>

        {/* 5. Biometric Identity ID Input Block */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>05</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.step5Title || 'تحديد الهوية'}
            </h3>
          </div>

          <div className="relative group rounded-2xl">
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none z-10">
              <User className={`w-5 h-5 text-white/20 group-focus-within:${themeColor} transition-colors duration-300`} />
            </div>
            <input
              type="number"
              value={userID}
              onChange={(e) => setUserID(e.target.value)}
              placeholder={t.enterIdInput || "أدخل الـ ID الخاص بك"}
            className={`w-full bg-[#050811]/90 border border-white/10 rounded-2.5xl py-4.5 pr-12 pl-5 text-white placeholder-white/30 text-right font-mono text-sm focus:outline-none ${themeBorderFocus} transition-all duration-300 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]`}
          />
          {(userID.length >= 9 && userID.length <= 12) && (
            <div className="absolute left-4 inset-y-0 flex items-center z-10">
              <Check className="w-5 h-5 text-emerald-400 stroke-[3px]" />
            </div>
          )}
          </div>
        </motion.section>

        {/* 6. High-Fidelity Verification Evidence Upload Frame */}
        <motion.section variants={itemVariants} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className={`w-7 h-7 rounded-lg ${stepIconBg} flex items-center justify-center border font-mono`}>
              <span className={`text-xs font-black ${themeColor}`}>06</span>
            </div>
            <h3 className="text-xs md:text-sm font-black text-white/50 uppercase tracking-widest">
              {t.step6Title || 'أدلة التحقق (إجباري)'}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Promo Upload Slot */}
            <div className="relative group">
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                onChange={(e) => handleFileChange(e, "promo")}
                accept="image/*"
              />
              <div className={`aspect-square rounded-2.5xl border-2 border-dashed ${
                promoFile 
                  ? "border-emerald-500 bg-emerald-500/5" 
                  : `border-white/10 ${themeBorderActive} bg-white/[0.02] hover:bg-white/[0.04] shadow-[inset_0_0_15px_rgba(0,0,0,0.4)]`
              } flex flex-col items-center justify-center gap-2.5 p-4.5 transition-all duration-300 relative overflow-hidden`}>
                {promoFile ? (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img src={URL.createObjectURL(promoFile)} className="w-full h-full object-cover opacity-35" alt="promo" />
                    </div>
                    <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/30 relative z-20">
                      <Check className="w-5 h-5 text-emerald-400 stroke-[3px] animate-[pulse_1s_infinite]" />
                    </div>
                    <span className="text-[10px] font-black text-center px-2 leading-relaxed text-emerald-400 relative z-20 uppercase tracking-wider">
                      {t.promoScreenshot ? t.promoScreenshot.split(' ')[0] : "Verified Coupon"}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="p-3 bg-white/5 rounded-2xl border border-white/5 shadow-inner group-hover:scale-105 transition-transform">
                      <ImageIcon className="w-5 h-5 text-white/30 group-hover:text-cyan-400" />
                    </div>
                    <span className="text-[9.5px] font-black text-center leading-relaxed text-white/40 group-hover:text-white/60 transition-colors uppercase tracking-wider">
                      {t.promoScreenshot || "سكرين شوت البروموكود (إجباري)"}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Deposit Upload Slot */}
            <div className="relative group">
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                onChange={(e) => handleFileChange(e, "deposit")}
                accept="image/*"
              />
              <div className={`aspect-square rounded-2.5xl border-2 border-dashed ${
                depositFile 
                  ? "border-emerald-500 bg-emerald-500/5" 
                  : `border-white/10 ${themeBorderActive} bg-white/[0.02] hover:bg-white/[0.04] shadow-[inset_0_0_15px_rgba(0,0,0,0.4)]`
              } flex flex-col items-center justify-center gap-2.5 p-4.5 transition-all duration-300 relative overflow-hidden`}>
                {depositFile ? (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img src={URL.createObjectURL(depositFile)} className="w-full h-full object-cover opacity-35" alt="deposit" />
                    </div>
                    <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/30 relative z-20">
                      <Check className="w-5 h-5 text-emerald-400 stroke-[3px] animate-[pulse_1s_infinite]" />
                    </div>
                    <span className="text-[10px] font-black text-center px-2 leading-relaxed text-emerald-400 relative z-20 uppercase tracking-wider">
                      {t.depositScreenshot ? t.depositScreenshot.split(' ')[0] : "Deposit Ok"}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="p-3 bg-white/5 rounded-2xl border border-white/5 shadow-inner group-hover:scale-105 transition-transform">
                      <ImageIcon className="w-5 h-5 text-white/30 group-hover:text-cyan-400" />
                    </div>
                    <span className="text-[9.5px] font-black text-center leading-relaxed text-white/40 group-hover:text-white/60 transition-colors uppercase tracking-wider">
                      {t.depositScreenshot || "سكرين شوت الإيداع (إجباري)"}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>

      {/* Elegant Cybernetic Action Dock (Bottom Bar) */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-[#040713]/95 to-transparent border-t border-white/10 max-w-lg mx-auto z-[39] pb-28 md:pb-32">
        <button 
          onClick={handleSubmit}
          disabled={!userID || userID.length < 9 || userID.length > 12 || !depositFile || !promoFile || isVerifying}
          className={`w-full py-4.5 bg-gradient-to-r ${primaryGlowGradient} rounded-2xl font-black text-white hover:brightness-110 active:scale-[0.98] transition-all duration-300 disabled:opacity-40 disabled:grayscale disabled:pointer-events-none uppercase tracking-widest relative overflow-hidden group cursor-pointer text-sm`}
        >
          {/* Pulsing light scanning sweep across submit button */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:animate-[shimmer_1.8s_infinite]" style={{ animationDuration: '2.5s' }} />
          
          <span className="relative z-10 flex items-center justify-center gap-2.5">
            {isVerifying ? (
              <>
                <Loader2 className="w-[18px] h-[18px] animate-spin" />
                {t.verifyingImages || "جاري التحقق من الصور..."}
              </>
            ) : (
              <>
                <ShieldCheck className="w-[18px] h-[18px] drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] animate-pulse" />
                {t.sendRequest || "إرسال الطلب"}
              </>
            )}
          </span>
        </button>
      </div>

      {/* Advanced Verification Modal (Progress Dialogue) */}
      <AnimatePresence>
        {isSubmitting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[4000] flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 15 }}
              transition={{ type: 'spring', stiffness: 220, damping: 25 }}
              className="relative w-full max-w-sm bg-[#060a16] border border-cyan-500/25 p-8 md:p-10 rounded-[2.5rem] flex flex-col items-center gap-7.5 shadow-[0_25px_60px_rgba(0,123,255,0.3)] overflow-hidden"
            >
              {/* Internal decorative background lights */}
              <div className="absolute -top-10 -left-10 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-brand-blue/10 rounded-full blur-2xl" />

              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  className="w-20 h-20 text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                >
                  <RefreshCcw className="w-full h-full stroke-[1.2px]" />
                </motion.div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] animate-pulse" />
                </div>
              </div>
              
              <div className="text-center space-y-4.5 w-full relative z-10">
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-black font-display text-white uppercase tracking-tighter">
                     {t.systemVerification || "التحقق من النظام"}
                  </h4>
                  <p className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Awaiting Security Compliance</p>
                </div>
                
                <div className="space-y-2.5 w-full bg-black/40 p-4 rounded-2xl border border-white/5 shadow-inner">
                  {[
                    { label: t.analyzingManifest || "تحليل البيانات", status: "checking" },
                    { label: t.validatingId || "التحقق من المعرف", status: "checking" },
                    { label: t.secureGateway || "بوابة آمنة", status: "pending" }
                  ].map((step, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + idx * 0.9 }}
                      className="flex flex-row-reverse items-center justify-between gap-4 w-full"
                    >
                      <span className="text-[10.5px] font-extrabold text-white/70 uppercase text-right font-display leading-tight">{step.label}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[8px] font-black text-cyan-400 font-mono tracking-widest">{idx === 2 ? 'SECURE' : 'SYNCING'}</span>
                        <motion.div 
                          animate={{ 
                            scale: [1, 1.25, 1],
                            backgroundColor: idx === 2 ? ["rgba(16,185,129,0.3)", "rgba(16,185,129,0.8)", "rgba(16,185,129,0.3)"] : ["rgba(34,211,238,0.3)", "rgba(34,211,238,0.8)", "rgba(34,211,238,0.3)"]
                          }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full shrink-0"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-2">
                  <p className="text-[10px] text-white/30 font-black uppercase flex items-center justify-center gap-2 tracking-widest font-mono">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    {t.verifyingImages || "فحص عميق جاري..."}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header = ({ currentLang, onLangChange, onShowGames }: { currentLang: string, onLangChange: (lang: string) => void, onShowGames: () => void }) => {
  const [showLangs, setShowLangs] = useState(false);
  const langObj = LANGUAGES.find(l => l.name === currentLang) || LANGUAGES[2];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-5xl z-50 bg-black/55 backdrop-blur-2xl border border-white/15 rounded-2xl md:rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_20px_rgba(0,123,255,0.1)] transition-all duration-300">
      <div className="px-4 md:px-8 h-14 md:h-16 flex items-center justify-between">
        <a href="/" className="shrink-0 hover:scale-105 active:scale-95 transition-transform">
          <Logo />
        </a>

        <div className="flex items-center gap-2.5 md:gap-4">
          <a href="#" className="p-1.5 md:p-2.5 bg-white/5 hover:bg-brand-blue hover:text-white rounded-lg md:rounded-full border border-white/5 transition-all duration-300">
            <Download size={18} className="text-white md:w-5 md:h-5" />
          </a>

          <div className="relative">
            <button 
              onClick={() => setShowLangs(!showLangs)}
              className="flex items-center gap-1.5 md:gap-2 font-black text-[10px] md:text-xs uppercase px-2.5 py-1.5 md:px-4 md:py-2 bg-white/5 rounded-xl md:rounded-full border border-white/10 hover:bg-white/15 transition-all text-white shadow-sm"
            >
              <img src={langObj.img} alt={langObj.name} className="w-4 h-2.5 md:w-5 md:h-3.5 object-cover rounded-sm shadow-sm" />
              {langObj.name}
              <ChevronDown size={12} className={`transition-transform ${showLangs ? 'rotate-180' : ''} hidden md:block`} />
            </button>
            
            <AnimatePresence>
              {showLangs && (
                <>
                  <div className="fixed inset-0 z-[-1]" onClick={() => setShowLangs(false)} />
                  <motion.ul 
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: 12 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="absolute right-0 mt-3.5 w-48 bg-gradient-to-b from-[#0a0a0d] to-[#040405] text-white rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_25px_rgba(0,123,255,0.15)] z-50 border border-white/15 p-1.5 space-y-1 backdrop-blur-3xl"
                  >
                    <div className="text-[9px] font-black text-white/30 uppercase tracking-[0.2em] px-3.5 pt-2 pb-1 font-mono">
                      Languages
                    </div>
                    {LANGUAGES.map((l) => (
                      <li 
                        key={l.id}
                        onClick={() => { onLangChange(l.name); setShowLangs(false); }}
                        className={`px-3.5 py-2.5 rounded-xl cursor-pointer text-xs font-black transition-all duration-200 flex items-center justify-between group ${
                          currentLang === l.name 
                            ? 'bg-brand-blue/20 text-brand-blue border border-brand-blue/30 shadow-[inset_0_1px_10px_rgba(0,123,255,0.1)]' 
                            : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img src={l.img} alt={l.name} className="w-5 h-3.5 object-cover rounded shadow-sm group-hover:scale-105 transition-transform" />
                          <span className="uppercase tracking-wider">{l.name}</span>
                        </div>
                        {currentLang === l.name && (
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
                        )}
                      </li>
                    ))}
                  </motion.ul>
                </>
              )}
            </AnimatePresence>
          </div>

          <button onClick={onShowGames} className="p-1.5 md:p-2.5 bg-white/5 hover:bg-brand-blue rounded-lg md:rounded-full border border-white/5 transition-all duration-300 group">
            <LayoutGrid size={18} className="text-white group-hover:scale-110 transition-transform md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

const FloatingObj = ({ src, className, delay = 0, size = 200 }: { src: string, className: string, delay?: number, size?: number }) => (
  <motion.div
    animate={{ 
      y: [0, -15, 0],
      rotate: [-2, 2, -2]
    }}
    transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, ease: "easeInOut", delay }}
    className={`absolute pointer-events-none md:opacity-100 opacity-40 ${className}`}
    style={{ width: size, height: size }}
  >
    <img src={src} alt="" className="w-full h-full object-contain drop-shadow-2xl" />
  </motion.div>
);

const UsersOnline = ({ t }: { t: any }) => {
  const [count, setCount] = useState(() => Math.floor(Math.random() * (1500 - 500 + 1)) + 500);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(Math.floor(Math.random() * (1500 - 500 + 1)) + 500);
    }, 2300);
    return () => clearInterval(interval);
  }, []);

  const countStr = count.toString().padStart(4, '0');

  return (
    <motion.div 
      initial={{ opacity: 0, y: -25 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center mb-10 md:mb-14 relative z-20"
      dir="ltr"
    >
      {/* Neon glowing aura behind the widget */}
      <div className="absolute inset-0 bg-brand-blue/10 blur-3xl rounded-full scale-75 pointer-events-none -z-10" />

      {/* Cyberpunk Header Badge */}
      <div className="flex items-center gap-2 mb-3.5 bg-black/60 border border-brand-blue/30 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(0,123,255,0.15)] backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
        </span>
        <span className="text-brand-blue font-black text-[9px] md:text-xs uppercase tracking-[0.25em] font-mono">
          {t.onlineStatus || "Users Online"}
        </span>
      </div>

      {/* Futuristic Counter Board */}
      <div className="relative bg-gradient-to-r from-black/60 via-brand-blue/5 to-black/60 backdrop-blur-xl px-8 py-5.5 rounded-[30px] border-2 border-white/10 shadow-[0_20px_50px_rgba(0,123,255,0.2)] flex items-center gap-3 md:gap-4 overflow-hidden">
        
        {/* Subtle decorative grid lines overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(0,123,255,0.03)_1px,transparent_1px)] bg-[size:10px_10px]" />
        
        {/* Shiny corner borders */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-brand-blue/60 rounded-tl-[10px]" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-brand-blue/60 rounded-tr-[10px]" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-brand-blue/60 rounded-bl-[10px]" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-brand-blue/60 rounded-br-[10px]" />

        <div className="flex items-center gap-2.5 md:gap-3.5 relative z-10">
          {countStr.split("").map((char, i) => (
            <div 
              key={i} 
              className="relative w-9 md:w-14 h-12 md:h-20 flex items-center justify-center bg-gradient-to-b from-white/10 to-black/80 rounded-xl md:rounded-2xl border border-white/15 overflow-hidden shadow-[inset_0_2px_10px_rgba(255,255,255,0.1),0_8px_16px_rgba(0,0,0,0.5)]"
            >
              {/* Card middle divider line (gives a real flip terminal look) */}
              <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-black/50 z-20 pointer-events-none" />
              
              {/* Diagonal sheen effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white-[0.03] to-transparent pointer-events-none" />

              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${i}-${char}`}
                  initial={{ y: 50, opacity: 0, rotateX: -90 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  exit={{ y: -50, opacity: 0, rotateX: 90 }}
                  transition={{ 
                    duration: 0.65, 
                    ease: [0.34, 1.56, 0.64, 1],
                    delay: i * 0.04 
                  }}
                  className="text-2xl md:text-5xl font-display font-black text-white tabular-nums drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-10"
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Hero = ({ t, promoHref }: { t: any, promoHref: string }) => {
  return (
    <section className="pt-20 md:pt-28 pb-4 md:pb-8 px-2 md:px-4 overflow-hidden relative">
      {/* Dynamic ambient backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-blue/5 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-sky-400/5 blur-[120px] rounded-full pointer-events-none z-0" />
      
      <div className="container mx-auto">
        <div className="relative bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent rounded-[35px] md:rounded-[50px] min-h-[480px] md:min-h-[780px] flex flex-col items-center justify-center p-6 md:p-12 text-center overflow-hidden border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)] z-10">
          
          {/* Subtle grid pattern for high tech feeling */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none z-0" />
          <img src="https://brazzil10.lineorgs.com/img/graybg.png" className="absolute inset-0 w-full h-full object-cover opacity-5 z-0 select-none pointer-events-none invert grayscale" alt="" />
          
          <FloatingObj src="https://brazzil10.lineorgs.com/img/Dice1.png" className="top-[2%] left-[4%] md:top-[8%] md:left-[15%] hue-rotate-[120deg] saturate-[1.5]" size={90} delay={0} />
          <FloatingObj src="https://brazzil10.lineorgs.com/img/d2.png" className="top-[5%] right-[4%] md:top-[12%] md:right-[12%] hue-rotate-[120deg] saturate-[1.5]" size={160} delay={1} />
          <FloatingObj src="https://brazzil10.lineorgs.com/img/d3.png" className="bottom-[4%] left-[2%] md:bottom-[12%] md:left-[8%] hue-rotate-[120deg] saturate-[1.5]" size={190} delay={2} />
          <FloatingObj src="https://brazzil10.lineorgs.com/img/d4.png" className="bottom-[8%] right-[4%] md:bottom-[16%] md:right-[18%] hue-rotate-[120deg] saturate-[1.5]" size={110} delay={3} />

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 w-full max-w-4xl flex flex-col items-center">
            
            <UsersOnline t={t} />

            <div className="mb-3 md:mb-5 bg-brand-blue/10 border border-brand-blue/30 px-4 py-1.5 rounded-full flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,123,255,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
              <span className="text-brand-blue font-black text-[9px] md:text-sm uppercase tracking-[0.3em] font-sans">{t.getBonusLabel || "GET 1XBET BONUS"}</span>
            </div>

            <h1 
              className="text-4xl md:text-8xl font-display font-black uppercase leading-[1.15] tracking-tight mb-8 md:mb-14 drop-shadow-[0_0_40px_rgba(0,123,255,0.4)] px-3 text-white"
              dangerouslySetInnerHTML={{ __html: t.heroTitle }}
            />

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="group relative w-full max-w-2xl aspect-video mb-10 rounded-[24px] md:rounded-[35px] overflow-hidden border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.6)] bg-black/50 hover:border-white/20 transition-all duration-300"
            >
              <video 
                className="absolute inset-0 w-full h-full object-cover rounded-[24px] md:rounded-[35px]"
                controls
                playsInline
                src="https://www.image2url.com/r2/default/videos/1779210144315-363388cd-f342-42f2-ac6a-ba06e4bbbd49.mp4"
              ></video>
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-2 pointer-events-none shadow-lg">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
                <span className="text-[9px] md:text-xs font-black uppercase text-white tracking-widest">{t.tutorialVideo || "Tutorial Video"}</span>
              </div>
            </motion.div>

            <a 
              href={promoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden inline-flex items-center justify-center bg-gradient-to-r from-brand-blue to-blue-500 hover:from-white hover:to-white hover:text-brand-blue text-white text-lg md:text-4xl font-display font-black tracking-tight px-10 md:px-16 py-5.5 md:py-7 rounded-2xl md:rounded-[35px] shadow-[0_15px_45px_rgba(0,123,255,0.4)] hover:shadow-[0_20px_60px_rgba(0,123,255,0.6)] transition-all duration-300 hover:scale-[1.04] active:scale-[0.98]"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/25 -skew-x-[20deg] -translate-x-[120%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
              <span className="relative z-10 transition-colors duration-300">{t.btnBonus}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeatureSlider = ({ t }: { t: any }) => {
  const [active, setActive] = useState(0);
  const slides = t.slides || [];

  const next = () => {
    if (slides.length === 0) return;
    setActive((prev) => (prev + 1) % slides.length);
  };
  
  const prev = () => {
    if (slides.length === 0) return;
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const decos = useMemo(() => [
    ['https://brazzil10.lineorgs.com/img/s1.png', 'https://brazzil10.lineorgs.com/img/s2.png', 'https://brazzil10.lineorgs.com/img/s3.png', 'https://brazzil10.lineorgs.com/img/s4.png'],
    ['https://brazzil10.lineorgs.com/img/s2.png', 'https://brazzil10.lineorgs.com/img/s1.png', 'https://brazzil10.lineorgs.com/img/s4.png', 'https://brazzil10.lineorgs.com/img/s3.png']
  ], []);

  const backgrounds = [
    'https://i.pinimg.com/736x/bf/b5/fc/bfb5fcd355324979b88864b02d0ac289.jpg',
    'https://i.pinimg.com/736x/f2/85/5c/f2855c233968cebd5a632583ba5fd95a.jpg'
  ];

  if (slides.length === 0) return null;

  return (
    <section className="py-12 md:py-24 px-2 md:px-4 relative">
      <div className="container mx-auto">
        
        {/* Dynamic decorative Section Header */}
        <div className="flex flex-col items-center mb-10 text-center">
          <span className="text-brand-blue font-black text-[10px] md:text-sm tracking-[0.25em] uppercase mb-2">FEATURES & GAMES</span>
          <h3 className="text-2xl md:text-5xl font-display font-black text-white uppercase tracking-tight">{t.chooseGame || "CHOOSE YOUR GAME"}</h3>
          <div className="h-1.5 w-16 bg-brand-blue rounded-full mt-4" />
        </div>

        <div className="relative flex items-center justify-center gap-3 md:gap-8 max-w-5xl mx-auto">
          {slides.length > 1 && (
            <button 
              onClick={prev} 
              className="z-20 p-3 md:p-5 rounded-2xl md:rounded-[25px] bg-white/5 hover:bg-brand-blue border border-white/5 hover:border-brand-blue/30 text-white transition-all duration-300 shadow-xl group"
            >
              <ChevronLeft size={20} className="md:w-7 md:h-7 rotate-180 transform transition-transform group-hover:scale-110" />
            </button>
          )}

          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 15, scale: 0.98 }} 
                animate={{ opacity: 1, y: 0, scale: 1 }} 
                exit={{ opacity: 0, y: -15, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-gradient-to-b from-white/10 to-[#070e1e]/60 border border-white/10 rounded-[28px] md:rounded-[40px] p-5 md:p-12 shadow-[0_30px_70px_rgba(0,123,255,0.15)] relative overflow-visible flex flex-col items-center mx-auto w-full max-w-[280px] xs:max-w-[340px] md:max-w-[650px] aspect-[1.15/1] sm:aspect-[1.4/1] md:aspect-[1.6/1] justify-center"
              >
                {/* Dynamic High-Quality Background Preview */}
                <div className="absolute inset-0 overflow-hidden rounded-[28px] md:rounded-[40px] pointer-events-none p-3.5 md:p-5">
                  <img 
                    src={backgrounds[active] || backgrounds[0]} 
                    alt="" 
                    className="w-full h-full object-cover opacity-75 rounded-[20px] md:rounded-[30px]" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent rounded-[20px] md:rounded-[30px]" />
                </div>

                {/* Cyberpunk Floating Objects */}
                <div className="absolute -top-6 -left-6 md:-top-12 md:-left-12 w-14 md:w-36 animate-float pointer-events-none hue-rotate-[120deg] saturate-[1.5] z-20"><img src={decos[active % decos.length][0]} alt="" /></div>
                <div className="absolute -top-12 -right-6 md:-top-24 md:-right-12 w-18 md:w-48 animate-float pointer-events-none hue-rotate-[120deg] saturate-[1.5] z-20" style={{ animationDelay: '1s' }}><img src={decos[active % decos.length][1]} alt="" /></div>
                <div className="absolute -bottom-6 -left-6 md:-bottom-12 md:-left-12 w-18 md:w-48 animate-float pointer-events-none hue-rotate-[120deg] saturate-[1.5] z-20" style={{ animationDelay: '2s' }}><img src={decos[active % decos.length][2]} alt="" /></div>
                <div className="absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 w-14 md:w-36 animate-float pointer-events-none hue-rotate-[120deg] saturate-[1.5] z-20" style={{ animationDelay: '0.5s' }}><img src={decos[active % decos.length][3]} alt="" /></div>

                <h2 className="text-xl xs:text-3xl md:text-7xl font-display font-black mb-1.5 md:mb-6 relative z-10 uppercase tracking-tight text-center text-white drop-shadow-[0_0_30px_rgba(0,123,255,0.5)]">{slides[active].title}</h2>
                <div className="text-xs md:text-xl text-white/90 leading-relaxed font-semibold relative z-10 max-w-xl text-center px-4 bg-black/60 backdrop-blur-md py-3 rounded-2xl border border-white/5 shadow-md">
                  <div dangerouslySetInnerHTML={{ __html: slides[active].content }} className="[&_img]:inline-block [&_img]:h-6 [&_img]:md:h-10 [&_img]:mx-1.5 [&_img]:hue-rotate-[120deg] [&_img]:saturate-[1.5]" />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {slides.length > 1 && (
            <button 
              onClick={next} 
              className="z-20 p-3 md:p-5 rounded-2xl md:rounded-[25px] bg-white/5 hover:bg-brand-blue border border-white/5 hover:border-brand-blue/30 text-white transition-all duration-300 shadow-xl group"
            >
              <ChevronRight size={20} className="md:w-7 md:h-7 rotate-180 transform transition-transform group-hover:scale-110" />
            </button>
          )}
        </div>

        {slides.length > 1 && (
          <div className="flex justify-center gap-2.5 mt-8 md:mt-12">
            {slides.map((_: any, i: number) => (
              <button 
                key={i} 
                onClick={() => setActive(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${active === i ? 'bg-brand-blue w-10 shadow-[0_0_15px_rgba(0,123,255,0.7)]' : 'bg-white/20 hover:bg-white/40 w-2.5'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const PromoCard = ({ promoCode, promoHref, t, refreshKey }: { promoCode: string, promoHref: string, t: any, refreshKey: number }) => {
  const [copied, setCopied] = useState(false);
  
  const copy = () => {
    navigator.clipboard.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="bonus" className="pb-24 md:pb-32 px-2 md:px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="relative bg-gradient-to-br from-[#071129] via-[#0048af] to-[#0d2a60] rounded-[35px] md:rounded-[50px] p-8 md:p-20 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-14 text-center lg:text-right border border-white/10 shadow-[0_30px_80px_rgba(0,123,255,0.25)]">
          
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 pointer-events-none" />
          <img src="https://brazzil10.lineorgs.com/img/bbg.png" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-25 pointer-events-none invert grayscale" alt="" />
          
          <div className="absolute top-0 right-0 w-[240px] md:w-[450px] h-full pointer-events-none opacity-55 z-0">
            <img src="https://brazzil10.lineorgs.com/img/s9.png" className="absolute top-[-30px] left-[20%] md:top-[-60px] md:left-[45%] w-full animate-float scale-150 hue-rotate-[120deg] saturate-[1.5]" alt="" />
            <img src="https://brazzil10.lineorgs.com/img/s2.png" className="absolute bottom-[-60px] right-[-30px] md:bottom-[-120px] md:right-[-60px] w-full animate-float scale-150 hue-rotate-[120deg] saturate-[1.5]" style={{ animationDelay: '1.5s' }} alt="" />
          </div>

          <div 
            onClick={copy}
            className="group relative flex items-center justify-between w-full lg:w-fit max-w-[275px] xs:max-w-md md:min-w-[420px] px-4 xs:px-8 py-5 md:py-8 border-[3px] md:border-4 border-dashed border-white/70 hover:border-white rounded-2xl md:rounded-[35px] bg-black/30 backdrop-blur-sm cursor-pointer hover:bg-black/40 transition-all duration-300 z-10 mx-auto lg:mx-0 shadow-lg"
          >
            <div className="flex flex-col text-left">
              <span className="text-[10px] md:text-xs font-black text-white/50 tracking-wider uppercase mb-1">{t.vipPromoLabel || "VIP PROMOCODE"}</span>
              <span className="text-2xl xs:text-4xl md:text-7xl font-display font-black text-white tracking-widest uppercase mb-0.5 leading-none drop-shadow-md">{promoCode}</span>
            </div>
            
            <div className="ml-6 md:ml-10 text-white transition-all transform group-hover:scale-115 group-hover:rotate-3">
              <img src="https://brazzil10.lineorgs.com/img/copy.svg" alt="copy" className="w-8 h-8 md:w-11 md:h-11" />
            </div>

            <AnimatePresence>
              {copied && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 bg-white rounded-xl md:rounded-[31px] flex items-center justify-center gap-2.5 md:gap-3.5 text-brand-blue font-black text-2xl md:text-3xl shadow-xl"
                >
                  <img src="https://brazzil10.lineorgs.com/img/ok.svg" className="w-7 h-7 md:w-9 md:h-9" alt="" /> 
                  <span className="uppercase">{t.copied}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a 
            href={promoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group overflow-hidden inline-flex items-center justify-center w-full lg:w-fit px-10 md:px-20 py-6 md:py-8 bg-white hover:bg-transparent hover:text-white border-2 border-white text-brand-blue font-black text-xl md:text-3xl rounded-2xl md:rounded-[35px] shadow-2xl transition-all duration-300 z-10"
          >
            <div className="absolute inset-0 bg-brand-blue translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
            <span className="relative z-10">{t.btnBonus}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const BottomNav = ({ 
  currentLang, 
  selectedGameOverride, 
  onGameChange 
}: { 
  currentLang: string; 
  selectedGameOverride?: string | null; 
  onGameChange?: (game: string) => void; 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  useEffect(() => {
    setSelectedGame(localStorage.getItem('selected_game'));
  }, [location.key, location.pathname]);

  const activeItem = useMemo(() => {
    if (location.pathname === '/') return 'home';
    if (selectedGameOverride) return selectedGameOverride;
    if (location.pathname === '/conditions' || location.pathname === '/engine') {
      return selectedGame || 'crash';
    }
    return '';
  }, [location.pathname, selectedGame, selectedGameOverride]);

  const isArabic = currentLang === 'ar';

  const items = [
    {
      id: 'home',
      label: isArabic ? 'الرئيسية' : 'Home',
      icon: Home,
      onClick: () => {
        navigate('/');
      }
    },
    {
      id: 'crash',
      label: isArabic ? 'الطيارة' : 'Crash',
      icon: Plane,
      onClick: () => {
        localStorage.setItem('selected_game', 'crash');
        setSelectedGame('crash');
        if (onGameChange) {
          onGameChange('crash');
        } else {
          navigate('/conditions');
        }
      }
    },
    {
      id: 'apple',
      label: isArabic ? 'التفاحة' : 'Apple',
      icon: Apple,
      onClick: () => {
        localStorage.setItem('selected_game', 'apple');
        setSelectedGame('apple');
        if (onGameChange) {
          onGameChange('apple');
        } else {
          navigate('/conditions');
        }
      }
    }
  ];

  return (
    <div className="fixed bottom-[5px] left-1/2 -translate-x-1/2 w-[85%] max-w-[290px] md:max-w-[330px] z-40 transition-all duration-300">
      {/* Neo border glow background */}
      <div className="absolute -inset-[1.5px] bg-gradient-to-r from-brand-blue via-cyan-400 to-brand-blue rounded-full blur-[4px] opacity-75 animate-pulse" />
      
      {/* Main Bar Wrapper */}
      <div className="relative w-full bg-[#050917]/95 backdrop-blur-3xl border border-white/10 rounded-full px-2 py-[3px] text-white flex items-center justify-around overflow-hidden shadow-[inset_0_1px_10px_rgba(3,105,217,0.3)]">
        {/* Laser Reflection Line */}
        <div className="absolute top-0 left-6 right-6 h-[1.2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-90" />
        
        {/* Animated laser pulse light */}
        <div className="absolute top-0 left-0 w-16 h-[1.2px] bg-gradient-to-r from-transparent via-white to-transparent animate-[shimmer_3s_infinite_linear]" style={{ animationDuration: '4s' }} />

        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          
          let activeGlowColor = "rgba(0,123,255,0.7)";
          let activeTextColor = "text-brand-blue";
          if (item.id === 'apple') {
            activeGlowColor = "rgba(239,68,68,0.7)";
            activeTextColor = "text-red-500";
          }

          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className="relative flex flex-col items-center justify-center py-0.5 px-3 rounded-full transition-all duration-300 group touch-manipulation cursor-pointer"
            >
              {/* Active Highlight Glow Pill */}
              {isActive && (
                <motion.div
                  layoutId="activePillGlow"
                  className={`absolute inset-0 ${
                    item.id === 'apple' 
                      ? 'bg-red-500/10 border border-red-500/30 shadow-[0_0_12px_rgba(239,68,68,0.2)]'
                      : 'bg-brand-blue/15 border border-brand-blue/30 shadow-[0_0_12px_rgba(0,123,255,0.2)]'
                  } rounded-full`}
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              
              <Icon 
                className={`w-[16px] h-[16px] md:w-[19px] md:h-[19px] mb-0.5 transition-all duration-300 relative z-10 ${
                  isActive 
                    ? `${activeTextColor} scale-110` 
                    : 'text-white/40 group-hover:text-white/80 group-hover:scale-110'
                } ${item.id === 'crash' && isActive ? 'rotate-45' : ''}`}
                style={isActive ? { filter: `drop-shadow(0 0 8px ${activeGlowColor})` } : {}}
              />
              
              <span 
                className={`text-[9px] md:text-[10px] font-black uppercase tracking-wider relative z-10 transition-all duration-300 ${
                  isActive 
                    ? 'text-white font-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]' 
                    : 'text-white/35 group-hover:text-white/60'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const GameSidebar = ({ isOpen, onClose, t }: { isOpen: boolean, onClose: () => void, t: any }) => {
  const navigate = useNavigate();
  const games = [
    { 
      id: 'crash', 
      title: 'CRASH', 
      img: 'https://i.pinimg.com/736x/bf/b5/fc/bfb5fcd355324979b88864b02d0ac289.jpg',
      icon: 'https://brazzil10.lineorgs.com/img/s1.png'
    },
    { 
      id: 'apple', 
      title: 'APPLE OF FORTUNE', 
      img: 'https://i.pinimg.com/736x/f2/85/5c/f2855c233968cebd5a632583ba5fd95a.jpg',
      icon: 'https://brazzil10.lineorgs.com/img/s2.png'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 z-[3000]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.25 }}
            className="fixed top-0 right-0 bottom-0 w-[310px] md:w-[420px] bg-gradient-to-b from-[#060b18] via-[#05060d] to-black border-l border-white/10 z-[3001] flex flex-col shadow-[0_0_80px_rgba(0,123,255,0.25)] p-6 md:p-8 transform-gpu will-change-transform"
          >
            {/* Ambient Background Light in Drawer */}
            <div className="absolute top-[20%] right-[-10%] w-[200px] h-[200px] bg-brand-blue/10 blur-[100px] rounded-full pointer-events-none -z-10" />
            <div className="absolute bottom-[10%] left-[-10%] w-[150px] h-[150px] bg-sky-500/5 blur-[80px] rounded-full pointer-events-none -z-10" />

            {/* Top Bar inside Drawer */}
            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-5">
              <Logo className="scale-75 origin-left" />
              <button 
                onClick={onClose}
                className="p-2.5 bg-white/5 hover:bg-red-500/15 hover:text-red-400 text-white/50 rounded-xl border border-white/5 transition-all duration-300 group"
              >
                <X className="w-5 h-5 group-hover:scale-110" />
              </button>
            </div>

            {/* Sidebar Title */}
            <div className="space-y-2 mb-8">
              <span className="text-brand-blue font-black text-[9px] md:text-xs tracking-[0.2em] font-mono block">ARCADE EXPERIENCES</span>
              <h3 className="text-xl md:text-3xl font-display font-black text-white uppercase tracking-tight">
                {t.chooseGame || "CHOOSE YOUR GAME"}
              </h3>
              <div className="h-1 w-16 bg-gradient-to-r from-brand-blue to-cyan-400 rounded-full" />
            </div>

            {/* Interactive Game Cards */}
            <div className="flex flex-col gap-5 overflow-y-auto pr-1 flex-1 custom-scrollbar">
              {games.map((game) => (
                <button 
                  key={game.id}
                  onClick={() => {
                    localStorage.setItem('selected_game', game.id);
                    onClose();
                    navigate('/conditions');
                  }}
                  className="group relative w-full h-[130px] md:h-[160px] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 hover:border-brand-blue/40 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-xl hover:shadow-[0_15px_35px_rgba(0,123,255,0.15)] active:scale-95"
                >
                  <img 
                    src={game.img} 
                    alt={game.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 group-hover:opacity-75 transition-all duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent transition-all duration-300 group-hover:via-black/25" />
                  
                  {/* Sheen effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000" />

                  <div className="relative z-10 flex items-center gap-4 px-6 w-full h-full">
                    <img src={game.icon} alt="" className="w-12 md:w-16 h-auto drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] group-hover:animate-pulse transition-transform duration-300 group-hover:scale-105" />
                    <div className="text-left">
                      <span className="text-base md:text-xl font-display font-black text-white drop-shadow-md uppercase leading-tight block group-hover:text-brand-blue transition-colors">
                        {game.title}
                      </span>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black text-white/40 uppercase tracking-wider">Live Signal 1.3v</span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-blue/40 rounded-2xl md:rounded-3xl transition-all duration-300" />
                </button>
              ))}
            </div>

            {/* Authenticated Info Block */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="flex items-center gap-4.5 p-4 bg-gradient-to-r from-white/5 to-transparent rounded-2xl border border-white/10 shadow-inner">
                <div className="p-2.5 bg-brand-blue/10 rounded-xl border border-brand-blue/20">
                  <ShieldCheck className="w-6 h-6 text-brand-blue drop-shadow-[0_0_10px_rgba(0,123,255,0.4)]" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest font-mono">System Status</p>
                  <p className="text-sm font-black text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Authenticated
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = ({ currentLang, paymentImgs }: { currentLang: string, paymentImgs: string[] }) => {
  return (
    <footer className="py-16 px-4 mt-12 rounded-t-[50px] border-t border-white/5 bg-transparent relative z-10 transition-colors">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="grayscale transition-all hover:grayscale-0 cursor-pointer">
            <Logo className="md:scale-125 origin-left" />
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-60">
            {paymentImgs.map((src, i) => (
              <img key={i} src={src} alt="payment" className="h-8 md:h-10 object-contain hover:scale-110 transition-transform invert brightness-200" />
            ))}
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/5 text-center text-sm md:text-base font-bold text-white/40 tracking-wide uppercase">
          © {new Date().getFullYear()} 1xBet. {TRANSLATIONS[currentLang]?.footerRights || TRANSLATIONS.en.footerRights}
        </div>
      </div>
    </footer>
  );
};

const useAnimatedCounter = (targetValue: number, duration: number = 800) => {
  const [count, setCount] = useState(targetValue);
  useEffect(() => {
    let start = count;
    const end = targetValue;
    if (start === end) return;
    const startTime = performance.now();
    let animationFrameId: number;

    const updateCount = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      if (elapsedTime >= duration) {
        setCount(end);
      } else {
        const progress = elapsedTime / duration;
        // Ease out quad animation
        const easeProgress = progress * (2 - progress);
        const current = Math.round(start + (end - start) * easeProgress);
        setCount(current);
        animationFrameId = requestAnimationFrame(updateCount);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrameId);
  }, [targetValue]);

  return count;
};

const AnimatedStatCard = ({ 
  label, 
  value, 
  isCurrency = false, 
  theme, 
  glow 
}: { 
  label: string, 
  value: number, 
  isCurrency?: boolean, 
  theme: 'red' | 'green' | 'blue', 
  glow: string 
}) => {
  const [bubbles, setBubbles] = useState<any[]>([]);
  const prevValueRef = React.useRef(value);
  const displayValue = useAnimatedCounter(value, 600);

  useEffect(() => {
    const prev = prevValueRef.current;
    if (prev !== value) {
      const diff = value - prev;
      setBubbles((curr) => [...curr, { id: Math.random(), value: diff }]);
      prevValueRef.current = value;
    }
  }, [value]);

  const activeTheme = theme === 'red' 
    ? {
        bg: "from-red-500/10 to-transparent border-red-500/20 shadow-[0_4px_20px_rgba(239,68,68,0.08)]",
        line: "bg-red-400",
        textStyle: "text-red-400"
      }
    : theme === 'green'
      ? {
          bg: "from-emerald-500/10 to-transparent border-emerald-500/20 shadow-[0_4px_20px_rgba(16,185,129,0.08)]",
          line: "bg-emerald-400",
          textStyle: "text-emerald-400"
        }
      : {
          bg: "from-brand-blue/10 to-transparent border-brand-blue/20 shadow-[0_4px_20px_rgba(0,123,255,0.08)]",
          line: "bg-brand-blue",
          textStyle: "text-brand-blue"
        };

  return (
    <div className={`text-center p-1.5 md:p-3 rounded-2xl bg-gradient-to-b ${activeTheme.bg} border relative overflow-hidden group`}>
      <div className={`absolute top-0 left-0 right-0 h-[1.5px] ${activeTheme.line}`} />
      <p className="text-[7.5px] md:text-[10px] font-black text-white/50 uppercase tracking-wider mb-0.5 md:mb-1">
        {label}
      </p>
      <p className="text-xs sm:text-sm md:text-xl font-mono font-black text-white tabular-nums tracking-wide">
        {isCurrency ? `$${displayValue.toLocaleString()}` : displayValue.toLocaleString()}
      </p>

      {/* Floating Bubbles list */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" dir="ltr">
        <AnimatePresence>
          {bubbles.map((b) => {
            const formatted = b.value > 0 
              ? `+${isCurrency ? "$" : ""}${b.value.toLocaleString()}` 
              : `-${isCurrency ? "$" : ""}${Math.abs(b.value).toLocaleString()}`;
            return (
              <motion.span
                key={b.id}
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: -25, scale: 1.1 }}
                exit={{ opacity: 0, scale: 0.8, y: -45 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                onAnimationComplete={() => {
                  setBubbles((curr) => curr.filter((item) => item.id !== b.id));
                }}
                className={`absolute font-black font-mono text-[10px] md:text-[11px] tracking-wide filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] ${
                  b.value > 0 ? "text-emerald-400" : "text-red-400"
                }`}
                style={{
                  left: "50%",
                  transform: "translateX(-45%)",
                  bottom: "8px"
                }}
              >
                {formatted}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

const AppleEngineView = ({ t, isValidID, time, userInfoBar }: { t: any, isValidID: boolean | null, time: any, userInfoBar?: React.ReactNode }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    losses: 15420,
    profit: 452000,
    users: 2450
  });
  const [isActionActive, setIsActionActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [safeCells, setSafeCells] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [predictions, setPredictions] = useState<any>(null);

  const oddSequence = ["1.23", "1.54", "1.93", "2.41", "4.02", "6.71", "11.18", "27.97", "69.93", "349.68"];
  const currentOdd = currentStep === 0 ? "0.00" : (oddSequence[currentStep - 1] || oddSequence[oddSequence.length - 1]);

  useEffect(() => {
    // Fetch predictions from Firebase
    const fetchPredictions = async () => {
      try {
        const response = await fetch('https://crazy-12-default-rtdb.firebaseio.com/m11/.json');
        const data = await response.json();
        if (data) {
          setPredictions(data);
        }
      } catch (error) {
        console.error("Failed to fetch predictions:", error);
      }
    };
    fetchPredictions();
    const intervalId = setInterval(fetchPredictions, 5000); // Poll every 5s

    const statsInterval = setInterval(() => {
      setStats((prev) => {
        const dLoss = Math.floor(Math.random() * 250) - 50; // mostly up
        const dProfit = Math.floor(Math.random() * 900) - 100; // mostly up
        const dUsers = Math.floor(Math.random() * 41) - 20; // fluctuate up & down
        return {
          losses: Math.max(1000, prev.losses + dLoss),
          profit: Math.max(10000, prev.profit + dProfit),
          users: Math.max(500, prev.users + dUsers),
        };
      });
    }, 1500);
    return () => {
      clearInterval(intervalId);
      clearInterval(statsInterval);
    };
  }, []);

  const calculateSafeCells = (step: number) => {
    if (!predictions) return [Math.floor(Math.random() * 5) + 1];
    
    const safe: number[] = [];
    const startIndex = (step - 1) * 5 + 1;
    
    for (let i = 0; i < 5; i++) {
      const cellId = `m${startIndex + i}`;
      const cellData = predictions[cellId];
      if (cellData && cellData[cellId] === "0") {
        safe.push(i + 1);
      }
    }
    
    // Fallback if no safe cells found in data (shouldn't happen with valid data)
    return safe.length > 0 ? safe : [Math.floor(Math.random() * 5) + 1];
  };

  const handleLevelOneClick = () => {
    if (isValidID !== true) return;
    setIsActionActive(true);
    setIsLoading(true);
    setSafeCells([]);
    setCurrentStep(1); // Set to active step 1 (1.23x)
    
    setTimeout(() => {
      setIsLoading(false);
      setSafeCells(calculateSafeCells(1));
    }, 1500);
  };

  const handleStartClick = () => {
    if (isValidID !== true) return;
    if (currentStep < oddSequence.length) {
      setIsLoading(true);
      setSafeCells([]);
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      
      setTimeout(() => {
        setIsLoading(false);
        setSafeCells(calculateSafeCells(nextStep));
      }, 1500);
    }
  };

  const handleResetClick = async () => {
    if (isValidID !== true) return;
    setIsActionActive(false);
    setCurrentStep(0);
    setSafeCells([]);
    setIsLoading(false);

    const generateRow = (start: number, count: number) => {
      const row: any = {};
      const indices = [0, 1, 2, 3, 4];
      const selectedIndices: number[] = [];
      
      for (let i = 0; i < count; i++) {
        if (indices.length === 0) break;
        const randomIndex = Math.floor(Math.random() * indices.length);
        selectedIndices.push(indices.splice(randomIndex, 1)[0]);
      }

      for (let i = 0; i < 5; i++) {
        const idNum = start + i;
        const id = `m${idNum}`;
        row[id] = { [id]: selectedIndices.includes(i) ? "1" : "0" };
      }
      return row;
    };

    const newPredictions: any = {};
    const patterns = [
      { start: 1, count: 1, repeats: 4 },  // m1-m20 (80% safe)
      { start: 21, count: 2, repeats: 3 }, // m21-m35 (60% safe)
      { start: 36, count: 3, repeats: 2 }, // m36-m45 (40% safe)
      { start: 46, count: 4, repeats: 1 }  // m46-m50 (20% safe)
    ];

    patterns.forEach(p => {
      for (let r = 0; r < p.repeats; r++) {
        const rowStart = p.start + (r * 5);
        Object.assign(newPredictions, generateRow(rowStart, p.count));
      }
    });

    try {
      await fetch('https://crazy-12-default-rtdb.firebaseio.com/m11/.json', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPredictions)
      });
      setPredictions(newPredictions);
    } catch (error) {
      console.error("Failed to reset predictions in Firebase:", error);
    }
  };

  return (
    <div className="flex-1 flex flex-col relative min-h-0 overflow-hidden bg-transparent">
      {/* Background Video */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 scale-[1.01]"
      >
        <source src="https://www.image2url.com/r2/default/videos/1779103306179-e0fde81e-172a-4ea3-8ffc-ef55fed4443b.mp4" type="video/mp4" />
      </video>

      {/* Cyber Grid pattern layer to boost gaming graphics */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020510] via-transparent to-[#020510]/50 z-[2] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col min-h-0 overflow-hidden">
        
        {/* Apple Top Bar - Elegant Glass Cards with Glowing Accents */}
        <div className="bg-black/40 border-b border-white/5 px-2 py-2 md:py-4 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-1.5 md:gap-6">
            <AnimatedStatCard 
              label={t.totalLoss || 'مجموع خسائر اليوم'} 
              value={stats.losses} 
              isCurrency={true} 
              theme="red" 
              glow="shadow-[0_4px_20px_rgba(239,68,68,0.08)]" 
            />
            <AnimatedStatCard 
              label={t.totalProfit || 'مجموع ربح اليوم'} 
              value={stats.profit} 
              isCurrency={true} 
              theme="green" 
              glow="shadow-[0_4px_20px_rgba(16,185,129,0.08)]" 
            />
            <AnimatedStatCard 
              label={t.onlineUsers || 'المستخدمين الان'} 
              value={stats.users} 
              theme="blue" 
              glow="shadow-[0_4px_20px_rgba(0,123,255,0.08)]" 
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pt-[10px] pb-24 md:pb-32 px-3 flex flex-col items-center gap-[12px] md:gap-[20px]">
          
          {userInfoBar}

          {/* Transparent Circular Timer Dials with Blue Glowing Illusions - Match style of Crash perfectly */}
          <div className="flex items-center justify-center gap-3.5 md:gap-6 relative z-30">
            {[
              { label: t.hours || 'ساعة', value: time.h, glow: 'shadow-[0_0_20px_rgba(239,68,68,0.22),inset_0_0_12px_rgba(239,68,68,0.12)] border-red-500/35' },
              { label: t.minutes || 'دقيقة', value: time.m, glow: 'shadow-[0_0_20px_rgba(0,123,255,0.22),inset_0_0_12px_rgba(0,123,255,0.12)] border-brand-blue/45' },
              { label: t.seconds || 'ثانية', value: time.s, glow: 'shadow-[0_0_20px_rgba(16,185,129,0.22),inset_0_0_12px_rgba(16,185,129,0.12)] border-emerald-400/35' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1 min-w-[55px] md:min-w-[85px]">
                <div className={`relative w-11 h-11 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-black/35 border ${item.glow} backdrop-blur-md relative overflow-hidden group transition-all duration-300 hover:scale-105`}>
                  
                  {/* Glowing rotating background dash ticks */}
                  <div className="absolute inset-0.5 rounded-full border border-dashed border-white/5 animate-[spin_50s_linear_infinite]" />
                  
                  {/* Stealth radar laser line inside */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-brand-blue/5 to-transparent animate-[spin_8s_linear_infinite] origin-center rounded-full pointer-events-none" />

                  <span className="text-white font-mono font-black text-sm md:text-xl tracking-wider tabular-nums z-10 drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]">
                    {item.value}
                  </span>
                </div>
                <span className="text-[7px] font-black text-white/35 uppercase tracking-[0.2em] font-mono">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Apple Multiplier Display - Transparent */}
          <div className="w-full max-w-[75px] md:max-w-[100px] aspect-[1.8/1] rounded-[10px] md:rounded-[15px] bg-transparent border border-white/20 flex flex-col items-center justify-center p-1 md:p-2 shadow-2xl relative overflow-hidden group backdrop-blur-[1px] z-30">
            <div className="absolute inset-0 bg-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="text-[6px] md:text-[7px] font-black text-brand-blue uppercase tracking-[0.1em] mb-0.5">{t.odds || 'الاحتمال'}</p>
            <div className="flex items-center gap-1">
              <span className="text-brand-blue font-display font-black text-xs md:text-base">x</span>
              <span className="text-sm md:text-xl font-display font-black text-white tabular-nums drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{currentOdd}</span>
            </div>
          </div>

          {/* Container and Button Group with 12px gap instead of 15px */}
          <div className="w-full max-w-lg px-2 flex flex-col items-center gap-[12px] z-30 relative">
            
            {/* Apples Container - Transparent with fixed height to prevent stretching */}
            <div className="w-full h-[140px] md:h-[240px] px-3 md:px-6 rounded-[20px] md:rounded-[24px] bg-transparent border border-brand-blue/40 flex items-center justify-center shadow-[0_0_40px_rgba(0,123,255,0.1)] relative overflow-hidden shrink-0 backdrop-blur-[1px]">
              <div className="absolute inset-0 bg-brand-blue/5 blur-3xl opacity-10" />

              <AnimatePresence mode="wait">
                {isValidID === null ? (
                  <motion.div 
                    key="verifying" 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="flex flex-col items-center justify-center gap-2.5"
                  >
                    <div className="p-3 bg-brand-blue/15 rounded-full border border-brand-blue/30 shadow-[0_0_20px_rgba(3,105,217,0.35)]">
                      <Loader2 className="w-7 h-7 text-cyan-400 animate-spin" />
                    </div>
                    <span className="text-[10px] font-black text-cyan-300 uppercase tracking-[0.25em] animate-pulse">
                      {t.verifyingIdentity || 'Verifying Identity...'}
                    </span>
                  </motion.div>
                ) : isValidID === false ? (
                  <motion.div 
                    key="unauthorized" 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="text-center flex flex-col items-center justify-center gap-1.5 max-h-full"
                  >
                    <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                      <DotLottiePlayer
                        src="https://lottie.host/8b3892f0-d781-41ed-bc95-6a4d7b115dc3/DUi5X2KrEn.lottie"
                        autoplay
                        loop
                        className="w-full h-full"
                    />
                  </div>
                  <span className="text-white font-extrabold text-xs md:text-sm bg-red-950/40 border border-red-500/20 px-3.5 py-2 rounded-xl block leading-relaxed max-w-[240px] normal-case backdrop-blur-md shadow-[0_10px_25px_rgba(239,68,68,0.15)] flex-shrink-0">
                    {t.unauthorizedMessage || 'انت غير مسجل بالبروموكود الخاص بينا'}
                  </span>
                </motion.div>
                ) : (
                  <motion.div 
                    key="game" 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="flex gap-2 justify-center items-center" 
                    dir="ltr"
                  >
                    {[1,2,3,4,5].map((i) => {
                      const isSafe = safeCells.includes(i);
                      const isRevealed = safeCells.length > 0;
                      const cellBorderGlow = isSafe 
                        ? 'border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.25)] bg-emerald-950/20' 
                        : isRevealed 
                          ? 'border-red-500/35 shadow-[0_0_10px_rgba(239,68,68,0.15)] bg-red-950/10'
                          : 'border-white/10 hover:border-brand-blue/30 bg-white/5';

                      return (
                        <motion.div
                          key={i}
                          initial={{ y: 15, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className={`w-12 h-12 md:w-24 md:h-24 relative flex items-center justify-center rounded-full border transition-all duration-300 pointer-events-none select-none ${cellBorderGlow}`}
                        >
                          <AnimatePresence mode="wait">
                            {isLoading ? (
                              <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center justify-center"
                              >
                                <Loader2 className="w-5 h-5 md:w-8 md:h-8 text-brand-blue/40 animate-spin" />
                              </motion.div>
                            ) : (
                              <>
                                {isSafe ? (
                                  <motion.img 
                                    key="win"
                                    initial={{ scale: 0, rotate: -45 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    src="https://video11.rf.gd/apple.png" 
                                    alt="Apple"
                                    className="w-full h-full object-contain p-1 md:p-2 drop-shadow-[0_4px_10px_rgba(34,197,94,0.3)]"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : isRevealed ? (
                                  <motion.img 
                                    key="lose"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 0.9 }}
                                    src="https://video11.rf.gd/poi.png" 
                                    alt="Rotten"
                                    className="w-full h-full object-contain p-1 md:p-2 opacity-40 drop-shadow-[0_4px_10px_rgba(239,68,68,0.2)]"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <span key="empty" className="text-white/20 font-black text-base md:text-2xl font-mono">...</span>
                                )}
                              </>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Game Control Action Panel - Premium Interactive Buttons */}
            <div className="w-full">
              <div className="w-full h-[52px] md:h-[68px]">
                <AnimatePresence mode="wait">
                  {!isActionActive ? (
                    <motion.button
                      key="level-one"
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      whileHover={isValidID === true ? { scale: 1.02, boxShadow: "0 0 35px rgba(0, 243, 255, 0.55)" } : undefined}
                      whileTap={isValidID === true ? { scale: 0.98 } : undefined}
                      onClick={handleLevelOneClick}
                      disabled={isValidID !== true}
                      className={`w-full h-full rounded-tl-[24px] rounded-br-[24px] rounded-tr-[6px] rounded-bl-[6px] md:rounded-tl-[32px] md:rounded-br-[32px] md:rounded-tr-[8px] md:rounded-bl-[8px] bg-gradient-to-r from-[#00b4db] via-brand-blue to-[#0083b0] bg-[size:200%_auto] hover:bg-[right_center] text-white font-display font-black text-sm md:text-lg uppercase tracking-wider relative overflow-hidden group shadow-[0_10px_30px_rgba(0,123,255,0.35),inset_0_1px_2px_rgba(255,255,255,0.25)] flex items-center justify-center gap-3 border border-cyan-400/35 transition-all duration-500 ${isValidID === true ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                    >
                      {/* Decorative high-tech corners inside */}
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-300" />
                      
                      <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 flex-shrink-0 group-hover:-translate-x-1.5 transition-transform duration-300 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
                      <span className="relative z-10 tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)] font-extrabold">
                        {t.levelOne || 'المستوي الاول'}
                      </span>
                      
                      {/* Interactive shimmer reflect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-[50%] translate-x-[-100%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
                    </motion.button>
                  ) : (
                    <div key="split" className="w-full h-full flex gap-4">
                      {/* Highly Elegant Asymmetric "بدأ" Button */}
                      <motion.button
                        initial={{ x: -30, opacity: 0, scale: 0.9 }}
                        animate={{ x: 0, opacity: 1, scale: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        whileHover={isValidID === true ? { scale: 1.04, boxShadow: "0 0 35px rgba(16, 185, 129, 0.65)" } : undefined}
                        whileTap={isValidID === true ? { scale: 0.96 } : undefined}
                        onClick={handleStartClick}
                        disabled={isValidID !== true}
                        className={`flex-1 h-full rounded-tl-[24px] rounded-br-[24px] rounded-tr-[6px] rounded-bl-[6px] md:rounded-tl-[32px] md:rounded-br-[32px] md:rounded-tr-[8px] md:rounded-bl-[8px] bg-gradient-to-r from-[#0dd186] via-[#10b981] to-[#047857] bg-[size:200%_auto] hover:bg-[right_center] text-white font-display font-black text-xs md:text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/30 border border-emerald-400/40 relative overflow-hidden group transition-all duration-500 ${isValidID === true ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                      >
                        {/* Status laser light pin */}
                        <div className="absolute left-2 top-2 w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />
                        
                        <ArrowUp className="w-4 h-4 md:w-5 h-5 group-hover:-translate-y-1.5 group-hover:scale-110 transition-transform drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)] text-[#eeffea]" />
                        <span className="relative z-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.4)] tracking-widest">{t.start || 'بدأ'}</span>
                      </motion.button>
 
                      {/* Highly Elegant Asymmetric "اعاده بدأ" Button */}
                      <motion.button
                        initial={{ x: 30, opacity: 0, scale: 0.9 }}
                        animate={{ x: 0, opacity: 1, scale: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                        whileHover={isValidID === true ? { scale: 1.04, boxShadow: "0 0 35px rgba(244, 63, 94, 0.65)" } : undefined}
                        whileTap={isValidID === true ? { scale: 0.96 } : undefined}
                        onClick={handleResetClick}
                        disabled={isValidID !== true}
                        className={`flex-1 h-full rounded-tr-[24px] rounded-bl-[24px] rounded-tl-[6px] rounded-br-[6px] md:rounded-tr-[32px] md:rounded-bl-[32px] md:rounded-tl-[8px] md:rounded-br-[8px] bg-gradient-to-r from-[#ff416c] via-[#f43f5e] to-[#be123c] bg-[size:200%_auto] hover:bg-[right_center] text-white font-display font-black text-xs md:text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-red-500/30 border border-red-400/40 relative overflow-hidden group transition-all duration-500 ${isValidID === true ? 'cursor-pointer' : 'opacity-40 cursor-not-allowed'}`}
                      >
                        {/* Status laser light pin */}
                        <div className="absolute right-2 top-2 w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse pointer-events-none" />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out" />
                        
                        <ArrowDown className="w-4 h-4 md:w-5 h-5 group-hover:translate-y-1.5 group-hover:scale-110 transition-transform drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)] text-[#ffeaee]" />
                        <span className="relative z-10 drop-shadow-[0_2px_5px_rgba(0,0,0,0.4)] tracking-widest">{t.reset || 'اعاده بدأ'}</span>
                      </motion.button>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

const CrashEngineView = ({ multiplier, isValidID, onlineUsers, t, history }: { multiplier: string, isValidID: boolean | null, onlineUsers: number, t: any, history: string[] }) => {
  const [logs, setLogs] = useState<string[]>([]);

  // Quantum Logs Generation - continuously pipes simulated real-time calculations matching the active prediction.
  useEffect(() => {
    if (isValidID === true) {
      const phrases = t.lang === 'ar' ? [
        "✔ تم فك تشفير إشارة كراش",
        "⚡ تحديث المسار اللوغاريتمي",
        "◈ العقدة المحسوبة مستقرة",
        "⏱ مزامنة دقيقة إلى 1xBet",
        "⦿ تم التحقق من سلامة البيانات",
        "★ قراءة مؤشر الطيران الحالي"
      ] : [
        "✔ Crash signal decrypted successfully",
        "⚡ Interpolating flight velocity",
        "◈ Signal integrity: EXCELLENT",
        "⏱ Synced securely to 1xBet Core",
        "⦿ Cryptography payload validated",
        "★ Re-aligning trajectory vector"
      ];
      // Grab 3 random items
      const selected = [
        phrases[Math.floor(Math.random() * phrases.length)] + ` [${multiplier}x]`,
        phrases[(Math.floor(Math.random() * phrases.length) + 1) % phrases.length],
        phrases[(Math.floor(Math.random() * phrases.length) + 2) % phrases.length]
      ];
      setLogs(selected);
    }
  }, [multiplier, isValidID, t.lang]);

  // Handle color code logic depending on multiplier value
  const numOdd = parseFloat(multiplier) || 1.0;
  const isEpicGold = numOdd >= 10.0;
  const isPremiumPurple = numOdd >= 2.0 && numOdd < 10.0;

  // Set visual theme keywords
  const glowColorTheme = isEpicGold 
    ? 'shadow-[0_0_50px_rgba(245,158,11,0.35)] border-amber-500/40 text-amber-400 bg-amber-950/20' 
    : isPremiumPurple 
      ? 'shadow-[0_0_50px_rgba(168,85,247,0.35)] border-purple-500/40 text-purple-400 bg-purple-950/20' 
      : 'shadow-[0_0_50px_rgba(0,123,255,0.3)] border-brand-blue/40 text-cyan-400 bg-brand-blue/10';

  return (
    <>
      <div className="relative flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md mx-auto">
        
        {/* Futuristic Cyber Radar cockpit box */}
        <div className="w-[280px] h-[280px] xs:w-[310px] xs:h-[310px] md:w-[415px] md:h-[415px] relative rounded-full flex items-center justify-center border border-white/5 bg-gradient-to-b from-[#060c1d]/60 via-[#01040a]/90 to-[#02050e]/100 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_0_80px_rgba(0,123,255,0.15)]">
          
          {/* Neon spinning targeting vectors/radar rings */}
          <div className="absolute inset-1.5 rounded-full border border-dashed border-brand-blue/20 animate-[spin_80s_linear_infinite]" />
          <div className="absolute inset-8 rounded-full border border-dashed border-cyan-400/10 animate-[spin_40s_linear_infinite_reverse]" />
          <div className="absolute inset-16 rounded-full border border-brand-blue/5 animate-pulse" />
          
          {/* Rotating degree-compass ticks around the circle */}
          <div className="absolute inset-4 rounded-full border border-brand-blue/10 animate-[spin_120s_linear_infinite] origin-center opacity-60">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1, 7" />
            </svg>
          </div>

          {/* Glowing particle grid overlay */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[0.5px] bg-gradient-to-b from-brand-blue/30 via-transparent to-brand-blue/30" />
          <div className="absolute top-1/2 left-0 right-0 h-[0.5px] bg-gradient-to-r from-brand-blue/30 via-transparent to-brand-blue/30" />

          {/* Animated Trajectory SVG Chart Mapping Flight Path */}
          {isValidID === true && (
            <svg key={multiplier} className="absolute inset-0 w-full h-full p-6 pointer-events-none opacity-40 z-0" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="flightCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0" />
                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00f3ff" stopOpacity="1" />
                </linearGradient>
              </defs>
              
              {/* Exponential grid reference blocks */}
              <path d="M 12 88 L 88 88" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              <path d="M 12 12 L 12 88" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              <circle cx="12" cy="88" r="1.5" fill="#3b82f6" opacity="0.5" />
              <circle cx="35" cy="80" r="1" fill="#3b82f6" opacity="0.3" />
              <circle cx="60" cy="62" r="1" fill="#3b82f6" opacity="0.3" />
              <circle cx="88" cy="22" r="1.5" fill="#22d3ee" opacity="0.8" />

              {/* Trajectory lines */}
              <motion.path
                d="M 12 88 Q 45 84, 65 52 T 88 22"
                fill="none"
                stroke="url(#flightCurveGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
            </svg>
          )}

          {/* Floating live plane waypoint */}
          {isValidID === true && (
            <motion.div
              initial={{ x: -20, y: 20, opacity: 0 }}
              animate={{ x: 20, y: -20, opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, repeatType: "reverse", duration: 3, ease: "easeInOut" }}
              className="absolute z-10 pointer-events-none opacity-50"
            >
              <Plane className="w-5 h-5 text-cyan-400 rotate-45 transform drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
            </motion.div>
          )}

          {/* Main Dot Lottie airplane player */}
          <div className="absolute inset-4 z-0 opacity-40 scale-[1.05] pointer-events-none">
            <DotLottiePlayer
              src="https://lottie.host/6519493b-6726-42bd-a130-c35fe3200b86/NTG4LhTNRS.json"
              autoplay
              loop
              className="w-full h-full"
            />
          </div>



          {/* Content HUD Overlays */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
            {isValidID === null ? (
              <div className="flex flex-col items-center gap-3">
                <div className="p-3.5 bg-brand-blue/15 rounded-full border border-brand-blue/30 shadow-[0_0_20px_rgba(3,105,217,0.35)]">
                  <Loader2 className="w-9 h-9 text-cyan-400 animate-spin" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-300 animate-pulse">{t.verifyingIdentity || 'Verifying Identity...'}</span>
              </div>
            ) : isValidID === false ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center px-8 flex flex-col items-center justify-center gap-2"
              >
                <div className="w-[110px] h-[110px] -mb-4">
                  <DotLottiePlayer
                    src="https://lottie.host/8b3892f0-d781-41ed-bc95-6a4d7b115dc3/DUi5X2KrEn.lottie"
                    autoplay
                    loop
                    className="w-full h-full"
                  />
                </div>
                <span className="text-red-500 font-extrabold text-sm md:text-base bg-red-950/40 border border-red-500/20 px-4 py-2.5 rounded-2xl block leading-relaxed max-w-[220px] normal-case backdrop-blur-md shadow-[0_10px_25px_rgba(239,68,68,0.15)]">
                  {t.unauthorizedMessage || 'انت غير مسجل بالبروموكود الخاص بينا'}
                </span>
              </motion.div>
            ) : (
              <div className="relative flex items-center justify-center">
                <motion.div
                  key={multiplier} // Trigger entrance spring animation on data update
                  initial={{ scale: 0.8, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="flex flex-col items-center justify-center relative select-none"
                >
                  <div className="flex items-baseline justify-center gap-1 z-10 select-none">
                    <motion.span 
                      animate={{ scale: [1, 1.12, 1], rotate: [0, -1.5, 1.5, 0] }}
                      transition={{ duration: 0.3 }}
                      className={`text-5xl md:text-7xl font-black font-display leading-none tabular-nums tracking-tight bg-gradient-to-r bg-clip-text text-transparent ${
                        isEpicGold 
                        ? 'from-yellow-300 via-amber-200 to-yellow-300 drop-shadow-[0_0_25px_rgba(245,158,11,0.9)]' 
                        : isPremiumPurple 
                          ? 'from-pink-200 via-purple-300 to-pink-200 drop-shadow-[0_0_20px_rgba(168,85,247,0.9)]' 
                          : 'from-cyan-200 via-white to-cyan-300 drop-shadow-[0_0_18px_rgba(6,182,212,0.9)]'
                      }`}
                    >
                      {multiplier}
                    </motion.span>
                    <span className={`text-2xl md:text-3xl font-black font-display bg-clip-text text-transparent bg-gradient-to-r ${
                      isEpicGold 
                      ? 'from-yellow-300 to-amber-300' 
                      : isPremiumPurple 
                        ? 'from-pink-200 to-purple-300' 
                        : 'from-cyan-200 to-cyan-400'
                    }`}>x</span>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>

        {/* History of Previous Rounds - Super luxury design layout */}
        {isValidID === true && history && history.length > 0 && (
          <div className="mt-5 w-full px-4 flex flex-col items-center gap-2 relative z-30">
            <span className="text-[9.5px] font-black text-white/35 uppercase tracking-[0.22em] font-mono">
              {t.lang === 'ar' ? 'سجل الجولات الأخيرة' : 'LATEST FLIGHT HISTORIES'}
            </span>
            <div className="flex items-center gap-2 overflow-x-auto w-full max-w-[340px] sm:max-w-[440px] pb-3 px-1 custom-scrollbar flex-nowrap justify-start sm:justify-center">
              {history.map((h, i) => {
                const numericOdd = parseFloat(h);
                const isEpicGold = numericOdd >= 10.0;
                const isPremiumPurple = numericOdd >= 2.0 && numericOdd < 10.0;

                let badgeStyle = "bg-gradient-to-r from-slate-900/60 to-[#0c1e3a]/60 border-cyan-500/15 text-cyan-400/90 shadow-[0_4px_12px_rgba(0,123,255,0.06)]";
                let iconEl = null;

                if (isEpicGold) {
                  badgeStyle = "bg-gradient-to-r from-amber-500/25 via-yellow-400/40 to-amber-500/25 border-amber-400 text-yellow-300 shadow-[0_0_20px_rgba(245,158,11,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.15)] font-black";
                  iconEl = <Flame className="w-3.5 h-3.5 text-yellow-400 animate-pulse fill-yellow-400/25" />;
                } else if (isPremiumPurple) {
                  badgeStyle = "bg-gradient-to-r from-purple-500/25 via-pink-500/40 to-purple-500/25 border-pink-500/50 text-pink-300 shadow-[0_0_15px_rgba(168,85,247,0.35),inset_0_1px_1.5px_rgba(255,255,255,0.12)] font-black";
                  iconEl = <Zap className="w-3 h-3 text-pink-400 fill-pink-400/25" />;
                }

                return (
                  <motion.div
                    key={`${h}-${i}`}
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: i * 0.06, type: "spring", stiffness: 180, damping: 18 }}
                    className={`px-3.5 py-1.5 text-[12.5px] rounded-2xl border flex items-center justify-center gap-1.5 backdrop-blur-md transition-all hover:scale-105 ${badgeStyle}`}
                  >
                    {iconEl}
                    <span className="font-display tracking-wide">{h}x</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </>
  );
};

const CrashEngine = ({ t }: { t: any }) => {
  const [onlineUsers, setOnlineUsers] = useState(1450);
  const [multiplier, setMultiplier] = useState<string>("1.00");
  const [isValidID, setIsValidID] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 mins
  const [selectedGame, setSelectedGame] = useState<string>("crash");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userBalance, setUserBalance] = useState<string>("");
  const [userID, setUserID] = useState<string>("");
  const navigate = useNavigate();

  const [history, setHistory] = useState<string[]>(["1.45", "3.12", "1.18", "5.40", "2.10"]);

  useEffect(() => {
    if (multiplier && multiplier !== "1.00") {
      setHistory(prev => {
        if (prev[0] === multiplier) return prev;
        return [multiplier, ...prev.slice(0, 4)];
      });
    }
  }, [multiplier]);

  useEffect(() => {
    const game = localStorage.getItem('selected_game');
    if (game) setSelectedGame(game);

    const inputID = localStorage.getItem('validated_id');
    if (inputID) setUserID(inputID);

    const fetchBalance = async () => {
      try {
        const inputID = localStorage.getItem('validated_id');
        if (!inputID) return;

        const idRes = await fetch('https://crazy-12-default-rtdb.firebaseio.com/ids/ids/id.json');
        const authorizedID = await idRes.json();
        
        if (String(inputID) === String(authorizedID)) {
          const res = await fetch('https://crazy-12-default-rtdb.firebaseio.com/xbetmoney/money/money.json');
          const data = await res.json();
          if (data !== null) {
            const balanceValue = typeof data === 'object' ? data.money : data;
            setUserBalance(String(balanceValue));
          } else {
            setUserBalance(t.lang === 'ar' ? "غير معرف" : "Unknown");
          }
        } else {
          setUserBalance(t.lang === 'ar' ? "غير معرف" : "Unknown");
        }
      } catch (err) {
        console.error("Balance fetch error:", err);
        setUserBalance(t.lang === 'ar' ? "غير معرف" : "Unknown");
      }
    };
    fetchBalance();
    const balanceInterval = setInterval(fetchBalance, 10000);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const userInterval = setInterval(() => {
      setOnlineUsers(Math.floor(Math.random() * (1500 - 500 + 1)) + 500);
    }, 2300);

    const validateAndPoll = async () => {
      try {
        const inputID = localStorage.getItem('validated_id');
        const idRes = await fetch('https://crazy-12-default-rtdb.firebaseio.com/ids/ids/id.json');
        const authorizedID = await idRes.json();
        if (inputID && String(inputID) === String(authorizedID)) {
          setIsValidID(true);
        } else {
          setIsValidID(false);
        }
      } catch (err) {
        console.error("Verification error:", err);
        setIsValidID(false);
      }
    };

    validateAndPoll();

    return () => {
      clearInterval(timer);
      clearInterval(userInterval);
      clearInterval(balanceInterval);
    };
  }, [navigate, t.back]);

  useEffect(() => {
    if (isValidID !== true) return;
    const pollPrediction = async () => {
      try {
        const res = await fetch('https://crazy-12-default-rtdb.firebaseio.com/pre/hipr/hipr.json');
        const data = await res.json();
        if (data) setMultiplier(String(data));
      } catch (err) {
        console.error("Prediction fetch error:", err);
      }
    };
    pollPrediction();
    const predInterval = setInterval(pollPrediction, 3000);
    return () => clearInterval(predInterval);
  }, [isValidID]);

  const time = (() => {
    const h = Math.floor(timeLeft / 3600);
    const m = Math.floor((timeLeft % 3600) / 60);
    const s = timeLeft % 60;
    return {
      h: String(h).padStart(2, '0'),
      m: String(m).padStart(2, '0'),
      s: String(s).padStart(2, '0')
    };
  })();

  // Super Polished glass bento containers representing User metadata metrics
  const UserInfoBar = () => (
    <div className="w-full max-w-[340px] md:max-w-xl mx-auto grid grid-cols-2 gap-3 mb-2 z-30 relative px-2">
      
      {/* User ID Deck Card */}
      <div className="bg-gradient-to-r from-white/5 to-white/[0.01] border border-white/10 p-3.5 rounded-2xl flex items-center justify-between backdrop-blur-xl relative group overflow-hidden">
        <div className="absolute top-0 left-0 w-8 h-[1px] bg-cyan-400" />
        <div className="flex flex-col items-start gap-1">
          <span className="text-[8.5px] md:text-[9.5px] font-black text-white/40 uppercase tracking-[0.1em] flex items-center gap-1">
            <User className="w-2.5 h-2.5 text-brand-blue" />
            {t.lang === 'ar' ? 'معرف اللاعب' : 'ID CREDENTIAL'}
          </span>
          <span className="text-sm md:text-base font-black text-white font-mono tracking-wider tabular-nums">
            {userID || '---'}
          </span>
        </div>
        <div className="p-1.5 bg-brand-blue/5 rounded-lg border border-brand-blue/15">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block animate-ping" />
        </div>
      </div>

      {/* Account Balance Deck Card */}
      <div className="bg-gradient-to-r from-white/5 to-white/[0.01] border border-white/10 p-3.5 rounded-2xl flex items-center justify-between backdrop-blur-xl relative group overflow-hidden">
        <div className="absolute top-0 right-0 w-8 h-[1px] bg-emerald-400" />
        <div className="flex flex-col items-start gap-1">
          <span className="text-[8.5px] md:text-[9.5px] font-black text-white/40 uppercase tracking-[0.1em] flex items-center gap-1">
            <Wallet className="w-2.5 h-2.5 text-emerald-400" />
            {t.lang === 'ar' ? 'رصيد الحساب' : 'VAULT BALANCE'}
          </span>
          <span className="text-sm md:text-base font-black text-emerald-400 font-mono tracking-wider tabular-nums">
            {userBalance || '...'}
          </span>
        </div>
        <div className="p-1.5 bg-emerald-500/5 rounded-lg border border-emerald-500/15">
          <RefreshCcw className="w-3.5 h-3.5 text-emerald-400 animate-[spin_5s_linear_infinite]" />
        </div>
      </div>

    </div>
  );

  return (
    <main className="fixed inset-0 z-[2000] bg-gradient-to-b from-[#020510] via-[#050b1d] to-[#010207] flex flex-col text-white overflow-hidden">
      
      {/* Immersive space dust canvas particles animation path in back */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none opacity-80" />
      
      {/* Universal Cyber Header Navigation HUD for both games */}
      <div className="w-full h-15 md:h-18 bg-black/45 border-b border-white/5 flex items-center justify-between px-6 backdrop-blur-xl relative z-30 shrink-0">
        <div className="flex items-center gap-3">
          <motion.button 
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="p-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-all relative group shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-brand-blue" />
          </motion.button>
          
          <div className="flex flex-col">
            <div className="flex items-center font-display font-black text-base md:text-xl text-white tracking-widest leading-none">
              <span>CRAZY</span>
              <span className="text-brand-blue ml-1 drop-shadow-[0_0_10px_rgba(0,123,255,0.4)]">VIP_</span>
            </div>
            <span className="text-[7.5px] font-black text-white/30 tracking-[0.2em] font-mono mt-0.5">SECURE_GATE_v2.40</span>
          </div>
        </div>

        {/* Middle Real-time Connection Ping Latency Meter */}
        <div className="hidden sm:flex items-center gap-4 bg-white/[0.02] border border-white/5 py-1 px-3.5 rounded-full backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[8.5px] font-mono tracking-wider text-emerald-400 font-bold uppercase">PING: 12ms</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div className="flex items-center gap-1.5">
            <span className="text-[8.5px] font-mono tracking-wider text-white/40 uppercase">CORE LOAD: 98.4%</span>
          </div>
        </div>

        {/* Active Players Badge */}
        <div className="flex items-center gap-2">
           <div className="flex items-center gap-2 bg-brand-blue/10 px-3.5 py-1.5 rounded-full border border-brand-blue/20">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            <span className="text-[9.5px] font-bold text-white/90 uppercase tracking-widest whitespace-nowrap">
              {t.lang === 'ar' ? 'المتصلين الآن' : 'ONLINE'}: <span className="text-brand-blue font-black tabular-nums">{onlineUsers}</span>
            </span>
          </div>
        </div>
      </div>

      {selectedGame === 'apple' ? (
        <AppleEngineView t={t} isValidID={isValidID} time={time} userInfoBar={<UserInfoBar />} />
      ) : (
        <div className="flex-1 flex flex-col items-center pt-[15px] pb-32 px-2 min-h-0 relative gap-[15px] overflow-y-auto custom-scrollbar">
          
          <UserInfoBar />

          {/* Elegant Transparent Clock/Timer Circular Dials with Glowing Illusions */}
          <div className="w-full flex items-center justify-center gap-6 relative z-30 px-3">
            {[
              { label: t.hours || 'hrs', value: time.h, glow: 'shadow-[0_0_20px_rgba(0,191,255,0.22),inset_0_0_12px_rgba(0,191,255,0.12)] border-cyan-400/35' },
              { label: t.minutes || 'min', value: time.m, glow: 'shadow-[0_0_20px_rgba(0,123,255,0.22),inset_0_0_12px_rgba(0,123,255,0.12)] border-brand-blue/45' },
              { label: t.seconds || 'sec', value: time.s, glow: 'shadow-[0_0_20px_rgba(16,185,129,0.22),inset_0_0_12px_rgba(16,185,129,0.12)] border-emerald-400/35' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 min-w-[70px] md:min-w-[85px]">
                <div className={`relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-transparent border ${item.glow} backdrop-blur-md relative overflow-hidden group transition-all duration-300 hover:scale-105`}>
                  
                  {/* Glowing rotating background dash ticks */}
                  <div className="absolute inset-0.5 rounded-full border border-dashed border-white/5 animate-[spin_50s_linear_infinite]" />
                  
                  {/* Stealth radar laser line inside */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-brand-blue/5 to-transparent animate-[spin_8s_linear_infinite] origin-center rounded-full pointer-events-none" />

                  <span className="text-white font-mono font-black text-lg md:text-xl tracking-wider tabular-nums z-10 drop-shadow-[0_0_6px_rgba(255,255,255,0.3)]">
                    {item.value}
                  </span>
                </div>
                <span className="text-[8px] font-black text-white/35 uppercase tracking-[0.2em] font-mono">{item.label}</span>
              </div>
            ))}
          </div>

          <CrashEngineView multiplier={multiplier} isValidID={isValidID} onlineUsers={onlineUsers} t={t} history={history} />
        </div>
      )}

      {/* Shared Footer */}
      <div className="h-10 border-t border-white/5 flex items-center justify-between px-6 relative z-30 bg-black/60 backdrop-blur-md">
        <p className="text-[8px] md:text-[9px] text-white/30 font-black uppercase tracking-[0.28em] font-mono">ENCRYPTED_SSLv3 • VERIFIED_DECRYPTOR_CORE</p>
        <p className="text-[8px] md:text-[9.5px] text-brand-blue font-black uppercase tracking-widest">CRAZY VIP 2026</p>
      </div>

      <BottomNav 
        currentLang={t.lang || 'ar'} 
        selectedGameOverride={selectedGame} 
        onGameChange={(game) => {
          localStorage.setItem('selected_game', game);
          setSelectedGame(game);
        }} 
      />

      <GameSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} t={t} />
    </main>
  );
};

// --- Main Page Content ---


const MainPage = () => {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState('en');
  const [promoCode, setPromoCode] = useState('KAJO117');
  const [promoHref, setPromoHref] = useState('https://reffpa.com/L?tag=d_2845435m_27409c_&site=2845435&ad=27409');
  const [paymentImgs, setPaymentImgs] = useState(PAYMENT_METHODS[0].imgs);
  const [refreshKey, setRefreshKey] = useState(0);
  const [showGames, setShowGames] = useState(false);
  
  const [searchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // 1. Language Detection
    let savedLang = localStorage.getItem('lang');
    if (!savedLang) {
      const navLang = navigator.language.split('-')[0];
      savedLang = navLang && LANGUAGES.some(l => l.name === navLang) ? navLang : 'en';
      localStorage.setItem('lang', savedLang);
    }
    setLang(savedLang);

    // 2. Geolocation for Payments (Defaulting to "all" to avoid potential API blocks)
    const methods = PAYMENT_METHODS.find(m => m.name === 'all');
    if (methods) setPaymentImgs(methods.imgs);

    // 3. Promo Logic
    const domainCode = window.location.hostname.split('.')[0];
    const queryCode = searchParams.get('code');
    const apiCode = queryCode || domainCode;

    if (location.pathname.includes('/bonusweb')) {
      setPromoCode('bonusweb');
    } else {
      fetch(`https://lineorgs.com/api.php?promo=${apiCode}`)
        .then(res => res.json())
        .then(res => {
          if (res.is_success) {
            if (res.data.promokodk) setPromoCode(res.data.promokodk);
            if (res.data.href) setPromoHref(res.data.href);
          }
        })
        .catch(() => {});
    }

    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, [searchParams, location.pathname]);

  const handleLangChange = (newLang: string) => {
    setLoading(true);
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    setTimeout(() => setLoading(false), 1000);
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const isProcessPage = location.pathname === '/conditions' || location.pathname === '/engine';

  return (
    <div className={`min-h-screen selection:bg-brand-blue selection:text-white relative`}>
      <VideoBackground />
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-transparent backdrop-blur-3xl flex items-center justify-center pt-safe pb-safe"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.05, 1], opacity: 1 }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="flex items-baseline font-display font-black text-8xl md:text-[180px] select-none"
            >
              <span className="text-brand-blue drop-shadow-2xl">1</span>
              <span className="text-white drop-shadow-2xl -ml-2 md:-ml-4">X</span>
              <motion.div 
                animate={{ scaleX: [0, 1, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -bottom-2 left-0 right-0 h-1.5 bg-brand-blue rounded-full blur-[1px]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && !isProcessPage && <Header currentLang={lang} onLangChange={handleLangChange} onShowGames={() => setShowGames(true)} />}
      
      <Routes>
        <Route path="/" element={
          <main className="pt-0 md:pt-8 bg-transparent relative z-10 transition-colors">
            <Hero t={t} promoHref={promoHref} />
            <FeatureSlider t={t} />
            <PromoCard promoCode={promoCode} promoHref={promoHref} t={t} refreshKey={refreshKey} />
          </main>
        } />
        <Route path="/conditions" element={<Conditions t={t} promoHref={promoHref} />} />
        <Route path="/engine" element={<CrashEngine t={t} />} />
      </Routes>

      {!isProcessPage && <Footer currentLang={lang} paymentImgs={paymentImgs} />}

      {!loading && location.pathname !== '/engine' && <BottomNav currentLang={lang} />}

      <GameSidebar isOpen={showGames} onClose={() => setShowGames(false)} t={t} />

      <noscript>1xBet BONUS!</noscript>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<MainPage />} />
      </Routes>
    </BrowserRouter>
  );
}
