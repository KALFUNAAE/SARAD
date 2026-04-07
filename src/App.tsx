import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  BookOpen, 
  Car,
  Brain, 
  Mic, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronRight, 
  Plus, 
  Volume2, 
  Pause,
  RotateCcw,
  Gamepad2, 
  BarChart3,
  Search,
  Loader2,
  X,
  Globe,
  Coins,
  Trophy,
  Scale,
  FileText,
  ClipboardCheck,
  Plane,
  Home,
  LayoutDashboard,
  Briefcase,
  PieChart as PieChartIcon,
  Settings,
  User,
  Sparkles,
  Bell,
  LogOut,
  Languages,
  Moon,
  Shield,
  HelpCircle,
  History as HistoryIcon,
  Trash2,
  Upload,
  Send,
  Video,
  Film,
  Heart,
  Star,
  MessageSquare,
  User as UserIcon
} from 'lucide-react';
import { 
  auth, 
  db, 
  googleProvider, 
  handleFirestoreError, 
  OperationType, 
  Comment as CommentType 
} from '@/src/firebase';
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  User as FirebaseUser 
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Cell,
  Pie
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { 
  PRESET_STORIES, 
  JamrookStory, 
  generateStoryFromProblem, 
  speakStory,
  Language,
  LANGUAGES,
  translateStory,
  generateQuiz,
  QuizQuestion,
  CUSTOMS_FEES,
  generateStoryFromLaw,
  CUSTOMS_POLICIES,
  generateStoryFromISO,
  generateStoryFromFee,
  generateStoryFromTravelerGuide,
  generateStoryFromTariff,
  generateStoryFromConduct,
  generateStoryFromService,
  generateStoryFromPolicy,
  generateStoryFromGuideSection,
  generateVideo,
  searchTravelerGuide
} from '@/src/services/geminiService';
import { translations } from '@/src/constants/translations';
import { GCC_LAW_ARTICLES, LawArticle } from '@/src/constants/gccLaw';
import { ISO_PROCEDURES, ISOProcedure } from '@/src/constants/isoProcedures';
import { TRAVELER_GUIDE, TravelerGuideItem } from '@/src/constants/travelerGuide';
import { CUSTOMS_TARIFF, TariffChapter } from '@/src/constants/customsTariff';
import { CODE_OF_CONDUCT, ConductPrinciple } from '@/src/constants/codeOfConduct';
import { SERVICES_GUIDE, ServiceItem } from '@/src/constants/servicesGuide';
import { CUSTOMS_POLICIES_LIST, CustomsPolicy } from '@/src/constants/customsPolicies';
import { CUSTOMER_GUIDE_LIST, GuideSection } from '@/src/constants/customerGuide';

