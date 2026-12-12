import React, { useState } from 'react';
import { 
  Briefcase, 
  Cpu, 
  Database, 
  GraduationCap, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Download, 
  Send, 
  Bot, 
  User, 
  CheckCircle2, 
  Globe, 
  Layers, 
  BookOpen, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  BarChart3, 
  Smartphone,
  ExternalLink,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'edubridge' | 'experience' | 'skills' | 'ai-chat' | 'contact'>('overview');
  
  // AI Chat state
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'assistant', text: "Hello! I'm Ejaz Mehboob's AI portfolio assistant. Feel free to ask me anything about Ejaz's 27 years in telecom BSS, his data science expertise, his leadership across 6 countries, or his flagship EduBridge learning platform (helpandeducate.com)!" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // EduBridge active tab
  const [eduTab, setEduTab] = useState<'student' | 'parent' | 'teacher' | 'elearner'>('student');

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', company: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isChatLoading) return;

    const userText = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsChatLoading(true);

    try {
      const firstUserIndex = chatMessages.findIndex(m => m.role === 'user');
      const historyPayload = (firstUserIndex === -1 ? [] : chatMessages.slice(firstUserIndex)).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, history: historyPayload })
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        setChatMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'assistant', text: data.error || "I'm sorry, I couldn't reach the AI service right now. Please feel free to email Ejaz directly at cemehboob@gmail.com." }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', text: "Connection error. You can reach Ejaz directly via phone at +973 3778 4334 or email at cemehboob@gmail.com." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email) return;
    setContactSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-600 selection:text-white">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-600 flex items-center justify-center font-bold text-white text-xl shadow-md shadow-teal-600/20">
              EM
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight block text-slate-900">Ejaz Mehboob</span>
              <span className="text-xs text-teal-700 font-semibold">Data Science & Telecom BSS Expert</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'edubridge', label: 'Flagship: EduBridge' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills & Certs' },
              { id: 'ai-chat', label: 'AI CV Assistant' },
              { id: 'contact', label: 'Contact' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-3">
            <a
              href="/assets/aistudio/Ejaz_Mehboob_CV_DataScience_Oct2026_a5bf03a1.pdf"
              download="Ejaz_Mehboob_CV.pdf"
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-medium text-sm hover:from-teal-700 hover:to-cyan-700 shadow-sm transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'edubridge', label: 'Flagship: EduBridge' },
              { id: 'experience', label: 'Experience' },
              { id: 'skills', label: 'Skills & Certs' },
              { id: 'ai-chat', label: 'AI CV Assistant' },
              { id: 'contact', label: 'Contact' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium ${
                  activeTab === tab.id ? 'bg-teal-600 text-white font-semibold' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
            <div className="pt-2">
              <a
                href="/assets/aistudio/Ejaz_Mehboob_CV_DataScience_Oct2026_a5bf03a1.pdf"
                download="Ejaz_Mehboob_CV.pdf"
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-xl bg-teal-600 text-white font-medium shadow"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-16">
            {/* Hero Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 lg:p-16 shadow-sm">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-teal-100/60 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-1/3 -mb-12 w-80 h-80 bg-cyan-100/60 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 max-w-3xl space-y-6">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                  <span>27 Years of IT & Telecom Leadership • Open to Relocation (Europe & Canada)</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Data Science & Analytics Professional | <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">Telecom BSS & GenAI Expert</span>
                </h1>

                <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                  Data-focused IT professional with 27 years of experience (20 in telecommunications) designing and delivering data-intensive Business Support Systems (billing, CRM, contact centre, BI, and ETL) for mobile operators across Asia, the Middle East, and Africa. Recently trained as a Generative AI Application Developer and creator of the multidisciplinary learning platform EduBridge.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('edubridge')}
                    className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold hover:from-teal-700 hover:to-cyan-700 shadow-md shadow-teal-600/20 transition-all"
                  >
                    <span>View Flagship EduBridge</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setActiveTab('ai-chat')}
                    className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold border border-slate-200 transition-all"
                  >
                    <Bot className="w-5 h-5 text-teal-600" />
                    <span>Ask AI About My CV</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('contact')}
                    className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold border border-slate-200 transition-all shadow-2xs"
                  >
                    <Mail className="w-5 h-5 text-slate-500" />
                    <span>Get in Touch</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
                  <div className="space-y-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">27+</span>
                    <p className="text-xs text-slate-500 font-medium">Years Total IT Experience</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-teal-600">20</span>
                    <p className="text-xs text-slate-500 font-medium">Years in Telecom BSS</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-cyan-600">8</span>
                    <p className="text-xs text-slate-500 font-medium">Telecom Operators Led</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">GenAI</span>
                    <p className="text-xs text-slate-500 font-medium">Certified Developer</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div 
                onClick={() => setActiveTab('edubridge')}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 mb-4 group-hover:scale-110 transition-transform">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Flagship App: EduBridge</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Multidisciplinary digital learning platform for 5 age cohorts featuring AI STEM tutors, IELTS/TOEFL exam prep, 12-language voice synthesis, and 4 role-based portals.
                  </p>
                </div>
                <div className="flex items-center text-teal-700 text-sm font-semibold space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore EduBridge</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('experience')}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 mb-4 group-hover:scale-110 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Telecom BSS & Leadership</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    PM / AMS Manager at Zain Bahrain (6 Pence / Ericsson & Mobitel / Huawei) and Solution Architect at Huawei across 8 telecom operators in 6 countries.
                  </p>
                </div>
                <div className="flex items-center text-cyan-700 text-sm font-semibold space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>View Career Timeline</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              <div 
                onClick={() => setActiveTab('skills')}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-teal-400 transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                    <Database className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Data Analytics & GenAI</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    Business Intelligence, ETL design, data integration, billing/CRM systems, TABS, Huawei CBS/BES, Mobile Money, and certified Generative AI app development.
                  </p>
                </div>
                <div className="flex items-center text-emerald-700 text-sm font-semibold space-x-1 group-hover:translate-x-1 transition-transform">
                  <span>Check Skills & Certs</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Contact Strip */}
            <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h4 className="text-lg font-bold text-slate-900">Ready for your next data science or leadership role?</h4>
                <p className="text-sm text-slate-600">Currently based in Manama, Bahrain. Open to relocation in Europe and Canada.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a 
                  href="mailto:cemehboob@gmail.com" 
                  className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm flex items-center space-x-2 transition-all shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  <span>cemehboob@gmail.com</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/ejaz-mehboob-42891291" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm flex items-center space-x-2 transition-all border border-slate-200"
                >
                  <Linkedin className="w-4 h-4 text-teal-600" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* EDUBRIDGE FLAGSHIP PROJECT TAB */}
        {activeTab === 'edubridge' && (
          <div className="space-y-10">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Flagship Launched Product</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">EduBridge Digital Learning Platform</h2>
                  <p className="text-slate-600 max-w-3xl leading-relaxed">
                    A comprehensive, multidisciplinary digital learning platform designed to accommodate users across five developmental age cohorts, ranging from early childhood education to senior cognitive drills. Created by Ejaz Mehboob combining advanced AI tutoring, global exam prep, and multi-role dashboards.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://helpandeducate.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold hover:from-teal-700 hover:to-cyan-700 shadow-md shadow-teal-600/20 transition-all text-center"
                  >
                    <span>Visit EduBridge Live</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-4 text-sm text-slate-600">
                <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-teal-600"></span><strong>Live URL:</strong> <a href="https://helpandeducate.com/" target="_blank" rel="noreferrer" className="text-teal-700 font-medium hover:underline ml-1">https://helpandeducate.com/</a></span>
                <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-cyan-600"></span><span>5 Developmental Age Cohorts</span></span>
                <span className="flex items-center space-x-1.5"><span className="w-2 h-2 rounded-full bg-emerald-600"></span><span>12 Languages & Voice Synthesis</span></span>
              </div>
            </div>

            {/* User Mode Selector */}
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                  <Users className="w-5 h-5 text-teal-600" />
                  <span>Explore EduBridge Across 4 User Modes</span>
                </h3>
                <div className="flex bg-white p-1.5 rounded-xl border border-slate-200 flex-wrap shadow-2xs">
                  {[
                    { id: 'student', label: '1. Student / Learner' },
                    { id: 'parent', label: '2. Parent Mode' },
                    { id: 'teacher', label: '3. Teacher Studio' },
                    { id: 'elearner', label: '4. E-Learner / Adult' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setEduTab(mode.id as any)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        eduTab === mode.id
                          ? 'bg-teal-600 text-white font-semibold shadow-xs'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mode Content Card */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
                {eduTab === 'student' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wider border border-teal-200">
                        Student Portal Dashboard
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Interactive Universal Arena & Diagnostic Quizzes</h4>
                      <p className="text-slate-600 leading-relaxed">
                        Students access age-calibrated practice tailored from Early Primary (phonics & sight words) to Academy (SAT/ACT diagnostic prep). Features pedagogical AI STEM & essay tutor, global standardized exam practice (IELTS, TOEFL, PTE, OET, DET, Cambridge) with automated writing evaluation, and gamified daily streaks & 5 competitive leagues.
                      </p>
                      <ul className="space-y-3 text-sm text-slate-700">
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          <span>Pedagogical AI STEM & Essay Tutor for Physics, Math, Chemistry, Biology</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          <span>Full timed mock exams with automated CEFR / Band scoring</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          <span>Vocabulary Vault, resume builder, and daily streak XP multipliers</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 font-bold">ST</div>
                          <div>
                            <span className="font-bold text-slate-950 block">Student Arena Preview</span>
                            <span className="text-xs text-slate-500">Active Session: IELTS Academic Prep</span>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">Streak: 14 Days 🔥</span>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                          <span className="text-xs text-slate-500 block mb-1">AI STEM Tutor Solver Active</span>
                          <p className="text-sm font-medium text-slate-800">Solving calculus differential equation step-by-step...</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Vocabulary Vault Mastered</span>
                          <span className="text-teal-700 font-bold">1,420 Words</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {eduTab === 'parent' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold uppercase tracking-wider border border-cyan-200">
                        Parent Portal Dashboard
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Child Activity Oversight & Progress Analytics</h4>
                      <p className="text-slate-600 leading-relaxed">
                        Parents have real-time visibility into their child’s active learning sessions, weekly study duration graphs, mastery metrics across STEM and reading comprehension, and streak consistency.
                      </p>
                      <ul className="space-y-3 text-sm text-slate-700">
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-cyan-600 flex-shrink-0" />
                          <span>Real-time child session monitoring and usage alerts</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-cyan-600 flex-shrink-0" />
                          <span>Subject mastery metrics and weak-point diagnostics</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-700 font-bold">PR</div>
                          <div>
                            <span className="font-bold text-slate-950 block">Parent Oversight Panel</span>
                            <span className="text-xs text-slate-500">Child: Alex Mehboob (Grade 9)</span>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">Weekly Goal: 92%</span>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Study Duration This Week</span>
                          <span className="text-cyan-700 font-bold">14.5 Hours</span>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">STEM Mastery Badge</span>
                          <span className="text-emerald-700 font-bold">Advanced Grade A</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {eduTab === 'teacher' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-200">
                        Teacher Studio Workspace
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Curriculum Structuring & Dynamic Question Banking</h4>
                      <p className="text-slate-600 leading-relaxed">
                        A dedicated dashboard for structuring class curricula and assigning coursework. Features access to over 340+ authentic, dynamically shuffled quiz items powered by the Fisher-Yates algorithm, alongside student accuracy analytics and cohort gap inspectors.
                      </p>
                      <ul className="space-y-3 text-sm text-slate-700">
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span>340+ Fisher-Yates shuffled question bank</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                          <span>Real-time class progress inspector and accuracy trends</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">TS</div>
                          <div>
                            <span className="font-bold text-slate-950 block">Teacher Studio Dashboard</span>
                            <span className="text-xs text-slate-500">Class: Advanced Physics 101</span>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">32 Enrolled</span>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Question Bank Items</span>
                          <span className="text-emerald-700 font-bold">340+ Active</span>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Average Cohort Accuracy</span>
                          <span className="text-teal-700 font-bold">88.4%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {eduTab === 'elearner' && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                      <div className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider border border-amber-200">
                        E-Learner & Professional Hub
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900">Adult Fluency, Business Writing & Golden Age Vitality</h4>
                      <p className="text-slate-600 leading-relaxed">
                        Tailored for career advancement (Ages 19–59) focusing on workplace negotiation, executive diplomacy, and business writing. Also features Golden Age Cohort (Ages 60+) with cognitive vitality exercises and memory retention drills. Includes multilingual speech synthesis across 12 world languages with 4 pitch- and rate-controlled voice personas (Man, Woman, Boy, Girl).
                      </p>
                      <ul className="space-y-3 text-sm text-slate-700">
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                          <span>12-Language multilingual voice player with 4 voice personas</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                          <span>Executive business writing and Golden Age cognitive drills</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold">EL</div>
                          <div>
                            <span className="font-bold text-slate-950 block">E-Learner Voice & Vitality Hub</span>
                            <span className="text-xs text-slate-500">12 Languages • 4 Voice Personas</span>
                          </div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">Active Cohort</span>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Voice Synthesis Engine</span>
                          <span className="text-amber-700 font-bold">Man / Woman / Boy / Girl</span>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs flex justify-between items-center">
                          <span className="text-sm text-slate-700">Global Exam Certification</span>
                          <span className="text-teal-700 font-bold">IELTS General / OET / PTE</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Core Skill Modules & Exam Badges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <h4 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Layers className="w-5 h-5 text-teal-600" />
                  <span>4 Core Skill Modules</span>
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-900 block">Speaking</span>
                    <span className="text-xs text-slate-500">Interactive voice practice & pronunciation</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-900 block">Reading</span>
                    <span className="text-xs text-slate-500">Comprehension & speed drills</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-900 block">Writing</span>
                    <span className="text-xs text-slate-500">Automated essay evaluation & scoring</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="font-semibold text-slate-900 block">Listening</span>
                    <span className="text-xs text-slate-500">Audio & 4 voice personas</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <h4 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-cyan-600" />
                  <span>Exam Framework Badges & Standards</span>
                </h4>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['IELTS Academic', 'IELTS General', 'TOEFL iBT', 'PTE Academic', 'OET Medicine/Nursing', 'Cambridge English', 'Duolingo English Test (DET)', 'SAT / ACT Diagnostic'].map((exam, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-teal-800">
                      {exam}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="space-y-10">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Professional Career Experience</h2>
              <p className="text-slate-600">27 years of IT excellence including 20 years specializing in telecommunications Business Support Systems (BSS), billing, CRM, data analytics, and project leadership.</p>
            </div>

            <div className="space-y-6 border-l-2 border-teal-600/30 pl-6 ml-4 sm:ml-8">
              {/* Job 1 */}
              <div className="relative pl-6 space-y-3">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-teal-600 border-4 border-slate-50 shadow-sm"></div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xl font-bold text-slate-900">PM / AMS Manager (Application Management Services)</h3>
                  <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold w-fit border border-teal-200">04/2019 – Present</span>
                </div>
                <p className="text-teal-700 font-semibold text-sm">6 Pence Consulting W.L.L. (Ericsson outsourcing partner) | Bahrain</p>
                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                  <li>Lead BSS application support for Zain Bahrain, managing service requests, escalations to back-office teams and defect resolution.</li>
                  <li>Analyse new business requirements and manage change requests (CRs) through to implementation.</li>
                  <li>Coordinate between operator business teams and technical teams to keep billing and customer data processes stable.</li>
                </ul>
              </div>

              {/* Job 2 */}
              <div className="relative pl-6 space-y-3 pt-6">
                <div className="absolute -left-[31px] top-7.5 w-4 h-4 rounded-full bg-cyan-600 border-4 border-slate-50 shadow-sm"></div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xl font-bold text-slate-900">PM / AMS Manager</h3>
                  <span className="px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 text-xs font-semibold w-fit border border-cyan-200">10/2015 – 04/2019</span>
                </div>
                <p className="text-cyan-700 font-semibold text-sm">Mobitel Communications (Huawei outsourcing partner) | Bahrain</p>
                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                  <li>Managed BSS support operations for Zain Bahrain, including SR escalation, CR management and requirement analysis.</li>
                  <li>Contributed to implementation of new requirements as part of the delivery team.</li>
                </ul>
              </div>

              {/* Job 3 */}
              <div className="relative pl-6 space-y-3 pt-6">
                <div className="absolute -left-[31px] top-7.5 w-4 h-4 rounded-full bg-emerald-600 border-4 border-slate-50 shadow-sm"></div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xl font-bold text-slate-900">Solution Architect / Senior Functional Consultant</h3>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold w-fit border border-emerald-200">04/2006 – 10/2015</span>
                </div>
                <p className="text-emerald-700 font-semibold text-sm">Huawei Telecom and Integration Solution | Lahore, Pakistan</p>
                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                  <li>Led and delivered BSS implementations across 8 telecom operators in 6 countries, including Warid Pakistan, Airtel Kenya, Zain Saudi Arabia, Banglalink, Airtel Nigeria, Etisalat Nigeria, Zain Bahrain and Warid Bangladesh.</li>
                  <li>Implemented and integrated CRM, Contact Center, Business Intelligence and ETL applications with billing, customer care and third-party systems.</li>
                  <li>Acted as solution architect and business analyst for change requests: requirement gathering, gap analysis, functional specifications and proposed solutions.</li>
                  <li>Led project teams onsite and offsite; ran UAT, system integration testing and customer sign-offs.</li>
                </ul>
              </div>

              {/* Job 4 */}
              <div className="relative pl-6 space-y-3 pt-6">
                <div className="absolute -left-[31px] top-7.5 w-4 h-4 rounded-full bg-amber-600 border-4 border-slate-50 shadow-sm"></div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="text-xl font-bold text-slate-900">Software Engineer / System Analyst</h3>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold w-fit border border-amber-200">04/1999 – 10/2006</span>
                </div>
                <p className="text-amber-700 font-semibold text-sm">Advance Computing and Engineering Solutions | Islamabad, Pakistan</p>
                <ul className="space-y-2 text-slate-600 text-sm list-disc pl-4">
                  <li>Developed and implemented ERP modules for a national defence organisation; worked as business analyst, team lead, implementer and tester.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* SKILLS & CERTS TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-10">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Core Skills & Certifications</h2>
              <p className="text-slate-600">Comprehensive overview of technical capabilities across data analytics, telecommunications domain systems, AI development, and project leadership.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Data & Analytics */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Data & Analytics</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Business Intelligence, ETL design and implementation, data integration across billing/CRM/call-centre systems, reporting, gap analysis, and data requirement specification.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Business Intelligence', 'ETL Design & Implementation', 'Data Integration', 'Billing & CRM Data', 'Gap Analysis', 'Requirement Specs', 'Reporting'].map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Generative AI */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Artificial Intelligence</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Generative AI application development (certified by UETIANS Lahore / Endpower Foundation). Building intelligent learning assistants, AI tutors, and multi-modal apps.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Generative AI App Development', 'Prompt Engineering', 'AI Tutors', 'Multilingual Speech Synthesis', 'EdTech Solutions'].map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Telecom Domain */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Telecom Domain Expertise</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Extensive expertise across Tier-1 BSS products: TABS Billing, Huawei CRM, CBS, Mobile Money (Cloud Payment Solution), Cisco IPCC/CVP/IVR, and Avaya contact centre platforms.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['TABS Billing', 'Huawei CRM & CBS', 'Mobile Money / Cloud Payment', 'Cisco IPCC / CVP / IVR', 'Avaya Contact Centre', 'BSS Operations'].map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Delivery & Project Leadership */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Delivery & Programme Management</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Project and programme management, solution architecture, UAT and system integration testing, change control, RFP and compliance matrices, and team leadership across multinational sites.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Project Management', 'Solution Architecture', 'UAT & SIT Testing', 'Change Control', 'RFP & Compliance', 'Team Leadership'].map((skill, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 shadow-xs">
              <h3 className="text-2xl font-bold text-slate-900 flex items-center space-x-3">
                <GraduationCap className="w-6 h-6 text-teal-600" />
                <span>Education & Certifications</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold">Degree</span>
                  <h4 className="text-lg font-bold text-slate-900">Master in Computer Science (MCS)</h4>
                  <p className="text-sm text-teal-700 font-semibold">PIMSAT, Pakistan (2006 – 2008)</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-semibold">Certification</span>
                  <h4 className="text-lg font-bold text-slate-900">Generative AI Application Developer</h4>
                  <p className="text-sm text-cyan-700 font-semibold">UETIANS Lahore / Endpower Foundation</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">Specialized Training</span>
                  <h4 className="text-lg font-bold text-slate-900">Huawei & Cisco Technical Training</h4>
                  <p className="text-sm text-emerald-700 font-semibold">Cloud Payment Solution (Mobile Money) – Huawei Training Center, Shenzhen, China • Cisco Voice Portal 4 (CVP) – Dubai • ITS TABS Billing, Huawei CBS/BES</p>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">Certification</span>
                  <h4 className="text-lg font-bold text-slate-900">Oracle Certificate</h4>
                  <p className="text-sm text-amber-700 font-semibold">Oracle Database & PL/SQL Certification</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI CHAT ASSISTANT TAB */}
        {activeTab === 'ai-chat' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 mx-auto">
                <Bot className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900">Chat with Ejaz's AI Assistant</h2>
              <p className="text-slate-600 max-w-xl mx-auto text-sm">
                Ask anything about Ejaz's 27 years of telecom BSS experience, leadership across 8 operators in 6 countries, data analytics skills, or his EduBridge learning platform (helpandeducate.com).
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 flex flex-col h-[550px] shadow-sm overflow-hidden">
              {/* Chat messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 flex-shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-teal-600 text-white rounded-br-none shadow-2xs' 
                        : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                    {msg.role === 'user' && (
                      <div className="w-8 h-8 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700 flex-shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
                {isChatLoading && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600 flex-shrink-0 animate-pulse">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-500 text-sm">
                      Thinking about Ejaz's experience and EduBridge features...
                    </div>
                  </div>
                )}
              </div>

              {/* Chat input form */}
              <form onSubmit={handleSendMessage} className="p-4 bg-slate-50 border-t border-slate-200 flex items-center space-x-3">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="e.g., What telecom operators did Ejaz lead at Huawei?"
                  className="flex-1 px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-teal-600"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !chatInput.trim()}
                  className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold text-sm flex items-center space-x-2 transition-all shadow-sm"
                >
                  <span>Send</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 text-center space-y-3 shadow-xs">
              <h2 className="text-3xl font-extrabold text-slate-900">Get in Touch with Ejaz</h2>
              <p className="text-slate-600 max-w-xl mx-auto text-sm">
                Open to relocation in Europe and Canada. Reach out for data science, analytics, telecom BSS management, or GenAI development opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-6 md:col-span-1">
                <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 shadow-xs">
                  <h3 className="text-lg font-bold text-slate-900">Contact Information</h3>
                  
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900 block">Location</span>
                        <span className="text-slate-600">Manama, Bahrain</span>
                        <span className="block text-xs text-teal-700 font-semibold mt-0.5">Open to Relocation (Europe & Canada)</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Phone className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900 block">Phone</span>
                        <a href="tel:+97337784334" className="text-slate-600 hover:text-teal-700">+973 3778 4334</a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Mail className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900 block">Email</span>
                        <a href="mailto:cemehboob@gmail.com" className="text-slate-600 hover:text-teal-700">cemehboob@gmail.com</a>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Linkedin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-slate-900 block">LinkedIn</span>
                        <a href="https://www.linkedin.com/in/ejaz-mehboob-42891291" target="_blank" rel="noreferrer" className="text-teal-700 font-medium hover:underline">
                          View Profile
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <a
                      href="/assets/aistudio/Ejaz_Mehboob_CV_DataScience_Oct2026_a5bf03a1.pdf"
                      download="Ejaz_Mehboob_CV.pdf"
                      className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-sm"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Official CV</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  {contactSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto text-2xl font-bold">
                        ✓
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900">Message Sent Successfully!</h3>
                      <p className="text-slate-600 max-w-md mx-auto text-sm">
                        Thank you for reaching out, {contactForm.name}. Ejaz Mehboob will review your message and get back to you promptly at {contactForm.email}.
                      </p>
                      <button
                        onClick={() => {
                          setContactSubmitted(false);
                          setContactForm({ name: '', email: '', company: '', message: '' });
                        }}
                        className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-all"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-slate-900">Send a Direct Message</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            placeholder="John Smith"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-teal-600"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Email Address *</label>
                          <input
                            type="email"
                            required
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            placeholder="john@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-teal-600"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Company / Organization</label>
                        <input
                          type="text"
                          value={contactForm.company}
                          onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-teal-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Message *</label>
                        <textarea
                          required
                          rows={5}
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          placeholder="Discussing a Data Science, Leadership, or Telecom BSS opportunity..."
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-teal-600"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 text-white font-bold hover:from-teal-700 hover:to-cyan-700 transition-all shadow-md shadow-teal-600/20 flex items-center justify-center space-x-2"
                      >
                        <Send className="w-5 h-5" />
                        <span>Send Message to Ejaz</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900">Ejaz Mehboob</span>
            <span>• Data Science, Telecom BSS & GenAI Professional</span>
          </div>
          <div>
            <span>Based in Manama, Bahrain • Open to Relocation (Europe & Canada)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