type View = 'stories' | 'generator' | 'quiz' | 'analytics' | 'fees' | 'law' | 'policies' | 'iso' | 'traveler' | 'welcome' | 'home' | 'dashboard' | 'services' | 'statistics' | 'settings' | 'account' | 'library' | 'tariff' | 'conduct' | 'serviceGuide' | 'policyList' | 'customerGuide' | 'entryPermit' | 'disclosure' | 'legalInquiry' | 'fieldReports' | 'faq' | 'history' | 'videoStories';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activeView, setActiveView] = useState<View>('law');
  const [showSplash, setShowSplash] = useState(true);
  const [selectedStory, setSelectedStory] = useState<JamrookStory | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [problemInput, setProblemInput] = useState('');
  const [legalInquiryText, setLegalInquiryText] = useState('');
  const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [generatedStory, setGeneratedStory] = useState<JamrookStory | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [translatedPresetStories, setTranslatedPresetStories] = useState<JamrookStory[]>(PRESET_STORIES);
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Quiz State
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizLoading, setIsQuizLoading] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [autoRead, setAutoRead] = useState(false);
  
  // Law State
  const [selectedLawArticle, setSelectedLawArticle] = useState<LawArticle | null>(GCC_LAW_ARTICLES.find(a => a.id === '142') || null);
  const [isGeneratingLawStory, setIsGeneratingLawStory] = useState(false);
  const [lawSearchQuery, setLawSearchQuery] = useState('');
  
  // ISO State
  const [selectedISOProcedure, setSelectedISOProcedure] = useState<ISOProcedure | null>(null);
  const [isGeneratingISOStory, setIsGeneratingISOStory] = useState(false);
  
  // Fee State
  const [isGeneratingFeeStory, setIsGeneratingFeeStory] = useState<string | null>(null);

  // Traveler Guide State
  const [selectedTravelerItem, setSelectedTravelerItem] = useState<TravelerGuideItem | null>(null);
  const [isGeneratingTravelerStory, setIsGeneratingTravelerStory] = useState<string | null>(null);
  const [travelerSearchQuery, setTravelerSearchQuery] = useState('');
  const [isAISearchingTraveler, setIsAISearchingTraveler] = useState(false);
  const [aiTravelerSearchResults, setAiTravelerSearchResults] = useState<string[] | null>(null);
  const [favoriteTravelerItems, setFavoriteTravelerItems] = useState<string[]>(() => {
    const saved = localStorage.getItem('jamrook_favorite_traveler_items');
    return saved ? JSON.parse(saved) : [];
  });
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  useEffect(() => {
    localStorage.setItem('jamrook_favorite_traveler_items', JSON.stringify(favoriteTravelerItems));
  }, [favoriteTravelerItems]);

  const toggleFavoriteTravelerItem = (id: string) => {
    setFavoriteTravelerItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleAISearchTraveler = async () => {
    if (!travelerSearchQuery.trim()) {
      setAiTravelerSearchResults(null);
      return;
    }
    setIsAISearchingTraveler(true);
    const results = await searchTravelerGuide(travelerSearchQuery, lang);
    setAiTravelerSearchResults(results);
    setIsAISearchingTraveler(false);
  };

  // New Library Sections State
  const [isGeneratingTariffStory, setIsGeneratingTariffStory] = useState<string | null>(null);
  const [isGeneratingConductStory, setIsGeneratingConductStory] = useState<string | null>(null);
  const [isGeneratingServiceStory, setIsGeneratingServiceStory] = useState<string | null>(null);
  const [isGeneratingPolicyStory, setIsGeneratingPolicyStory] = useState<string | null>(null);
  const [isGeneratingGuideStory, setIsGeneratingGuideStory] = useState<string | null>(null);
  
  // Auth State
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoLoadingMessage, setVideoLoadingMessage] = useState('');
  const [storyHistory, setStoryHistory] = useState<JamrookStory[]>(() => {
    const saved = localStorage.getItem('jamrook_story_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('jamrook_story_history', JSON.stringify(storyHistory));
  }, [storyHistory]);

  const addToHistory = (story: JamrookStory) => {
    setStoryHistory(prev => {
      // Avoid duplicates if the same story is generated again (unlikely but good to check)
      const exists = prev.find(s => s.id === story.id);
      if (exists) return prev;
      return [story, ...prev].slice(0, 50);
    });
  };

  const clearHistory = () => {
    if (window.confirm(t.clearHistory + "?")) {
      setStoryHistory([]);
    }
  };
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const t = translations[lang];
  
  const riskLevelDistributionData = useMemo(() => {
    const dataMap: Record<string, any> = {};
    
    // If history is empty, provide some mock data for better visualization
    if (storyHistory.length === 0) {
      const days = lang === 'ar' ? ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];
      return days.map(day => ({
        name: day,
        Low: Math.floor(Math.random() * 5),
        Medium: Math.floor(Math.random() * 8),
        High: Math.floor(Math.random() * 4),
        Critical: Math.floor(Math.random() * 2)
      }));
    }

    // Sort history by creation time
    const sortedHistory = [...storyHistory].sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    
    sortedHistory.forEach(story => {
      const date = new Date(story.createdAt || Date.now()).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' });
      if (!dataMap[date]) {
        dataMap[date] = { name: date, Low: 0, Medium: 0, High: 0, Critical: 0 };
      }
      dataMap[date][story.riskLevel]++;
    });
    
    return Object.values(dataMap);
  }, [storyHistory, lang]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const translatePresets = async () => {
      if (lang === 'ar') {
        setTranslatedPresetStories(PRESET_STORIES);
        return;
      }
      setIsTranslating(true);
      const translated = await Promise.all(
        PRESET_STORIES.map(story => translateStory(story, lang))
      );
      setTranslatedPresetStories(translated.filter((s): s is JamrookStory => s !== null));
      setIsTranslating(false);
    };
    translatePresets();
  }, [lang]);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setIsSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = lang === 'ar' ? 'ar-AE' : 'en-US';

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interim += transcript;
          }
        }
        
        if (finalTranscript) {
          setProblemInput(prev => {
            const lastChar = prev.trim().slice(-1);
            const needsSpace = prev.length > 0 && ![' ', '.', '!', '?'].includes(lastChar);
            return prev + (needsSpace ? ' ' : '') + finalTranscript;
          });
        }
        setInterimTranscript(interim);
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } else {
      setIsSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [lang]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (err) {
        console.error('Failed to start recognition:', err);
      }
    }
  };

  const handleGenerate = async () => {
    if (!problemInput.trim()) return;
    setIsGenerating(true);
    setVideoUrl(null);
    const story = await generateStoryFromProblem(problemInput, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setProblemInput('');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGenerating(false);
  };

  const startQuiz = async () => {
    setIsQuizLoading(true);
    const questions = await generateQuiz(lang);
    if (questions) {
      setQuizQuestions(questions);
      setQuizStarted(true);
      setCurrentQuestionIndex(0);
      setQuizScore(0);
      setQuizFinished(false);
      setSelectedOption(null);
      setShowExplanation(false);
    }
    setIsQuizLoading(false);
  };

  const handleOptionSelect = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === quizQuestions[currentQuestionIndex].correctIndex) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleGenerateLawStory = async (articleId: string) => {
    setIsGeneratingLawStory(true);
    setVideoUrl(null);
    const story = await generateStoryFromLaw(articleId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingLawStory(false);
  };

  const handleGenerateISOStory = async (procedureId: string) => {
    setIsGeneratingISOStory(true);
    const story = await generateStoryFromISO(procedureId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingISOStory(false);
  };

  const hasTriggeredISO = useRef(false);
  useEffect(() => {
    // Automatically select 'The Incomplete Invoice' story as requested
    if (!hasTriggeredISO.current) {
      hasTriggeredISO.current = true;
      const story = PRESET_STORIES.find(s => s.id === '1');
      if (story) {
        setGeneratedStory(story);
        setActiveView('generator');
      }
    }
  }, []);

  const handleGenerateFeeStory = async (feeId: string) => {
    setIsGeneratingFeeStory(feeId);
    const story = await generateStoryFromFee(feeId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingFeeStory(null);
  };

  const handleGenerateTravelerStory = async (itemId: string) => {
    setIsGeneratingTravelerStory(itemId);
    setVideoUrl(null);
    const story = await generateStoryFromTravelerGuide(itemId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingTravelerStory(null);
  };

  const handleGenerateTariffStory = async (chapterId: string) => {
    setIsGeneratingTariffStory(chapterId);
    setVideoUrl(null);
    const story = await generateStoryFromTariff(chapterId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingTariffStory(null);
  };

  const handleGenerateVideo = async (story: JamrookStory) => {
    // Check for API key as required for Veo models
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
      // Proceed after opening dialog as per instructions
    }

    setIsGeneratingVideo(true);
    setVideoUrl(null);
    
    const loadingMessages = [
      lang === 'ar' ? 'جاري تحضير المشهد...' : 'Preparing the scene...',
      lang === 'ar' ? 'جاري رسم الشخصيات الجمركية...' : 'Drawing customs characters...',
      lang === 'ar' ? 'جاري محاكاة عملية التفتيش...' : 'Simulating the inspection process...',
      lang === 'ar' ? 'جاري إنتاج الفيديو التعليمي...' : 'Producing the educational video...',
      lang === 'ar' ? 'الرجاء الانتظار، قد يستغرق الأمر بضع دقائق...' : 'Please wait, this may take a few minutes...'
    ];

    let msgIndex = 0;
    setVideoLoadingMessage(loadingMessages[0]);
    const interval = setInterval(() => {
      msgIndex = (msgIndex + 1) % loadingMessages.length;
      setVideoLoadingMessage(loadingMessages[msgIndex]);
    }, 15000);

    const prompt = `A cinematic video illustrating a customs inspection scenario. 
    Story Title: ${story.title}. 
    Scenario: ${story.scenario}. 
    Characters: ${story.characters.join(', ')}. 
    The video should show a professional customs environment, an inspector examining documents and cargo, and the importance of accurate documentation. 
    High quality, realistic, professional lighting.`;

    try {
      const url = await generateVideo(prompt);
      setVideoUrl(url);
      
      // Persist video URL in story history and current generated story
      if (url) {
        setStoryHistory(prev => prev.map(s => s.id === story.id ? { ...s, videoUrl: url } : s));
        if (generatedStory?.id === story.id) {
          setGeneratedStory(prev => prev ? { ...prev, videoUrl: url } : null);
        }
        if (selectedStory?.id === story.id) {
          setSelectedStory(prev => prev ? { ...prev, videoUrl: url } : null);
        }
      }
    } catch (error) {
      console.error("Video generation failed:", error);
      if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        await (window as any).aistudio.openSelectKey();
      }
    } finally {
      setIsGeneratingVideo(false);
      clearInterval(interval);
    }
  };

  const handleGenerateConductStory = async (principleId: string) => {
    setIsGeneratingConductStory(principleId);
    setVideoUrl(null);
    const story = await generateStoryFromConduct(principleId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingConductStory(null);
  };

  const handleGenerateServiceStory = async (serviceId: string) => {
    setIsGeneratingServiceStory(serviceId);
    setVideoUrl(null);
    const story = await generateStoryFromService(serviceId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingServiceStory(null);
  };

  const handleGeneratePolicyStory = async (policyId: string) => {
    setIsGeneratingPolicyStory(policyId);
    setVideoUrl(null);
    const story = await generateStoryFromPolicy(policyId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingPolicyStory(null);
  };

  const handleGenerateGuideStory = async (sectionId: string) => {
    setIsGeneratingGuideStory(sectionId);
    setVideoUrl(null);
    const story = await generateStoryFromGuideSection(sectionId, lang);
    if (story) {
      setGeneratedStory(story);
      addToHistory(story);
      setActiveView('generator');
      if (autoRead) {
        handleSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`);
      }
    }
    setIsGeneratingGuideStory(null);
  };

  const handleSpeak = async (text: string) => {
    if (isSpeaking) {
      handleStop();
      return;
    }

    setIsAudioLoading(true);
    const audioUrl = await speakStory(text, lang);
    setIsAudioLoading(false);
    
    if (audioUrl) {
      setIsSpeaking(true);
      setIsPaused(false);
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.play().catch(err => {
          console.error("Audio play error:", err);
          setIsSpeaking(false);
        });
        
        audioRef.current.onloadedmetadata = () => {
          setAudioDuration(audioRef.current?.duration || 0);
        };
        
        audioRef.current.ontimeupdate = () => {
          if (audioRef.current) {
            setAudioCurrentTime(audioRef.current.currentTime);
            setAudioProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
          }
        };

        audioRef.current.onended = () => {
          setIsSpeaking(false);
          setIsPaused(false);
          setAudioProgress(0);
          setAudioCurrentTime(0);
        };
      }
    } else {
      setIsSpeaking(false);
    }
  };

  const handleTogglePause = () => {
    if (audioRef.current) {
      if (isPaused) {
        audioRef.current.play();
        setIsPaused(false);
      } else {
        audioRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsSpeaking(false);
      setIsPaused(false);
      setAudioProgress(0);
      setAudioCurrentTime(0);
    }
  };

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setAudioCurrentTime(time);
    }
  };

  const currentLang = LANGUAGES.find(l => l.code === lang)!;

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-[#004A3D] flex flex-col items-center justify-center z-[100] text-white">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="bg-white/10 p-8 rounded-full mb-8 backdrop-blur-md">
            <Sparkles className="w-24 h-24 text-[#D4AF37]" />
          </div>
          <h1 className="text-6xl font-black tracking-tighter mb-4">{t.splashTitle}</h1>
          <div className="h-1 w-24 bg-[#D4AF37] rounded-full mb-6" />
          <p className="text-xl text-white/60 font-medium tracking-widest uppercase">{t.splashSub}</p>
        </motion.div>
        
        <div className="absolute bottom-12">
          <Loader2 className="w-8 h-8 animate-spin text-white/20" />
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div 
        className={cn(
          "min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans flex flex-col md:flex-row",
          currentLang.dir === 'rtl' ? "flex-row" : "flex-row-reverse"
        )} 
        dir={currentLang.dir}
      >
      <audio ref={audioRef} hidden />
      
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-[#004A3D] text-white p-6 flex flex-col gap-8 shadow-xl z-20">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-xl">
            <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">{t.appName}</h1>
            <p className="text-xs text-white/60">{t.appSubName}</p>
          </div>
        </div>

        {/* Language Switcher */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">
            <Globe className="w-3 h-3" />
            Language / اللغة
          </label>
          <div className="grid grid-cols-2 gap-2">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2",
                  lang === l.code 
                    ? "bg-[#D4AF37] text-[#004A3D]" 
                    : "bg-white/5 text-white/60 hover:bg-white/10"
                )}
              >
                <span>{l.flag}</span>
                <span>{l.nativeName}</span>
              </button>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-2 overflow-y-auto pr-2 custom-scrollbar max-h-[60vh]">
          <NavItem 
            icon={<Sparkles className="w-5 h-5" />} 
            label={t.welcome} 
            active={activeView === 'welcome'} 
            onClick={() => setActiveView('welcome')} 
          />
          <NavItem 
            icon={<Home className="w-5 h-5" />} 
            label={t.home} 
            active={activeView === 'home'} 
            onClick={() => setActiveView('home')} 
          />
          <NavItem 
            icon={<LayoutDashboard className="w-5 h-5" />} 
            label={t.dashboard} 
            active={activeView === 'dashboard'} 
            onClick={() => setActiveView('dashboard')} 
          />
          <NavItem 
            icon={<Briefcase className="w-5 h-5" />} 
            label={t.services} 
            active={activeView === 'services'} 
            onClick={() => setActiveView('services')} 
          />
          <NavItem 
            icon={<PieChart className="w-5 h-5" />} 
            label={t.statistics} 
            active={activeView === 'statistics'} 
            onClick={() => setActiveView('statistics')} 
          />
          <div className="h-px bg-white/10 my-2" />
          <NavItem 
            icon={<BookOpen className="w-5 h-5" />} 
            label={t.stories} 
            active={activeView === 'stories'} 
            onClick={() => setActiveView('stories')} 
          />
          <NavItem 
            icon={<Brain className="w-5 h-5" />} 
            label={t.generator} 
            active={activeView === 'generator'} 
            onClick={() => setActiveView('generator')} 
          />
          <NavItem 
            icon={<HistoryIcon className="w-5 h-5" />} 
            label={t.history} 
            active={activeView === 'history'} 
            onClick={() => setActiveView('history')} 
          />
          <NavItem 
            icon={<Film className="w-5 h-5" />} 
            label={t.videoStories} 
            active={activeView === 'videoStories'} 
            onClick={() => setActiveView('videoStories')} 
          />
          <NavItem 
            icon={<Gamepad2 className="w-5 h-5" />} 
            label={t.quiz} 
            active={activeView === 'quiz'} 
            onClick={() => setActiveView('quiz')} 
          />
          <NavItem 
            icon={<BookOpen className="w-5 h-5" />} 
            label={t.customsLibrary} 
            active={activeView === 'library' || activeView === 'fees' || activeView === 'law' || activeView === 'policies' || activeView === 'iso' || activeView === 'traveler'} 
            onClick={() => setActiveView('library')} 
          />
          <NavItem 
            icon={<BarChart3 className="w-5 h-5" />} 
            label={t.analytics} 
            active={activeView === 'analytics'} 
            onClick={() => setActiveView('analytics')} 
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10 space-y-2">
          <NavItem 
            icon={<Settings className="w-5 h-5" />} 
            label={t.settings} 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')} 
          />
          <NavItem 
            icon={<User className="w-5 h-5" />} 
            label={t.account} 
            active={activeView === 'account'} 
            onClick={() => setActiveView('account')} 
          />
          <div className="bg-white/5 rounded-2xl p-4 flex flex-col gap-2 mt-4">
            <p className="text-xs text-white/40">{t.tipTitle}</p>
            <p className="text-sm italic font-medium">{t.tipText}</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-10">
        <AnimatePresence mode="wait">
          {activeView === 'welcome' && (
            <motion.div 
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto py-10"
            >
              <div className="bg-gradient-to-br from-[#004A3D] to-[#00362C] rounded-[40px] p-12 text-white relative overflow-hidden shadow-2xl mb-12">
                <div className="relative z-10 max-w-2xl">
                  <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md">
                    <Sparkles className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h2 className="text-5xl font-black mb-6 leading-tight">
                    {t.welcome} <br />
                    <span className="text-[#D4AF37]">{t.appName}</span>
                  </h2>
                  <p className="text-xl text-white/80 mb-10 leading-relaxed">
                    {lang === 'ar' 
                      ? "مرحباً بك في منصة 'سرد' الذكية. نحن هنا لتمكينك من خلال المعرفة والخبرة الميدانية. ابدأ رحلتك التعليمية الآن من خلال استكشاف القصص أو القوانين أو دليل المسافرين."
                      : "Welcome to 'Sard' platform. We are here to empower you through knowledge and field experience. Start your learning journey now by exploring stories, laws, or the traveler's guide."}
                  </p>
                  <button 
                    onClick={() => setActiveView('home')}
                    className="bg-[#D4AF37] text-[#004A3D] px-10 py-4 rounded-2xl font-bold text-lg hover:bg-[#c4a132] transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    {lang === 'ar' ? "ابدأ الآن" : "Get Started"}
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                  <Globe className="w-full h-full scale-150 translate-x-1/4" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { view: 'stories', icon: BookOpen, label: t.stories, sub: t.storiesSub },
                  { view: 'library', icon: Sparkles, label: t.customsLibrary, sub: t.librarySub },
                  { view: 'generator', icon: Brain, label: t.generator, sub: t.generatorSub }
                ].map((item) => (
                  <button 
                    key={item.view}
                    onClick={() => setActiveView(item.view as View)} 
                    className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 hover:border-[#004A3D] hover:shadow-xl transition-all group text-start flex flex-col h-full"
                  >
                    <div className="bg-[#004A3D]/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#004A3D] group-hover:text-white transition-all">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-[#004A3D] transition-colors">{item.label}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.sub}</p>
                    <div className="mt-auto pt-6 flex items-center gap-2 text-[#004A3D] font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {t.viewDetails}
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10 flex justify-between items-end">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{t.home}</h2>
                  <p className="text-gray-500">{lang === 'ar' ? "نظرة عامة على نشاطك وأحدث التحديثات." : "Overview of your activity and latest updates."}</p>
                </div>
                <div className="bg-white p-2 rounded-2xl shadow-sm border border-gray-100 flex gap-2">
                  <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors relative">
                    <Bell className="w-5 h-5 text-gray-500" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                  </button>
                </div>
              </header>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="bg-[#004A3D] text-white p-10 rounded-[32px] shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold mb-4">{lang === 'ar' ? "تقدمك التعليمي" : "Your Learning Progress"}</h3>
                      <div className="flex items-end gap-2 mb-6">
                        <span className="text-6xl font-black">75%</span>
                        <span className="text-white/60 mb-2 font-bold">{lang === 'ar' ? "مكتمل" : "Completed"}</span>
                      </div>
                      <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden backdrop-blur-md">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: '75%' }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="bg-[#D4AF37] h-full shadow-[0_0_20px_rgba(212,175,55,0.5)]" 
                        />
                      </div>
                      <div className="mt-8 flex gap-4">
                        <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
                          <p className="text-xs text-white/60 font-bold uppercase tracking-wider mb-1">{lang === 'ar' ? "القصص المكتملة" : "Stories Completed"}</p>
                          <p className="text-xl font-black">12 / 16</p>
                        </div>
                        <div className="bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md">
                          <p className="text-xs text-white/60 font-bold uppercase tracking-wider mb-1">{lang === 'ar' ? "نقاط الخبرة" : "XP Points"}</p>
                          <p className="text-xl font-black">2,450</p>
                        </div>
                      </div>
                    </div>
                    <Trophy className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5 rotate-12" />
                  </div>

                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold">{lang === 'ar' ? "قصص مختارة" : "Featured Stories"}</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div 
                        onClick={() => {
                          setSelectedLawArticle(GCC_LAW_ARTICLES.find(a => a.id === '142') || null);
                          setActiveView('law');
                        }}
                        className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 cursor-pointer hover:shadow-md transition-all group"
                      >
                        <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Scale className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold text-emerald-900 mb-2">{lang === 'ar' ? "المادة 142: تعريف التهريب" : "Article 142: Definition of Smuggling"}</h4>
                        <p className="text-xs text-emerald-700 leading-relaxed">{lang === 'ar' ? "استكشف قصة ميدانية توضح مفهوم التهريب الجمركي." : "Explore a field story explaining the concept of customs smuggling."}</p>
                      </div>
                      <div 
                        onClick={() => {
                          setSelectedCategory(lang === 'ar' ? 'البضائع الخطرة' : 'Dangerous Goods');
                          setActiveView('stories');
                        }}
                        className="p-6 bg-orange-50 rounded-3xl border border-orange-100 cursor-pointer hover:shadow-md transition-all group"
                      >
                        <div className="w-10 h-10 bg-orange-600 text-white rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <AlertTriangle className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold text-orange-900 mb-2">{lang === 'ar' ? "تفتيش البضائع الخطرة" : "Dangerous Goods Inspection"}</h4>
                        <p className="text-xs text-orange-700 leading-relaxed">{lang === 'ar' ? "تعلم كيفية التعامل مع المواد الخطرة في الميدان." : "Learn how to handle hazardous materials in the field."}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xl font-bold">{t.recentActivity}</h3>
                      <button className="text-[#004A3D] text-sm font-bold hover:underline">{lang === 'ar' ? "عرض الكل" : "View All"}</button>
                    </div>
                    <div className="space-y-6">
                      {[
                        { icon: BookOpen, title: lang === 'ar' ? 'كشف محاولة تهريب عملات' : 'Currency smuggling attempt detected', time: lang === 'ar' ? 'منذ ساعتين' : '2 hours ago', color: 'bg-blue-50 text-blue-600' },
                        { icon: Scale, title: lang === 'ar' ? 'مراجعة المادة 45 من القانون الموحد' : 'Review of Article 45 of the Unified Law', time: lang === 'ar' ? 'منذ 5 ساعات' : '5 hours ago', color: 'bg-purple-50 text-purple-600' },
                        { icon: Gamepad2, title: lang === 'ar' ? 'إكمال اختبار إجراءات الأيزو' : 'Completed ISO procedures test', time: lang === 'ar' ? 'أمس' : 'Yesterday', color: 'bg-green-50 text-green-600' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 group cursor-pointer">
                          <div className={cn("p-3 rounded-2xl transition-transform group-hover:scale-110", item.color)}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 group-hover:text-[#004A3D] transition-colors">{item.title}</p>
                            <p className="text-xs text-gray-400">{item.time}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-300 rtl:rotate-180" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-6">{t.recommendations}</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                        <p className="text-sm text-amber-800 leading-relaxed">
                          {lang === 'ar' 
                            ? "جمروك ينصحك بمراجعة إجراءات تفتيش المسافرين القادمين من دول 'عالية المخاطر' هذا الأسبوع."
                            : "Jamrook advises you to review inspection procedures for passengers arriving from 'high-risk' countries this week."}
                        </p>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                        <p className="text-sm text-blue-800 leading-relaxed">
                          {lang === 'ar'
                            ? "هناك تحديث جديد في المادة 12 من قانون الجمارك. اطلع عليها الآن."
                            : "There is a new update in Article 12 of the Customs Law. Check it out now."}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-[#D4AF37] to-[#B8860B] p-8 rounded-[32px] text-white shadow-lg">
                    <h3 className="font-bold text-lg mb-2">{lang === 'ar' ? "تحدي اليوم" : "Daily Challenge"}</h3>
                    <p className="text-sm text-white/80 mb-6">{lang === 'ar' ? "أجب على 5 أسئلة صحيحة لتربح 500 نقطة إضافية." : "Answer 5 questions correctly to earn 500 extra points."}</p>
                    <button className="w-full bg-white text-[#B8860B] py-3 rounded-xl font-bold hover:bg-white/90 transition-all">
                      {lang === 'ar' ? "ابدأ التحدي" : "Start Challenge"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.dashboard}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "إدارة العمليات والمهام اليومية." : "Management of daily operations and tasks."}</p>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  { label: t.totalPassengers, value: '12,450', icon: Plane, color: 'text-blue-500', bg: 'bg-blue-50' },
                  { label: t.totalViolations, value: '42', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50' },
                  { label: t.averageProcessingTime, value: '4.5m', icon: Loader2, color: 'text-green-500', bg: 'bg-green-50' },
                  { label: lang === 'ar' ? 'المفتشين' : 'Inspectors', value: '18', icon: User, color: 'text-purple-500', bg: 'bg-purple-50' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", stat.bg)}>
                      <stat.icon className={cn("w-6 h-6", stat.color)} />
                    </div>
                    <p className="text-gray-400 text-xs font-bold mb-1 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-black">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-8">{t.monthlyActivity}</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={[
                        { name: 'Jan', val: 400 }, { name: 'Feb', val: 300 }, { name: 'Mar', val: 600 },
                        { name: 'Apr', val: 800 }, { name: 'May', val: 500 }, { name: 'Jun', val: 900 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                        />
                        <Line type="monotone" dataKey="val" stroke="#004A3D" strokeWidth={4} dot={{ r: 6, fill: '#004A3D', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-8">{t.violationTypes}</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'عملات', value: 400 },
                            { name: 'تبغ', value: 300 },
                            { name: 'أدوية', value: 300 },
                            { name: 'أخرى', value: 200 },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {['#004A3D', '#D4AF37', '#006B58', '#E5E7EB'].map((color, index) => (
                            <Cell key={`cell-${index}`} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {[
                      { label: 'عملات', color: 'bg-[#004A3D]' },
                      { label: 'تبغ', color: 'bg-[#D4AF37]' },
                      { label: 'أدوية', color: 'bg-[#006B58]' },
                      { label: 'أخرى', color: 'bg-gray-200' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={cn("w-3 h-3 rounded-full", item.color)} />
                        <span className="text-xs font-medium text-gray-600">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">{t.carDepreciation}</h3>
                    <button 
                      onClick={() => setActiveView('policies')}
                      className="text-[#004A3D] text-sm font-bold hover:underline"
                    >
                      {t.viewDetails}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {CUSTOMS_POLICIES.carDepreciation.slice(0, 5).map((item) => (
                      <div key={item.year} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm font-medium text-gray-600">{lang === 'ar' ? `السنة ${item.year}` : `${t.year} ${item.year}`}</span>
                        <span className="font-bold text-[#004A3D]">{item.rate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'services' && (
            <motion.div 
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.services}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "الخدمات الإلكترونية المتاحة للمفتشين والمسافرين." : "Electronic services available for inspectors and travelers."}</p>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { titleAr: 'المكتبة الجمركية', titleEn: 'Customs Library', descAr: 'مجموعة شاملة من الأدلة والقوانين والسياسات الجمركية.', descEn: 'A comprehensive collection of customs guides, laws, and policies.', icon: <BookOpen className="w-6 h-6" />, color: 'bg-indigo-600', view: 'library' },
                  { titleAr: 'طلب تصريح دخول', titleEn: 'Entry Permit Request', descAr: 'تقديم طلبات تصاريح الدخول للمناطق الجمركية.', descEn: 'Submit entry permit requests for customs areas.', icon: <Shield className="w-6 h-6" />, color: 'bg-blue-500', view: 'entryPermit' },
                  { titleAr: 'نظام الإفصاح المبكر', titleEn: 'Early Disclosure System', descAr: 'مراجعة بيانات الإفصاح المقدمة من المسافرين.', descEn: 'Review disclosure data submitted by travelers.', icon: <FileText className="w-6 h-6" />, color: 'bg-[#004A3D]', view: 'disclosure' },
                  { titleAr: 'خدمة الاستفسار القانوني', titleEn: 'Legal Inquiry Service', descAr: 'طرح استفسارات حول مواد القانون الموحد.', descEn: 'Ask inquiries about the Unified Law articles.', icon: <Scale className="w-6 h-6" />, color: 'bg-[#D4AF37]', view: 'legalInquiry' },
                  { titleAr: 'بلاغات الميدان', titleEn: 'Field Reports', descAr: 'رفع تقارير فورية عن الحالات المشتبه بها.', descEn: 'Submit immediate reports on suspicious cases.', icon: <AlertTriangle className="w-6 h-6" />, color: 'bg-red-500', view: 'fieldReports' }
                ].map((service, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ y: -5 }}
                    onClick={() => service.view && setActiveView(service.view as View)}
                    className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 hover:border-[#004A3D]/30 transition-all cursor-pointer group"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg", service.color)}>
                      {service.icon}
                    </div>
                    <h3 className="font-bold text-xl mb-3 group-hover:text-[#004A3D] transition-colors">
                      {lang === 'ar' ? service.titleAr : service.titleEn}
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                      {lang === 'ar' ? service.descAr : service.descEn}
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-[#004A3D] font-bold text-sm">
                      <span>{lang === 'ar' ? "الذهاب للخدمة" : "Go to Service"}</span>
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'statistics' && (
            <motion.div 
              key="statistics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.statistics}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "تحليل البيانات والتقارير الإحصائية." : "Data analysis and statistical reports."}</p>
              </header>

              <div className="grid grid-cols-1 gap-8">
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-8">{lang === 'ar' ? "توزيع مستويات المخاطر عبر الزمن" : "Risk Level Distribution Over Time"}</h3>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={riskLevelDistributionData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Line type="monotone" dataKey="Low" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="Medium" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="High" stroke="#f59e0b" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
                        <Line type="monotone" dataKey="Critical" stroke="#ef4444" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-6 flex flex-wrap justify-center gap-6">
                    {[
                      { label: lang === 'ar' ? 'منخفض' : 'Low', color: 'bg-green-500' },
                      { label: lang === 'ar' ? 'متوسط' : 'Medium', color: 'bg-blue-500' },
                      { label: lang === 'ar' ? 'عالي' : 'High', color: 'bg-amber-500' },
                      { label: lang === 'ar' ? 'حرج' : 'Critical', color: 'bg-red-500' }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className={cn("w-3 h-3 rounded-full", item.color)} />
                        <span className="text-sm font-medium text-gray-600">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-8">{t.monthlyActivity}</h3>
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Jan', val: 4000 }, { name: 'Feb', val: 3000 }, { name: 'Mar', val: 2000 },
                        { name: 'Apr', val: 2780 }, { name: 'May', val: 1890 }, { name: 'Jun', val: 2390 },
                        { name: 'Jul', val: 3490 }, { name: 'Aug', val: 4000 }, { name: 'Sep', val: 3000 },
                        { name: 'Oct', val: 2000 }, { name: 'Nov', val: 2780 }, { name: 'Dec', val: 1890 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip cursor={{fill: '#f9f9f9'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Bar dataKey="val" fill="#004A3D" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-8">{lang === 'ar' ? "توزيع الورديات" : "Shift Distribution"}</h3>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'صباحية', value: 400 },
                              { name: 'مسائية', value: 300 },
                              { name: 'ليلية', value: 300 },
                            ]}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label
                          >
                            {['#004A3D', '#D4AF37', '#006B58'].map((color, index) => (
                              <Cell key={`cell-${index}`} fill={color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-8">{lang === 'ar' ? "أداء المفتشين" : "Inspector Performance"}</h3>
                    <div className="space-y-6">
                      {[
                        { name: 'أحمد علي', score: 95, color: 'bg-green-500' },
                        { name: 'سارة محمد', score: 88, color: 'bg-blue-500' },
                        { name: 'خالد عبدالله', score: 82, color: 'bg-amber-500' },
                        { name: 'مريم حسن', score: 78, color: 'bg-orange-500' }
                      ].map((p, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between text-sm font-bold">
                            <span>{p.name}</span>
                            <span>{p.score}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${p.score}%` }}
                              className={cn("h-full", p.color)} 
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'settings' && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.settings}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "تخصيص تجربتك في التطبيق." : "Customize your app experience."}</p>
              </header>

              <div className="space-y-6">
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="font-bold mb-6 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-[#004A3D]" />
                    {t.language}
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {LANGUAGES.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => setLang(l.code as any)}
                        className={cn(
                          "p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2",
                          lang === l.code ? "border-[#004A3D] bg-[#004A3D]/5" : "border-gray-100 hover:border-gray-200"
                        )}
                      >
                        <span className="text-2xl">{l.flag}</span>
                        <span className="font-bold text-sm">{l.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="font-bold mb-6 flex items-center gap-2">
                    <Volume2 className="w-5 h-5 text-[#004A3D]" />
                    {lang === 'ar' ? "إعدادات الصوت" : "Audio Settings"}
                  </h3>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-xl shadow-sm">
                        <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{t.autoRead}</p>
                        <p className="text-xs text-gray-500">{lang === 'ar' ? "قراءة القصص تلقائياً عند توليدها" : "Read stories automatically when generated"}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setAutoRead(!autoRead)}
                      className={cn(
                        "w-14 h-8 rounded-full p-1 transition-all duration-300",
                        autoRead ? "bg-[#004A3D]" : "bg-gray-200"
                      )}
                    >
                      <div className={cn(
                        "w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300",
                        autoRead ? (currentLang.dir === 'rtl' ? "-translate-x-6" : "translate-x-6") : "translate-x-0"
                      )} />
                    </button>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="font-bold mb-6 flex items-center gap-2">
                    <Moon className="w-5 h-5 text-[#004A3D]" />
                    {t.theme}
                  </h3>
                  <div className="flex gap-4">
                    <button className="flex-1 p-4 rounded-2xl border-2 border-[#004A3D] bg-[#004A3D]/5 font-bold flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      {lang === 'ar' ? "فاتح" : "Light"}
                    </button>
                    <button className="flex-1 p-4 rounded-2xl border-2 border-gray-100 text-gray-400 font-bold flex items-center justify-center gap-2 cursor-not-allowed">
                      <Moon className="w-4 h-4" />
                      {lang === 'ar' ? "داكن (قريباً)" : "Dark (Soon)"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'account' && (
            <motion.div 
              key="account"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.account}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "إدارة ملفك الشخصي وبياناتك." : "Manage your profile and data."}</p>
              </header>

              <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-[#004A3D] to-[#006B58]" />
                <div className="px-10 pb-10 -mt-16">
                  <div className="flex flex-col md:flex-row md:items-end gap-6 mb-10">
                    <div className="w-32 h-32 rounded-[32px] bg-white p-2 shadow-xl">
                      <div className="w-full h-full rounded-[24px] bg-[#004A3D]/5 flex items-center justify-center">
                        <User className="w-16 h-16 text-[#004A3D]" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-black text-gray-900 mb-1">{lang === 'ar' ? "لوكا يوسف" : "Luca Yusuf"}</h3>
                      <p className="text-gray-500 font-medium">{lang === 'ar' ? "مفتش جمارك أول - مطار دبي الدولي" : "Senior Customs Inspector - Dubai International Airport"}</p>
                    </div>
                    <button className="bg-[#004A3D] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#00362C] transition-all">
                      {lang === 'ar' ? "تعديل الملف" : "Edit Profile"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-5 h-5 text-[#004A3D]" />
                        <h4 className="font-bold">{t.security}</h4>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">{lang === 'ar' ? "آخر تغيير لكلمة المرور: منذ 3 أشهر" : "Last password change: 3 months ago"}</p>
                      <button className="text-[#004A3D] text-sm font-bold hover:underline">{lang === 'ar' ? "تغيير كلمة المرور" : "Change Password"}</button>
                    </div>
                    <div className="p-6 bg-red-50 rounded-3xl border border-red-100">
                      <div className="flex items-center gap-3 mb-4">
                        <LogOut className="w-5 h-5 text-red-600" />
                        <h4 className="font-bold text-red-700">{t.logout}</h4>
                      </div>
                      <p className="text-sm text-red-600/60 mb-4">{lang === 'ar' ? "سيتم تسجيل خروجك من جميع الأجهزة" : "You will be logged out from all devices"}</p>
                      <button className="text-red-700 text-sm font-bold hover:underline">{t.logout}</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'stories' && (
            <motion.div 
              key="stories"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.storiesTitle}</h2>
                <p className="text-gray-500">{t.storiesSub}</p>
                {isTranslating && (
                  <div className="mt-4 flex items-center gap-2 text-[#004A3D] text-sm font-bold">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {t.translating}
                  </div>
                )}

                <div className="mt-8 flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                      selectedCategory === null ? "bg-[#004A3D] text-white" : "bg-white border border-gray-100 text-gray-500 hover:border-[#004A3D]/30"
                    )}
                  >
                    {lang === 'ar' ? "الكل" : "All"}
                  </button>
                  {Array.from(new Set(translatedPresetStories.map(s => s.category).filter(Boolean))).map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setSelectedCategory(cat || null)}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                        selectedCategory === cat ? "bg-[#004A3D] text-white" : "bg-white border border-gray-100 text-gray-500 hover:border-[#004A3D]/30"
                      )}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {translatedPresetStories
                  .filter(story => selectedCategory === null || story.category === selectedCategory)
                  .map((story) => (
                    <StoryCard 
                      key={story.id} 
                      story={story} 
                      onClick={() => setSelectedStory(story)} 
                      viewDetailsLabel={t.viewDetails}
                      videoStoriesLabel={t.videoStories}
                    />
                  ))}
              </div>
            </motion.div>
          )}

          {activeView === 'generator' && (
            <motion.div 
              key="generator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <header className="mb-10 text-center">
                <div className="inline-flex p-3 bg-[#004A3D]/5 rounded-2xl mb-4">
                  <Brain className="w-10 h-10 text-[#004A3D]" />
                </div>
                <h2 className="text-3xl font-bold mb-2">{t.generatorTitle}</h2>
                <p className="text-gray-500">{t.generatorSub}</p>
              </header>

              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col gap-6">
                <div className="flex flex-col gap-2 relative">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-semibold text-gray-700">{t.problemLabel}</label>
                    {isSpeechSupported && (
                      <button 
                        onClick={toggleListening}
                        className={cn(
                          "flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all",
                          isListening 
                            ? "bg-red-100 text-red-600 animate-pulse" 
                            : "bg-[#004A3D]/5 text-[#004A3D] hover:bg-[#004A3D]/10"
                        )}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        {isListening ? t.voiceListening : t.voiceBtn}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <textarea 
                      value={problemInput + (interimTranscript ? (problemInput ? ' ' : '') + interimTranscript : '')}
                      onChange={(e) => {
                        if (!isListening) {
                          setProblemInput(e.target.value);
                        }
                      }}
                      placeholder={t.problemPlaceholder}
                      readOnly={isListening}
                      className={cn(
                        "w-full h-40 p-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-[#004A3D] resize-none text-lg transition-all",
                        isListening && "ring-2 ring-red-400 bg-red-50/30"
                      )}
                    />
                    {isListening && (
                      <div className="absolute bottom-4 right-4 flex gap-1">
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setAutoRead(!autoRead)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        autoRead ? "bg-[#004A3D] text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      )}
                    >
                      <Volume2 className="w-4 h-4" />
                      {t.autoRead}
                    </button>
                  </div>
                </div>
                <button 
                  onClick={handleGenerate}
                  disabled={isGenerating || !problemInput.trim()}
                  className="w-full bg-[#004A3D] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-colors disabled:opacity-50"
                >
                  {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                  {t.generateBtn}
                </button>
              </div>

              {generatedStory && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-10"
                >
                  <StoryDetailView 
                    story={generatedStory} 
                    onSpeak={handleSpeak} 
                    isSpeaking={isSpeaking} 
                    isAudioLoading={isAudioLoading}
                    translations={t}
                    isPaused={isPaused}
                    audioProgress={audioProgress}
                    audioDuration={audioDuration}
                    audioCurrentTime={audioCurrentTime}
                    onTogglePause={handleTogglePause}
                    onStop={handleStop}
                    onSeek={handleSeek}
                    onGenerateVideo={handleGenerateVideo}
                    isGeneratingVideo={isGeneratingVideo}
                    videoUrl={videoUrl}
                    videoLoadingMessage={videoLoadingMessage}
                    user={user}
                    onLogin={handleLogin}
                    lang={lang}
                  />
                </motion.div>
              )}
            </motion.div>
          )}

          {activeView === 'history' && (
            <motion.div 
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-10 flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{t.history}</h2>
                  <p className="text-gray-500">{t.historySub}</p>
                </div>
                {storyHistory.length > 0 && (
                  <button 
                    onClick={clearHistory}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-sm font-bold hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    {t.clearHistory}
                  </button>
                )}
              </header>

              {storyHistory.length === 0 ? (
                <div className="bg-white rounded-3xl p-20 text-center border border-dashed border-gray-200">
                  <HistoryIcon className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                  <p className="text-gray-400 font-medium">{t.noHistory}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {storyHistory.map((story) => (
                    <motion.div 
                      key={story.id}
                      layoutId={story.id}
                      onClick={() => {
                        setGeneratedStory(story);
                        setActiveView('generator');
                      }}
                      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:border-[#004A3D]/30 transition-all cursor-pointer group flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#004A3D]/5 rounded-xl flex items-center justify-center text-[#004A3D]">
                          <FileText className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg group-hover:text-[#004A3D] transition-colors">{story.title}</h3>
                            {story.videoUrl && (
                              <span className="bg-amber-100 text-amber-700 text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                                <Film className="w-3 h-3" />
                                {lang === 'ar' ? 'فيديو' : 'Video'}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-1 max-w-md">{story.scenario}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                          story.riskLevel === 'High' || story.riskLevel === 'Critical' ? "bg-red-100 text-red-600" :
                          story.riskLevel === 'Medium' ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"
                        )}>
                          {story.riskLevel}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#004A3D] transition-colors rtl:rotate-180" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeView === 'videoStories' && (
            <motion.div 
              key="videoStories"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.videoStories}</h2>
                <p className="text-gray-500">{lang === 'ar' ? "استكشف القصص الميدانية من خلال فيديوهات تعليمية تفاعلية." : "Explore field stories through interactive educational videos."}</p>
              </header>

              {storyHistory.filter(s => s.videoUrl).length === 0 ? (
                <div className="bg-white rounded-[40px] p-20 text-center border border-dashed border-gray-200">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Film className="w-12 h-12 text-gray-200" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-400 mb-4">{lang === 'ar' ? "لا توجد فيديوهات بعد" : "No videos yet"}</h3>
                  <p className="text-gray-400 max-w-md mx-auto mb-10">
                    {lang === 'ar' 
                      ? "قم بتوليد فيديوهات للقصص الميدانية من خلال قسم 'مولد القصص' أو 'تاريخ القصص' لتراها هنا."
                      : "Generate videos for field stories through the 'Story Generator' or 'History' section to see them here."}
                  </p>
                  <button 
                    onClick={() => setActiveView('generator')}
                    className="bg-[#004A3D] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#00362C] transition-all"
                  >
                    {t.generator}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {storyHistory.filter(s => s.videoUrl).map((story) => (
                    <motion.div 
                      key={story.id}
                      whileHover={{ y: -8 }}
                      className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 group hover:shadow-2xl transition-all"
                    >
                      <div className="aspect-video bg-black relative group-hover:opacity-90 transition-opacity">
                        <video 
                          src={story.videoUrl} 
                          className="w-full h-full object-cover"
                          poster={`https://picsum.photos/seed/${story.id}/800/450`}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button 
                            onClick={() => {
                              setGeneratedStory(story);
                              setActiveView('generator');
                            }}
                            className="w-16 h-16 bg-[#D4AF37] text-[#004A3D] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                          >
                            <Play className="w-8 h-8 fill-current translate-x-0.5" />
                          </button>
                        </div>
                        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-widest">
                          {story.category || t.stories}
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl font-bold mb-3 group-hover:text-[#004A3D] transition-colors">{story.title}</h3>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-6 leading-relaxed">{story.scenario}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-[#004A3D]/5 flex items-center justify-center text-[#004A3D]">
                              <User className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-bold text-gray-400">{story.characters[0]}</span>
                          </div>
                          <button 
                            onClick={() => {
                              setGeneratedStory(story);
                              setActiveView('generator');
                            }}
                            className="text-[#004A3D] font-bold text-sm hover:underline"
                          >
                            {t.viewDetails}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeView === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              {!quizStarted ? (
                <div className="text-center py-20">
                  <div className="inline-flex p-6 bg-[#004A3D]/5 rounded-full mb-6">
                    <Gamepad2 className="w-16 h-16 text-[#004A3D]" />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{t.quizTitle}</h2>
                  <p className="text-gray-500 max-w-md mx-auto mb-8">
                    {t.quizSub}
                  </p>
                  <button 
                    onClick={startQuiz}
                    disabled={isQuizLoading}
                    className="bg-[#004A3D] text-white px-10 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-all mx-auto disabled:opacity-50"
                  >
                    {isQuizLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                    {isQuizLoading ? t.quizLoading : t.quizStart}
                  </button>
                </div>
              ) : quizFinished ? (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
                  <Trophy className="w-20 h-20 text-[#D4AF37] mx-auto mb-6" />
                  <h2 className="text-3xl font-bold mb-2">{t.quizFinish}</h2>
                  <p className="text-gray-500 mb-6">{t.quizScore}</p>
                  <div className="text-6xl font-black text-[#004A3D] mb-10">
                    {quizScore} / {quizQuestions.length}
                  </div>
                  <button 
                    onClick={startQuiz}
                    className="bg-[#004A3D] text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#00362C] transition-all"
                  >
                    {t.quizStart}
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-sm font-bold text-[#004A3D] bg-[#004A3D]/5 px-3 py-1 rounded-full">
                      {currentQuestionIndex + 1} / {quizQuestions.length}
                    </span>
                    <div className="flex gap-1">
                      {quizQuestions.map((_, i) => (
                        <div 
                          key={i} 
                          className={cn(
                            "w-8 h-1 rounded-full transition-all",
                            i === currentQuestionIndex ? "bg-[#004A3D]" : i < currentQuestionIndex ? "bg-[#004A3D]/30" : "bg-gray-100"
                          )} 
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-8 leading-relaxed">
                    {quizQuestions[currentQuestionIndex].scenario}
                  </h3>

                  {quizQuestions[currentQuestionIndex].image && (
                    <div className="mb-8 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                      <img 
                        src={quizQuestions[currentQuestionIndex].image} 
                        alt="Seizure Scenario" 
                        className="w-full h-auto object-cover max-h-[300px]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 mb-8">
                    {quizQuestions[currentQuestionIndex].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleOptionSelect(index)}
                        disabled={selectedOption !== null}
                        className={cn(
                          "p-4 rounded-2xl text-start border-2 transition-all font-medium",
                          selectedOption === null 
                            ? "border-gray-100 hover:border-[#004A3D] hover:bg-[#004A3D]/5" 
                            : index === quizQuestions[currentQuestionIndex].correctIndex
                              ? "border-green-500 bg-green-50 text-green-700"
                              : selectedOption === index
                                ? "border-red-500 bg-red-50 text-red-700"
                                : "border-gray-50 opacity-50"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence>
                    {showExplanation && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-gray-50 p-6 rounded-2xl mb-8 border-r-4 border-[#004A3D]"
                      >
                        <h4 className="font-bold text-[#004A3D] mb-2 flex items-center gap-2">
                          {selectedOption === quizQuestions[currentQuestionIndex].correctIndex ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
                          {selectedOption === quizQuestions[currentQuestionIndex].correctIndex ? t.quizCorrect : t.quizWrong}
                        </h4>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          <span className="font-bold">{t.quizExplanation}</span> {quizQuestions[currentQuestionIndex].explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {selectedOption !== null && (
                    <button 
                      onClick={nextQuestion}
                      className="w-full bg-[#004A3D] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-all"
                    >
                      {currentQuestionIndex === quizQuestions.length - 1 ? t.quizFinish : t.quizNext}
                      <ChevronRight className={cn("w-5 h-5", currentLang.dir === 'rtl' ? "rotate-180" : "")} />
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {activeView === 'policies' && (
            <motion.div 
              key="policies"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.policies}</h2>
                <p className="text-gray-500">{t.policiesSub}</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="font-bold mb-6 flex items-center gap-2 text-[#004A3D]">
                    <Plus className="w-5 h-5" />
                    {t.carDepreciation}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="py-2 text-start">{t.year}</th>
                          <th className="py-2 text-end">{t.depreciationRate}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {CUSTOMS_POLICIES.carDepreciation.map((item) => (
                          <tr key={item.year} className="border-b last:border-0">
                            <td className="py-2">{lang === 'ar' ? `السنة ${item.year}` : `${t.year} ${item.year}`}</td>
                            <td className="py-2 text-end font-bold text-[#004A3D]">{item.rate}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
                    <h3 className="font-bold mb-4 flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-5 h-5" />
                      {t.vwSuspension}
                    </h3>
                    <p className="text-red-600 text-sm leading-relaxed">
                      {CUSTOMS_POLICIES.vwElectricSuspension.rule}
                      <br />
                      <span className="font-bold mt-2 block">تاريخ النفاذ: {CUSTOMS_POLICIES.vwElectricSuspension.effectiveDate}</span>
                    </p>
                  </div>

                  <div className="bg-[#004A3D]/5 p-8 rounded-3xl border border-[#004A3D]/10">
                    <h3 className="font-bold mb-4 flex items-center gap-2 text-[#004A3D]">
                      <Globe className="w-5 h-5" />
                      {t.ecommerceRules}
                    </h3>
                    <ul className="space-y-3 text-sm text-gray-600">
                      <li className="flex justify-between">
                        <span>إعفاء رسوم الخدمات (B2B):</span>
                        <span className="font-bold text-[#004A3D]">≤ {CUSTOMS_POLICIES.ecommerceExemptions.b2bServiceChargeLimit} AED</span>
                      </li>
                      <li className="flex justify-between">
                        <span>إعفاء الرسوم الجمركية (شخصي):</span>
                        <span className="font-bold text-[#004A3D]">≤ {CUSTOMS_POLICIES.ecommerceExemptions.personalDutyLimit} AED</span>
                      </li>
                      <li className="flex justify-between">
                        <span>إعفاء رسوم الخدمات (شخصي):</span>
                        <span className="font-bold text-[#004A3D]">≤ {CUSTOMS_POLICIES.ecommerceExemptions.personalServiceChargeLimit} AED</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          {activeView === 'iso' && (
            <motion.div 
              key="iso"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.isoProcedures}</h2>
                <p className="text-gray-500">{t.isoSub}</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {ISO_PROCEDURES.map((procedure) => (
                    <button
                      key={procedure.id}
                      onClick={() => setSelectedISOProcedure(procedure)}
                      className={cn(
                        "w-full text-start p-6 rounded-3xl border-2 transition-all",
                        selectedISOProcedure?.id === procedure.id 
                          ? "border-[#004A3D] bg-[#004A3D]/5" 
                          : "border-gray-100 bg-white hover:border-[#004A3D]/30"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#004A3D] bg-[#004A3D]/10 px-2 py-1 rounded-lg">
                          {procedure.id}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg leading-tight">
                        {lang === 'ar' ? procedure.titleAr : procedure.titleEn}
                      </h3>
                    </button>
                  ))}
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24 h-fit">
                  {selectedISOProcedure ? (
                    <>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-[#004A3D]/5 p-3 rounded-2xl">
                          <ClipboardCheck className="w-6 h-6 text-[#004A3D]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#004A3D]">{selectedISOProcedure.id}</span>
                          <h3 className="font-bold text-xl">
                            {lang === 'ar' ? selectedISOProcedure.titleAr : selectedISOProcedure.titleEn}
                          </h3>
                        </div>
                      </div>
                      
                      <div className="space-y-4 mb-8">
                        <h4 className="font-bold text-sm text-gray-400 uppercase tracking-wider">{t.procedure}</h4>
                        <ul className="space-y-3">
                          {(lang === 'ar' ? selectedISOProcedure.stepsAr : selectedISOProcedure.stepsEn).map((step, i) => (
                            <li key={i} className="flex gap-3 text-sm text-gray-700">
                              <div className="w-1.5 h-1.5 rounded-full bg-[#004A3D] mt-1.5 shrink-0" />
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => handleGenerateISOStory(selectedISOProcedure.id)}
                        disabled={isGeneratingISOStory}
                        className="w-full bg-[#004A3D] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-all disabled:opacity-50"
                      >
                        {isGeneratingISOStory ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                        {t.generateISOStory}
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-20 text-gray-400">
                      <ClipboardCheck className="w-16 h-16 mx-auto mb-4 opacity-10" />
                      <p>اختر إجراء أيزو لعرض خطواته وتوليد قصة منه</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'traveler' && (
            <motion.div 
              key="traveler"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.travelerGuide}</h2>
                <p className="text-gray-500 mb-6">{t.travelerGuideSub}</p>
                
                <div className="flex flex-wrap items-center gap-4 max-w-2xl">
                  <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder={lang === 'ar' ? 'ابحث في دليل المسافرين...' : 'Search traveler guide...'}
                      value={travelerSearchQuery}
                      onChange={(e) => {
                        setTravelerSearchQuery(e.target.value);
                        if (!e.target.value.trim()) setAiTravelerSearchResults(null);
                      }}
                      onKeyDown={(e) => e.key === 'Enter' && handleAISearchTraveler()}
                      className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-[#004A3D] outline-none shadow-sm transition-all"
                    />
                    <button
                      onClick={handleAISearchTraveler}
                      disabled={isAISearchingTraveler || !travelerSearchQuery.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#004A3D] text-white p-2 rounded-xl hover:bg-[#00362C] transition-all disabled:opacity-50"
                      title={t.aiSearch}
                    >
                      {isAISearchingTraveler ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                    </button>
                  </div>
                  <button
                    onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
                    className={cn(
                      "flex items-center gap-2 px-6 py-4 rounded-2xl font-bold transition-all border-2",
                      showOnlyFavorites 
                        ? "bg-red-50 border-red-200 text-red-600" 
                        : "bg-white border-gray-100 text-gray-600 hover:border-gray-200"
                    )}
                  >
                    <Heart className={cn("w-5 h-5", showOnlyFavorites && "fill-current")} />
                    {t.showFavorites}
                  </button>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {(() => {
                    const filtered = TRAVELER_GUIDE.filter(item => {
                      const query = travelerSearchQuery.toLowerCase();
                      
                      // If we have AI results, use them
                      if (aiTravelerSearchResults !== null && travelerSearchQuery.trim()) {
                        const isAiResult = aiTravelerSearchResults.includes(item.id);
                        if (showOnlyFavorites) {
                          return isAiResult && favoriteTravelerItems.includes(item.id);
                        }
                        return isAiResult;
                      }

                      const matchesSearch = (
                        item.categoryAr.toLowerCase().includes(query) ||
                        item.categoryEn.toLowerCase().includes(query) ||
                        item.contentAr.toLowerCase().includes(query) ||
                        item.contentEn.toLowerCase().includes(query)
                      );
                      
                      if (showOnlyFavorites) {
                        return matchesSearch && favoriteTravelerItems.includes(item.id);
                      }
                      return matchesSearch;
                    });

                    // If we have AI results, sort by the order returned by AI
                    if (aiTravelerSearchResults !== null && travelerSearchQuery.trim()) {
                      filtered.sort((a, b) => {
                        return aiTravelerSearchResults.indexOf(a.id) - aiTravelerSearchResults.indexOf(b.id);
                      });
                    }

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-10 bg-white rounded-3xl border border-dashed border-gray-200">
                          <p className="text-gray-500">{lang === 'ar' ? 'لا توجد نتائج تطابق بحثك' : 'No results match your search'}</p>
                        </div>
                      );
                    }

                    return filtered.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedTravelerItem(item)}
                        className={cn(
                          "w-full text-start p-6 rounded-3xl border-2 transition-all",
                          selectedTravelerItem?.id === item.id 
                            ? "border-[#004A3D] bg-[#004A3D]/5" 
                            : "border-gray-100 bg-white hover:border-[#004A3D]/30"
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#004A3D] bg-[#004A3D]/10 px-2 py-1 rounded-lg">
                            {lang === 'ar' ? item.categoryAr : item.categoryEn}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavoriteTravelerItem(item.id);
                            }}
                            className={cn(
                              "p-2 rounded-full transition-all",
                              favoriteTravelerItems.includes(item.id)
                                ? "bg-red-50 text-red-500"
                                : "text-gray-300 hover:bg-gray-100 hover:text-gray-400"
                            )}
                          >
                            <Heart className={cn("w-4 h-4", favoriteTravelerItems.includes(item.id) && "fill-current")} />
                          </button>
                        </div>
                        <h3 className="font-bold text-lg leading-tight">
                          {lang === 'ar' ? item.contentAr : item.contentEn}
                        </h3>
                      </button>
                    ));
                  })()}
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24 h-fit">
                  {selectedTravelerItem ? (
                    <>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-[#004A3D]/5 p-3 rounded-2xl">
                          <Plane className="w-6 h-6 text-[#004A3D]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#004A3D]">{lang === 'ar' ? selectedTravelerItem.categoryAr : selectedTravelerItem.categoryEn}</span>
                          <h3 className="font-bold text-xl">
                            {lang === 'ar' ? selectedTravelerItem.categoryAr : selectedTravelerItem.categoryEn}
                          </h3>
                        </div>
                      </div>
                      
                      <div className="p-6 bg-gray-50 rounded-2xl mb-8">
                        <p className="text-gray-700 leading-relaxed">
                          {lang === 'ar' ? selectedTravelerItem.contentAr : selectedTravelerItem.contentEn}
                        </p>
                      </div>

                      <button
                        onClick={() => handleGenerateTravelerStory(selectedTravelerItem.id)}
                        disabled={isGeneratingTravelerStory === selectedTravelerItem.id}
                        className="w-full bg-[#004A3D] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-all disabled:opacity-50"
                      >
                        {isGeneratingTravelerStory === selectedTravelerItem.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                        {t.generateTravelerStory}
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-20 text-gray-400">
                      <Plane className="w-16 h-16 mx-auto mb-4 opacity-10" />
                      <p>{lang === 'ar' ? 'اختر فئة من دليل المسافرين لعرض تفاصيلها وتوليد قصة منها' : 'Select a category from the traveler guide to view details and generate a story'}</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
          {activeView === 'law' && (
            <motion.div 
              key="law"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.unifiedLaw}</h2>
                <p className="text-gray-500 mb-6">{t.lawSub}</p>
                
                <div className="relative max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder={lang === 'ar' ? 'ابحث عن مادة أو موضوع...' : 'Search for article or topic...'}
                    value={lawSearchQuery}
                    onChange={(e) => setLawSearchQuery(e.target.value)}
                    className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-6 focus:ring-2 focus:ring-[#004A3D] outline-none shadow-sm transition-all"
                  />
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {(() => {
                    const filtered = GCC_LAW_ARTICLES.filter(article => 
                      article.id.includes(lawSearchQuery) ||
                      article.titleAr.includes(lawSearchQuery) ||
                      article.titleEn.toLowerCase().includes(lawSearchQuery.toLowerCase()) ||
                      article.contentAr.includes(lawSearchQuery) ||
                      article.contentEn.toLowerCase().includes(lawSearchQuery.toLowerCase())
                    );

                    if (filtered.length === 0) {
                      return (
                        <div className="text-center py-12 bg-white rounded-3xl border border-gray-100">
                          <Search className="w-12 h-12 mx-auto mb-4 text-gray-200" />
                          <p className="text-gray-500">{lang === 'ar' ? 'لا توجد نتائج تطابق بحثك' : 'No results match your search'}</p>
                        </div>
                      );
                    }

                    return filtered.map((article) => (
                      <button
                        key={article.id}
                        onClick={() => setSelectedLawArticle(article)}
                        className={cn(
                          "w-full text-start p-6 rounded-3xl border-2 transition-all",
                          selectedLawArticle?.id === article.id 
                            ? "border-[#004A3D] bg-[#004A3D]/5" 
                            : "border-gray-100 bg-white hover:border-[#004A3D]/30"
                        )}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#004A3D] bg-[#004A3D]/10 px-2 py-1 rounded-lg">
                            {t.article} {article.id}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg">
                          {lang === 'ar' ? article.titleAr : article.titleEn}
                        </h3>
                      </button>
                    ));
                  })()}
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24 h-fit">
                  {selectedLawArticle ? (
                    <>
                      <div className="flex items-center gap-3 mb-6">
                        <div className="bg-[#004A3D]/5 p-3 rounded-2xl">
                          <Scale className="w-6 h-6 text-[#004A3D]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#004A3D]">{t.article} {selectedLawArticle.id}</span>
                          <h3 className="font-bold text-xl">
                            {lang === 'ar' ? selectedLawArticle.titleAr : selectedLawArticle.titleEn}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                        {lang === 'ar' ? selectedLawArticle.contentAr : selectedLawArticle.contentEn}
                      </p>
                      <button
                        onClick={() => handleGenerateLawStory(selectedLawArticle.id)}
                        disabled={isGeneratingLawStory}
                        className="w-full bg-[#004A3D] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#00362C] transition-all disabled:opacity-50"
                      >
                        {isGeneratingLawStory ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                        {t.generateLawStory}
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-20 text-gray-400">
                      <Scale className="w-16 h-16 mx-auto mb-4 opacity-10" />
                      <p>اختر مادة قانونية لعرض تفاصيلها وتوليد قصة منها</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
          {activeView === 'library' && (
            <motion.div 
              key="library"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.customsLibrary}</h2>
                <p className="text-gray-500">{t.librarySub}</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { view: 'fees', icon: <Coins className="w-6 h-6" />, label: t.feesTitle, sub: t.feesSub, color: 'bg-amber-500' },
                  { view: 'law', icon: <Scale className="w-6 h-6" />, label: t.unifiedLaw, sub: t.lawSub, color: 'bg-blue-600' },
                  { view: 'policies', icon: <FileText className="w-6 h-6" />, label: t.policies, sub: t.policiesSub, color: 'bg-emerald-600' },
                  { view: 'policies', icon: <Car className="w-6 h-6" />, label: t.carDepreciation, sub: lang === 'ar' ? "جدول نسب استهلاك السيارات المستعملة." : "Used car depreciation rates table.", color: 'bg-slate-700' },
                  { view: 'iso', icon: <ClipboardCheck className="w-6 h-6" />, label: t.isoProcedures, sub: t.isoSub, color: 'bg-purple-600' },
                  { view: 'traveler', icon: <Plane className="w-6 h-6" />, label: t.travelerGuide, sub: t.travelerGuideSub, color: 'bg-sky-500' },
                  { view: 'tariff', icon: <BookOpen className="w-6 h-6" />, label: t.customsTariff, sub: t.tariffSub, color: 'bg-red-600' },
                  { view: 'conduct', icon: <ShieldCheck className="w-6 h-6" />, label: t.codeOfConduct, sub: t.conductSub, color: 'bg-indigo-600' },
                  { view: 'serviceGuide', icon: <Briefcase className="w-6 h-6" />, label: t.servicesGuide, sub: t.servicesGuideSub, color: 'bg-teal-600' },
                  { view: 'policyList', icon: <FileText className="w-6 h-6" />, label: t.customsPolicies, sub: t.policiesSub, color: 'bg-orange-600' },
                  { view: 'policyList', icon: <Scale className="w-6 h-6" />, label: t.disputeSettlement, sub: t.disputeSettlementSub, color: 'bg-cyan-600' },
                  { view: 'serviceGuide', icon: <Coins className="w-6 h-6" />, label: t.finePayment, sub: t.finePaymentSub, color: 'bg-rose-600' },
                  { view: 'conduct', icon: <ShieldCheck className="w-6 h-6" />, label: t.customerHappiness, sub: t.customerHappinessSub, color: 'bg-emerald-500' },
                  { view: 'customerGuide', icon: <BookOpen className="w-6 h-6" />, label: t.customerGuide, sub: t.customerGuideSub, color: 'bg-blue-800' },
                  { view: 'legalInquiry', icon: <Scale className="w-6 h-6" />, label: t.legalInquiryTitle, sub: t.legalInquirySub, color: 'bg-amber-600' },
                  { view: 'faq', icon: <HelpCircle className="w-6 h-6" />, label: t.faqTitle, sub: t.faqSub, color: 'bg-pink-600' }
                ].map((item) => (
                  <motion.button 
                    key={item.view}
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveView(item.view as View)} 
                    className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 hover:border-[#004A3D] hover:shadow-xl transition-all group text-start flex flex-col h-full"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg", item.color)}>
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-[#004A3D] transition-colors">{item.label}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{item.sub}</p>
                    <div className="mt-auto pt-6 flex items-center gap-2 text-[#004A3D] font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {t.viewDetails}
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'fees' && (
            <motion.div 
              key="fees"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.feesTitle}</h2>
                <p className="text-gray-500">{t.feesSub}</p>
              </header>

              <div className="grid grid-cols-1 gap-4">
                {CUSTOMS_FEES.map((fee) => (
                  <div key={fee.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-[#004A3D]/5 p-4 rounded-2xl">
                        <Coins className="w-8 h-8 text-[#004A3D]" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-tight mb-1">
                          {lang === 'ar' ? fee.serviceAr : fee.serviceEn}
                        </h3>
                        <p className="text-xs text-gray-400">ID: {fee.id}</p>
                      </div>
                    </div>
                    <div className="bg-[#D4AF37]/10 px-6 py-3 rounded-2xl flex flex-col items-center min-w-[140px]">
                      <span className="text-2xl font-black text-[#8B7500]">{fee.value}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#8B7500]">{t.aed}</span>
                    </div>
                    <button
                      onClick={() => handleGenerateFeeStory(fee.id)}
                      disabled={isGeneratingFeeStory === fee.id}
                      className="bg-[#004A3D] text-white p-4 rounded-2xl hover:bg-[#00362C] transition-all disabled:opacity-50"
                      title={t.generateFeeStory}
                    >
                      {isGeneratingFeeStory === fee.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-[#004A3D] text-white p-10 rounded-3xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">{lang === 'ar' ? "هل تعلم؟" : "Did you know?"}</h3>
                  <p className="text-white/80 leading-relaxed max-w-2xl">
                    {lang === 'ar' 
                      ? "الرسوم الجمركية هي أداة لحماية الاقتصاد الوطني وحقوق الملكية الفكرية. الالتزام بدفع الرسوم الصحيحة يساهم في تسريع عملية التخليص الجمركي وتجنب الغرامات القانونية."
                      : "Customs duties are a tool to protect the national economy and intellectual property rights. Commitment to paying the correct fees contributes to accelerating the customs clearance process and avoiding legal fines."}
                  </p>
                </div>
                <ShieldCheck className="absolute -bottom-10 -right-10 w-64 h-64 text-white/5" />
              </div>
            </motion.div>
          )}

          {activeView === 'tariff' && (
            <motion.div 
              key="tariff"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.customsTariff}</h2>
                <p className="text-gray-500">{t.tariffSub}</p>
              </header>

              <div className="grid grid-cols-1 gap-4">
                {CUSTOMS_TARIFF.map((chapter) => (
                  <div key={chapter.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-red-600/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-red-50 p-4 rounded-2xl group-hover:bg-red-100 transition-all">
                        <BookOpen className="w-8 h-8 text-red-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-red-50 text-red-600 rounded-full uppercase tracking-widest">
                            Section {chapter.section}
                          </span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            Chapter {chapter.id}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg leading-tight">
                          {lang === 'ar' ? chapter.titleAr : chapter.titleEn}
                        </h3>
                      </div>
                    </div>
                    <button
                      onClick={() => handleGenerateTariffStory(chapter.id)}
                      disabled={isGeneratingTariffStory === chapter.id}
                      className="bg-red-600 text-white p-4 rounded-2xl hover:bg-red-700 transition-all disabled:opacity-50 flex items-center gap-2 font-bold"
                    >
                      {isGeneratingTariffStory === chapter.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                      <span className="hidden md:inline text-sm">{t.generateTariffStory}</span>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'conduct' && (
            <motion.div 
              key="conduct"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{t.codeOfConduct}</h2>
                  <p className="text-gray-500">{t.conductSub}</p>
                </div>
                <button
                  onClick={() => {
                    // Generate stories for Integrity, Honesty, and Objectivity
                    ['1', '2', '3'].forEach(id => handleGenerateConductStory(id));
                  }}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                >
                  <Brain className="w-5 h-5" />
                  {lang === 'ar' ? 'توليد قصص المبادئ الأساسية' : 'Generate Core Principles Stories'}
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CODE_OF_CONDUCT.map((principle) => (
                  <div key={principle.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between group hover:border-indigo-600/30 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-indigo-50 p-4 rounded-2xl group-hover:bg-indigo-100 transition-all">
                          <ShieldCheck className="w-8 h-8 text-indigo-600" />
                        </div>
                        <span className="text-4xl font-black text-indigo-600/10 group-hover:text-indigo-600/20 transition-colors">
                          0{principle.id}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-indigo-600 transition-colors">
                        {lang === 'ar' ? principle.titleAr : principle.titleEn}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-8">
                        {lang === 'ar' ? principle.descriptionAr : principle.descriptionEn}
                      </p>
                    </div>
                    <button
                      onClick={() => handleGenerateConductStory(principle.id)}
                      disabled={isGeneratingConductStory === principle.id}
                      className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all disabled:opacity-50"
                    >
                      {isGeneratingConductStory === principle.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                      {t.generateConductStory}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'serviceGuide' && (
            <motion.div 
              key="serviceGuide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.servicesGuide}</h2>
                <p className="text-gray-500">{t.servicesGuideSub}</p>
              </header>

              <div className="grid grid-cols-1 gap-6">
                {SERVICES_GUIDE.map((service) => (
                  <div key={service.id} className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col md:flex-row items-start gap-8 group hover:border-teal-600/30 transition-all">
                    <div className="bg-teal-50 p-6 rounded-3xl group-hover:bg-teal-100 transition-all shrink-0">
                      <Briefcase className="w-10 h-10 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold px-3 py-1 bg-teal-50 text-teal-600 rounded-full uppercase tracking-widest">
                          {lang === 'ar' ? service.categoryAr : service.categoryEn}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-teal-600 transition-colors">
                        {lang === 'ar' ? service.titleAr : service.titleEn}
                      </h3>
                      <p className="text-gray-600 leading-relaxed max-w-2xl">
                        {lang === 'ar' ? service.descriptionAr : service.descriptionEn}
                      </p>
                    </div>
                    <div className="flex flex-col gap-3 shrink-0">
                      <button
                        onClick={() => handleGenerateServiceStory(service.id)}
                        disabled={isGeneratingServiceStory === service.id}
                        className="bg-teal-600 text-white p-6 rounded-3xl hover:bg-teal-700 transition-all disabled:opacity-50"
                        title={t.generateServiceStory}
                      >
                        {isGeneratingServiceStory === service.id ? <Loader2 className="w-6 h-6 animate-spin" /> : <Brain className="w-6 h-6" />}
                      </button>
                      <button
                        onClick={() => {
                          const story = PRESET_STORIES.find(s => s.id === `service-${service.id}`);
                          if (story) {
                            setGeneratedStory(story);
                            setActiveView('generator');
                          }
                        }}
                        className="bg-teal-50 text-teal-600 p-6 rounded-3xl hover:bg-teal-100 transition-all"
                        title={lang === 'ar' ? 'عرض قصة ميدانية' : 'View field story'}
                      >
                        <Play className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'policyList' && (
            <motion.div 
              key="policyList"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.customsPolicies}</h2>
                <p className="text-gray-500">{t.policiesSub}</p>
              </header>

              <div className="grid grid-cols-1 gap-4">
                {CUSTOMS_POLICIES_LIST.map((policy) => (
                  <div key={policy.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-orange-600/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-orange-50 p-4 rounded-2xl group-hover:bg-orange-100 transition-all">
                        <FileText className="w-8 h-8 text-orange-600" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                          Policy #{policy.id}
                        </span>
                        <h3 className="font-bold text-lg leading-tight">
                          {lang === 'ar' ? policy.titleAr : policy.titleEn}
                        </h3>
                      </div>
                    </div>
                    <button
                      onClick={() => handleGeneratePolicyStory(policy.id)}
                      disabled={isGeneratingPolicyStory === policy.id}
                      className="bg-orange-600 text-white p-4 rounded-2xl hover:bg-orange-700 transition-all disabled:opacity-50 flex items-center gap-2 font-bold"
                    >
                      {isGeneratingPolicyStory === policy.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                      <span className="hidden md:inline text-sm">{t.generatePolicyStory}</span>
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'customerGuide' && (
            <motion.div 
              key="customerGuide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.customerGuide}</h2>
                <p className="text-gray-500">{t.customerGuideSub}</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CUSTOMER_GUIDE_LIST.map((section) => (
                  <div key={section.id} className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex flex-col justify-between group hover:border-blue-800/30 transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="bg-blue-50 p-4 rounded-2xl group-hover:bg-blue-100 transition-all">
                          <BookOpen className="w-8 h-8 text-blue-800" />
                        </div>
                        <span className="text-4xl font-black text-blue-800/10 group-hover:text-blue-800/20 transition-colors">
                          {section.id.padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-4 group-hover:text-blue-800 transition-colors">
                        {lang === 'ar' ? section.titleAr : section.titleEn}
                      </h3>
                    </div>
                    <button
                      onClick={() => handleGenerateGuideStory(section.id)}
                      disabled={isGeneratingGuideStory === section.id}
                      className="w-full bg-blue-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-900 transition-all disabled:opacity-50"
                    >
                      {isGeneratingGuideStory === section.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Brain className="w-5 h-5" />}
                      {t.generateGuideStory}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'entryPermit' && (
            <motion.div key="entryPermit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-20">
              <Shield className="w-20 h-20 text-blue-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">{lang === 'ar' ? 'طلب تصريح دخول' : 'Entry Permit Request'}</h2>
              <p className="text-gray-500 mb-8">{lang === 'ar' ? 'هذه الخدمة تتيح لك تقديم طلبات تصاريح الدخول للمناطق الجمركية إلكترونياً.' : 'This service allows you to submit entry permit requests for customs areas electronically.'}</p>
              <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 text-blue-700 font-bold">
                {lang === 'ar' ? 'الخدمة مفعلة وجاري ربطها بنظام التصاريح المركزي.' : 'Service activated and being linked to the central permit system.'}
              </div>
            </motion.div>
          )}

          {activeView === 'disclosure' && (
            <motion.div key="disclosure" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-20">
              <FileText className="w-20 h-20 text-[#004A3D] mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">{lang === 'ar' ? 'نظام الإفصاح المبكر' : 'Early Disclosure System'}</h2>
              <p className="text-gray-500 mb-8">{lang === 'ar' ? 'مراجعة وتدقيق بيانات الإفصاح عن المبالغ النقدية والمعادن الثمينة.' : 'Review and audit disclosure data for cash and precious metals.'}</p>
              <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 text-emerald-700 font-bold">
                {lang === 'ar' ? 'نظام الإفصاح متصل بقاعدة بيانات المسافرين.' : 'Disclosure system connected to traveler database.'}
              </div>
            </motion.div>
          )}

          {activeView === 'legalInquiry' && (
            <motion.div 
              key="legalInquiry" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-10 text-center">
                <div className="inline-flex p-4 bg-amber-50 rounded-2xl mb-6">
                  <Scale className="w-12 h-12 text-[#D4AF37]" />
                </div>
                <h2 className="text-3xl font-bold mb-2">{t.legalInquiryTitle}</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">{t.legalInquirySub}</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  {!inquirySubmitted ? (
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                      <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          {t.legalInquirySmart}
                        </label>
                        <textarea
                          value={legalInquiryText}
                          onChange={(e) => setLegalInquiryText(e.target.value)}
                          placeholder={t.legalInquiryPlaceholder}
                          className="w-full h-48 bg-gray-50 border border-gray-100 rounded-2xl p-6 focus:ring-2 focus:ring-[#004A3D] outline-none transition-all resize-none"
                        />
                      </div>

                      <div className="mb-8">
                        <label className="block text-sm font-bold text-gray-700 mb-4">
                          {t.uploadDocuments}
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                          {uploadedFiles.map((file, idx) => (
                            <div key={idx} className="relative group aspect-square bg-gray-50 rounded-2xl border border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
                              <FileText className="w-8 h-8 text-gray-300" />
                              <button 
                                onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== idx))}
                                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-3 h-3" />
                              </button>
                              <span className="absolute bottom-2 left-2 right-2 text-[10px] text-gray-400 truncate text-center">Document {idx + 1}</span>
                            </div>
                          ))}
                          <button 
                            onClick={() => setUploadedFiles(prev => [...prev, `doc_${Date.now()}`])}
                            className="aspect-square bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 hover:border-[#004A3D] hover:bg-[#004A3D]/5 transition-all group"
                          >
                            <Upload className="w-6 h-6 text-gray-300 group-hover:text-[#004A3D]" />
                            <span className="text-[10px] font-bold text-gray-400 group-hover:text-[#004A3D]">{t.uploadDocuments}</span>
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (!legalInquiryText.trim()) return;
                          setIsSubmittingInquiry(true);
                          setTimeout(() => {
                            setIsSubmittingInquiry(false);
                            setInquirySubmitted(true);
                            setLegalInquiryText('');
                            setUploadedFiles([]);
                          }, 2000);
                        }}
                        disabled={isSubmittingInquiry || !legalInquiryText.trim()}
                        className="w-full bg-[#004A3D] text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#00362C] transition-all disabled:opacity-50 shadow-lg shadow-[#004A3D]/20"
                      >
                        {isSubmittingInquiry ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                        {t.submitInquiry}
                      </button>
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-emerald-50 p-12 rounded-[40px] border border-emerald-100 text-center"
                    >
                      <div className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-emerald-900 mb-4">{t.inquirySuccess}</h3>
                      <button 
                        onClick={() => setInquirySubmitted(false)}
                        className="text-emerald-700 font-bold hover:underline"
                      >
                        إرسال استفسار آخر
                      </button>
                    </motion.div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
                    <h3 className="font-bold text-amber-900 mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      لماذا تستخدم هذه الخدمة؟
                    </h3>
                    <ul className="space-y-4 text-sm text-amber-800/80">
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        الحصول على تفسير دقيق لمواد القانون الجمركي الموحد.
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        تجنب الأخطاء الإجرائية في المنافذ الجمركية.
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        توثيق الاستفسارات القانونية للرجوع إليها مستقبلاً.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="font-bold mb-4">إحصائيات الاستفسارات</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">استفسارات قيد المراجعة</span>
                        <span className="font-bold text-[#004A3D]">12</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">تم الرد عليها</span>
                        <span className="font-bold text-[#004A3D]">145</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">متوسط وقت الرد</span>
                        <span className="font-bold text-[#004A3D]">24 ساعة</span>
                      </div>
                    </div>
                    <button className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all border border-gray-200">
                      <FileText className="w-4 h-4" />
                      تحميل دليل الاستفسارات
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeView === 'fieldReports' && (
            <motion.div key="fieldReports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto text-center py-20">
              <AlertTriangle className="w-20 h-20 text-red-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">{lang === 'ar' ? 'بلاغات الميدان' : 'Field Reports'}</h2>
              <p className="text-gray-500 mb-8">{lang === 'ar' ? 'رفع تقارير فورية عن الحالات المشتبه بها أو المخالفات المرصودة.' : 'Submit immediate reports on suspicious cases or observed violations.'}</p>
              <div className="bg-red-50 p-8 rounded-3xl border border-red-100 text-red-700 font-bold">
                {lang === 'ar' ? 'نظام البلاغات مفعل ومرتبط بغرفة العمليات.' : 'Reporting system activated and linked to the operations room.'}
              </div>
            </motion.div>
          )}

          {activeView === 'faq' && (
            <motion.div 
              key="faq"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.faqTitle}</h2>
                <p className="text-gray-500">{t.faqSub}</p>
              </header>
              
              <div className="space-y-4">
                {[
                  { q: t.faqQuestion1, a: t.faqAnswer1 },
                  { q: t.faqQuestion2, a: t.faqAnswer2 },
                  { q: t.faqQuestion3, a: t.faqAnswer3 }
                ].map((item, index) => (
                  <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h4 className="font-bold text-[#004A3D] mb-2 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5" />
                      {item.q}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'analytics' && (
            <motion.div 
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto"
            >
              <header className="mb-10">
                <h2 className="text-3xl font-bold mb-2">{t.analyticsTitle}</h2>
                <p className="text-gray-500">{t.analyticsSub}</p>
              </header>

              <div className="grid grid-cols-1 gap-8">
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-8">{lang === 'ar' ? "اتجاهات المخاطر" : "Risk Trends"}</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={[
                        { name: 'W1', risk: 40 }, { name: 'W2', risk: 30 }, { name: 'W3', risk: 65 },
                        { name: 'W4', risk: 45 }, { name: 'W5', risk: 90 }, { name: 'W6', risk: 70 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                        <Line type="monotone" dataKey="risk" stroke="#004A3D" strokeWidth={4} dot={{ r: 6, fill: '#004A3D', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      {t.commonErrors}
                    </h3>
                    <div className="space-y-4">
                      <ErrorStat label="تصنيف HS Code خاطئ" percentage={45} color="bg-red-500" />
                      <ErrorStat label="نقص في مستندات المنشأ" percentage={30} color="bg-amber-500" />
                      <ErrorStat label="فرق في أوزان الشحنات" percentage={15} color="bg-blue-500" />
                      <ErrorStat label="أخطاء في محاضر الضبط" percentage={10} color="bg-gray-400" />
                    </div>
                  </div>

                  <div className="bg-[#004A3D] text-white p-8 rounded-3xl shadow-xl">
                    <h3 className="font-bold mb-6 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                      {t.recommendations}
                    </h3>
                    <ul className="space-y-4 text-sm text-white/80">
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                        تفعيل التدقيق المزدوج على شحنات الإلكترونيات القادمة من مناطق حرة.
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                        تحديث قاعدة بيانات المخلصين الجمركيين ذوي سجل المخالفات المتكرر.
                      </li>
                      <li className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                        إلزامية إرفاق صور عالية الدقة في جميع محاضر الضبط الإلكترونية.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Story Modal */}
      <AnimatePresence>
        {selectedStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStory(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-white z-10">
                <h3 className="text-xl font-bold">{selectedStory.title}</h3>
                <button 
                  onClick={() => setSelectedStory(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="overflow-y-auto p-8">
                <StoryDetailView 
                  story={selectedStory} 
                  onSpeak={handleSpeak} 
                  isSpeaking={isSpeaking} 
                  isAudioLoading={isAudioLoading}
                  translations={t}
                  isPaused={isPaused}
                  audioProgress={audioProgress}
                  audioDuration={audioDuration}
                  audioCurrentTime={audioCurrentTime}
                  onTogglePause={handleTogglePause}
                  onStop={handleStop}
                  onSeek={handleSeek}
                  onGenerateVideo={handleGenerateVideo}
                  isGeneratingVideo={isGeneratingVideo}
                  videoUrl={videoUrl}
                  videoLoadingMessage={videoLoadingMessage}
                  user={user}
                  onLogin={handleLogin}
                  lang={lang}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
    </ErrorBoundary>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group w-full",
        active 
          ? "bg-white text-[#004A3D] shadow-lg" 
          : "text-white/60 hover:text-white hover:bg-white/5"
      )}
    >
      <span className={cn("transition-transform group-hover:scale-110", active ? "text-[#004A3D]" : "text-white/40")}>
        {icon}
      </span>
      <span className="font-medium whitespace-nowrap">{label}</span>
    </button>
  );
}

function StoryCard({ story, onClick, viewDetailsLabel, videoStoriesLabel }: { story: JamrookStory, onClick: () => void, viewDetailsLabel: string, videoStoriesLabel: string }) {
  const riskColors = {
    Low: 'bg-blue-100 text-blue-700',
    Medium: 'bg-amber-100 text-amber-700',
    High: 'bg-orange-100 text-orange-700',
    Critical: 'bg-red-100 text-red-700',
  };

  return (
    <motion.button 
      whileHover={{ y: -5 }}
      onClick={onClick}
      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-4 text-start group transition-all hover:shadow-md"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <span className={cn("text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider", riskColors[story.riskLevel])}>
            {story.riskLevel}
          </span>
          {story.category && (
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-gray-100 text-gray-600 uppercase tracking-wider">
              {story.category}
            </span>
          )}
          {story.videoUrl && (
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-amber-100 text-amber-700 uppercase tracking-wider flex items-center gap-1">
              <Film className="w-3 h-3" />
              {videoStoriesLabel}
            </span>
          )}
        </div>
        <div className="bg-[#004A3D]/5 p-2 rounded-xl group-hover:bg-[#004A3D] group-hover:text-white transition-colors">
          <Play className="w-4 h-4 fill-current" />
        </div>
      </div>
      <h3 className="text-lg font-bold group-hover:text-[#004A3D] transition-colors">{story.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{story.scenario}</p>
      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center gap-2 text-[#004A3D] font-semibold text-sm">
        <span>{viewDetailsLabel}</span>
        <ChevronRight className="w-4 h-4 rtl:rotate-180" />
      </div>
    </motion.button>
  );
}

function StoryDetailView({ 
  story, 
  onSpeak, 
  isSpeaking, 
  isAudioLoading, 
  translations,
  isPaused,
  audioProgress,
  audioDuration,
  audioCurrentTime,
  onTogglePause,
  onStop,
  onSeek,
  onGenerateVideo,
  isGeneratingVideo,
  videoUrl,
  videoLoadingMessage,
  user,
  onLogin,
  lang
}: { 
  story: JamrookStory, 
  onSpeak: (text: string) => void, 
  isSpeaking: boolean, 
  isAudioLoading: boolean, 
  translations: any,
  isPaused: boolean,
  audioProgress: number,
  audioDuration: number,
  audioCurrentTime: number,
  onTogglePause: () => void,
  onStop: () => void,
  onSeek: (time: number) => void,
  onGenerateVideo: (story: JamrookStory) => void,
  isGeneratingVideo: boolean,
  videoUrl: string | null,
  videoLoadingMessage: string,
  user: FirebaseUser | null,
  onLogin: () => void,
  lang: string
}) {
  const t = translations;
  const effectiveVideoUrl = videoUrl || story.videoUrl;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#004A3D] p-3 rounded-2xl">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div>
            <h4 className="font-bold text-xl">{story.title}</h4>
            <p className="text-sm text-gray-500">{t.fieldScenario}</p>
          </div>
        </div>
        
        <div className="flex flex-col gap-3 min-w-[240px]">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onSpeak(`${story.scenario}. ${t.problem}: ${story.problem}. ${t.analysis}: ${story.analysis}`)}
              disabled={isAudioLoading}
              className={cn(
                "p-3 rounded-xl transition-all flex items-center gap-2 font-bold flex-1 justify-center",
                isSpeaking ? "bg-red-50 text-red-600" : "bg-[#004A3D] text-white hover:bg-[#004A3D]/90",
                isAudioLoading && "opacity-50 cursor-not-allowed"
              )}
            >
              {isAudioLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isSpeaking ? (
                <X className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
              {isAudioLoading ? "..." : isSpeaking ? t.stop : t.speakBtn}
            </button>

            {isSpeaking && (
              <>
                <button 
                  onClick={onTogglePause}
                  className="p-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                >
                  {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => onSeek(0)}
                  className="p-3 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <button 
            onClick={() => onGenerateVideo(story)}
            disabled={isGeneratingVideo}
            className={cn(
              "p-3 rounded-xl transition-all flex items-center gap-2 font-bold justify-center",
              videoUrl ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-[#D4AF37] text-[#004A3D] hover:bg-[#D4AF37]/90",
              isGeneratingVideo && "opacity-50 cursor-not-allowed"
            )}
          >
            {isGeneratingVideo ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Film className="w-5 h-5" />
            )}
            {isGeneratingVideo ? "..." : videoUrl ? (translations.videoGenerated || "Video Ready") : (translations.generateVideo || "Generate Video")}
          </button>

          {isSpeaking && (
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>{formatTime(audioCurrentTime)}</span>
                <span>{formatTime(audioDuration)}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max={audioDuration || 100} 
                value={audioCurrentTime} 
                onChange={(e) => onSeek(parseFloat(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#004A3D]"
              />
            </div>
          )}
        </div>
      </div>

      <section className="bg-gray-50 p-6 rounded-2xl">
        <h5 className="font-bold mb-3 flex items-center gap-2 text-[#004A3D]">
          <Play className="w-4 h-4 fill-current" />
          {t.scenario}
        </h5>
        <p className="text-gray-700 leading-relaxed mb-6">{story.scenario}</p>

        {isGeneratingVideo && (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-200 flex flex-col items-center justify-center gap-4">
            <Loader2 className="w-12 h-12 text-[#004A3D] animate-spin" />
            <p className="text-gray-500 font-medium animate-pulse">{videoLoadingMessage}</p>
          </div>
        )}

        {effectiveVideoUrl && !isGeneratingVideo && (
          <div className="relative rounded-2xl overflow-hidden shadow-lg bg-black aspect-video mb-6">
            <video 
              src={effectiveVideoUrl} 
              controls 
              className="w-full h-full object-contain"
              poster={`https://picsum.photos/seed/${story.id}/800/450`}
            />
            <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
              {t.videoGenerated}
            </div>
          </div>
        )}

        {!effectiveVideoUrl && !isGeneratingVideo && (
          <div className="mb-6">
            <button 
              onClick={() => onGenerateVideo(story)}
              className="w-full bg-amber-50 text-amber-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-amber-100 transition-all border-2 border-dashed border-amber-200"
            >
              <Film className="w-5 h-5" />
              {t.generateVideo}
            </button>
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <h5 className="font-bold mb-3 flex items-center gap-2 text-red-600">
            <AlertTriangle className="w-4 h-4" />
            {t.problem}
          </h5>
          <p className="text-sm text-gray-600 leading-relaxed">{story.problem}</p>
        </section>
        <section>
          <h5 className="font-bold mb-3 flex items-center gap-2 text-blue-600">
            <Brain className="w-4 h-4" />
            {t.analysis}
          </h5>
          <p className="text-sm text-gray-600 leading-relaxed">{story.analysis}</p>
        </section>
      </div>

      <section className="border-2 border-[#004A3D]/10 p-6 rounded-3xl">
        <h5 className="font-bold mb-4 flex items-center gap-2 text-[#004A3D]">
          <CheckCircle2 className="w-5 h-5" />
          {t.correctProcedure}
        </h5>
        <ul className="space-y-3">
          {story.correctProcedure.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-700">
              <span className="w-6 h-6 rounded-full bg-[#004A3D] text-white flex items-center justify-center shrink-0 text-[10px] font-bold">{i + 1}</span>
              {step}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#D4AF37]/10 p-6 rounded-2xl border-r-4 border-[#D4AF37]">
        <h5 className="font-bold mb-2 text-[#8B7500]">📌 {t.lesson}</h5>
        <p className="text-lg font-medium text-[#8B7500]">{story.lesson}</p>
      </section>

      <CommentsSection 
        storyId={story.id} 
        user={user} 
        onLogin={onLogin} 
        translations={t} 
        lang={lang}
      />
    </div>
  );
}

function CommentsSection({ 
  storyId, 
  user, 
  onLogin, 
  translations,
  lang
}: { 
  storyId: string, 
  user: FirebaseUser | null, 
  onLogin: () => void, 
  translations: any,
  lang: string
}) {
  const [comments, setComments] = useState<CommentType[]>([]);
  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = translations;

  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('storyId', '==', storyId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CommentType[];
      setComments(docs);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'comments');
    });

    return () => unsubscribe();
  }, [storyId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'comments'), {
        storyId,
        userId: user.uid,
        userName: user.displayName || 'Anonymous',
        content: newComment.trim(),
        rating: rating > 0 ? rating : null,
        createdAt: serverTimestamp()
      });
      setNewComment('');
      setRating(0);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'comments');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!window.confirm(t.deleteComment + "?")) return;
    try {
      await deleteDoc(doc(db, 'comments', commentId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'comments');
    }
  };

  return (
    <div className="mt-8 border-t pt-8">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="w-6 h-6 text-[#004A3D]" />
        <h4 className="font-bold text-xl">{t.comments}</h4>
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-8 bg-gray-50 p-6 rounded-2xl">
          <div className="mb-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">{t.rating} ({t.feedback})</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star 
                    className={cn(
                      "w-6 h-6",
                      star <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300"
                    )} 
                  />
                </button>
              ))}
            </div>
          </div>
          
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t.commentPlaceholder}
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#004A3D] outline-none transition-all mb-4 min-h-[100px]"
            maxLength={500}
          />
          
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="bg-[#004A3D] text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-[#00362C] transition-all disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              {t.submitComment}
            </button>
          </div>
        </form>
      ) : (
        <div className="mb-8 bg-amber-50 p-6 rounded-2xl border border-amber-100 text-center">
          <p className="text-amber-800 mb-4 font-medium">{t.loginToComment}</p>
          <button
            onClick={onLogin}
            className="bg-[#004A3D] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#00362C] transition-all shadow-md"
          >
            {lang === 'ar' ? 'تسجيل الدخول باستخدام جوجل' : 'Login with Google'}
          </button>
        </div>
      )}

      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-center text-gray-400 py-8">{t.noComments}</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100">
              <div className="bg-[#004A3D]/10 p-3 rounded-full h-fit">
                <UserIcon className="w-5 h-5 text-[#004A3D]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-bold text-[#004A3D]">{comment.userName}</h5>
                  <div className="flex items-center gap-4">
                    {comment.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-bold text-amber-600">{comment.rating}</span>
                      </div>
                    )}
                    <span className="text-[10px] text-gray-400">
                      {comment.createdAt?.toDate().toLocaleDateString()}
                    </span>
                    {(user?.uid === comment.userId) && (
                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="text-red-400 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: any }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let errorMessage = "Something went wrong.";
      try {
        const parsed = JSON.parse(this.state.error.message);
        if (parsed.error) errorMessage = parsed.error;
      } catch (e) {
        errorMessage = this.state.error.message || errorMessage;
      }

      return (
        <div className="p-8 bg-red-50 border border-red-200 rounded-3xl text-center m-4">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-red-800 mb-2">Application Error</h2>
          <p className="text-red-600 mb-6">{errorMessage}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition-all"
          >
            Reload Application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function ErrorStat({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between text-sm font-medium">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}
