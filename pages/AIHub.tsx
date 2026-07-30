import React, { useState, useEffect } from "react";
import { useApp } from "../AppContext";
import { translations, logoUrl } from "../constants";
import LetterheadLayout from "../components/LetterheadLayout";
import { 
  Sparkles, 
  HelpCircle, 
  CheckCircle, 
  ChevronRight, 
  Heart, 
  FileText, 
  Coins, 
  Wand2, 
  PenTool, 
  Send, 
  Printer, 
  Quote, 
  Flame, 
  Flag, 
  ShieldCheck, 
  Check, 
  Copy,
  FolderOpen
} from "lucide-react";

type AIModuleTab = "impact" | "campaign" | "letter" | "strategy";

// Custom simple client-side markdown to JSX rendering utility for absolute stability and look-and-feel control
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;

  const lines = text.split("\n");
  return (
    <div className="space-y-3 font-sans text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-300">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        // Large Header: ### Header
        if (trimmed.startsWith("###")) {
          return (
            <h4 key={idx} className="text-base md:text-lg font-black text-emerald-800 dark:text-emerald-400 mt-6 mb-2 flex items-center gap-2">
              <Sparkles size={16} className="text-emerald-500" />
              {trimmed.replace("###", "").trim()}
            </h4>
          );
        }

        // Header: ## Header
        if (trimmed.startsWith("##")) {
          return (
            <h3 key={idx} className="text-lg md:text-xl font-black text-emerald-800 dark:text-emerald-400 mt-6 mb-3 border-b border-emerald-500/10 pb-2">
              {trimmed.replace("##", "").trim()}
            </h3>
          );
        }

        // Header: # Header
        if (trimmed.startsWith("#")) {
          return (
            <h2 key={idx} className="text-xl md:text-2xl font-black text-emerald-900 dark:text-emerald-300 mt-8 mb-4">
              {trimmed.replace("#", "").trim()}
            </h2>
          );
        }

        // Bullet point: - Item or * Item
        if (trimmed.startsWith("-") || trimmed.startsWith("*")) {
          const content = trimmed.slice(1).trim();
          // Bold matches inside bullets
          return (
            <div key={idx} className="flex items-start gap-3 pl-4 py-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <p className="flex-grow text-slate-700 dark:text-slate-300 font-medium">
                {parseBoldText(content)}
              </p>
            </div>
          );
        }

        // Numbered list: 1. Item
        const numMatch = trimmed.match(/^(\d+)\.\s(.*)/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-3 pl-4 py-1">
              <span className="flex-shrink-0 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-black text-xs px-2 py-0.5 rounded-md mt-0.5">{numMatch[1]}</span>
              <p className="flex-grow text-slate-700 dark:text-slate-300 font-medium">
                {parseBoldText(numMatch[2])}
              </p>
            </div>
          );
        }

        // Empty line
        if (!trimmed) {
          return <div key={idx} className="h-2" />;
        }

        // Standard text lines
        return (
          <p key={idx} className="font-semibold text-slate-700 dark:text-slate-300 leading-relaxed text-xs md:text-sm">
            {parseBoldText(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

// Tool helper for parsing **bold** texts into JSX inline bold tags
const parseBoldText = (text: string) => {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return (
        <strong key={index} className="font-black text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800/60 px-1 py-0.5 rounded text-xs md:text-sm">
          {part}
        </strong>
      );
    }
    return part;
  });
};

const AIHub: React.FC = () => {
  const { lang, brand } = useApp();
  const [activeTab, setActiveTab] = useState<AIModuleTab>("impact");
  const [loading, setLoading] = useState(false);
  const [errorString, setErrorString] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [copied, setCopied] = useState(false);

  // States for Module 1: Impact Simulator
  const [impactAmount, setImpactAmount] = useState<number>(3000);

  // States for Module 2: Campaign Board
  const [campaignTitle, setCampaignTitle] = useState("");
  const [campaignGoal, setCampaignGoal] = useState("50000");
  const [campaignAudience, setCampaignAudience] = useState("Generous public, global Sylheti diaspora");

  // States for Module 3: Scribe Draft polisher
  const [letterDraft, setLetterDraft] = useState("");
  const [letterTone, setLetterTone] = useState<"formal" | "emotional" | "urgent">("formal");

  // States for Module 4: Strategy Planner
  const [strategyTopic, setStrategyTopic] = useState("");

  const clearResults = () => {
    setAiResponse("");
    setErrorString("");
  };

  useEffect(() => {
    clearResults();
  }, [activeTab]);

  // Trigger copy to clipboard
  const handleCopy = () => {
    if (!aiResponse) return;
    navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Trigger Print Letterhead
  const handlePrint = () => {
    const printContent = document.getElementById("letterhead-printable-area")?.innerHTML;
    if (!printContent) return;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload(); // Quick refresh to restore normal React instance safely
  };

  // Main generator API trigger
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorString("");
    setAiResponse("");

    let apiPath = "";
    let payload = {};

    switch (activeTab) {
      case "impact":
        apiPath = "/api/ai/simulate-impact";
        payload = { donationAmount: impactAmount, lang };
        break;
      case "campaign":
        apiPath = "/api/ai/campaign-builder";
        payload = { 
          topic: campaignTitle || "Sylhet Ward Food Relief Drive", 
          goal: campaignGoal || "50000", 
          targetAudience: campaignAudience, 
          lang 
        };
        break;
      case "letter":
        apiPath = "/api/ai/letter-polisher";
        payload = { rawText: letterDraft, tone: letterTone, lang };
        break;
      case "strategy":
        apiPath = "/api/ai/strategy-brainstorm";
        payload = { prompt: strategyTopic, lang };
        break;
    }

    try {
      const res = await fetch(apiPath, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Generation model failed. Ensure your Gemini API key is valid in Setting Secrets panel.");
      }
      setAiResponse(data.text || "");
    } catch (err: any) {
      console.error(err);
      setErrorString(err.message || "Could not complete the API request. Try checking the dev server console logs!");
    } finally {
      setLoading(false);
    }
  };

  // Helper template strings for raw draft letters
  const loadDraftTemplate = (type: "general" | "relief" | "athletic") => {
    let rawText = "";
    if (lang === "bn") {
      if (type === "general") {
        rawText = "সভাপতি সাহেবের সভাপতিত্বে আগামী ১০ জুন বিকেল ৪ টায় আজাদী সমাজ কল্যাণ সংঘ সিলেট-এর সাধারণ সভা অনুষ্ঠিত হইবে। মিরবক্সটুলা কার্যালয়ে নির্ধারিত সময়ে উপস্থিত থাকিতে অনুরোধ জানান গেল। আলোচ্য বিষয়: বার্ষিক বাজেট ও ক্রান্তি কালীন কার্যক্রম। নিবেদক- জুনেল আহমেদ (সাধারণ সম্পাদক)";
      } else if (type === "relief") {
        rawText = "সিলেটে বন্যার পানিতে ক্ষতিগ্রস্ত মানুষের সহায়তায় আমরা জরুরি শুকনো খাবার ও বিশুদ্ধ পানি বিতরণের দায়িত্ব নিতেছি। সকল সদস্যদের মিরবক্সটুলা রোড ১ পয়েন্টে সাহায্য সামগ্রী সংগ্রহ করতে অনুরোধ করি। যেকোনো আর্থিক অনুদান মোঃ আব্দুল মালিক (অর্থ সম্পাদক)-এর নিকট জমা দিন।";
      } else {
        rawText = "অত্র এলাকার সুবিধাবঞ্চিত কিশোরদের সুস্থ ও ক্রীড়াপ্রেমী করে গড়তে আমরা আগামী মাস থেকে একটি ফুটবল প্রশিক্ষণ ক্যাম্প চালু করবো। কোরিয়ান ও বিদেশি ট্রেইনারদের উপস্থিতিতে উন্নত ক্রীড়া সামগ্রী বিতরণ করা হবে। নিবন্ধন শেষ তারিখ ৫ জুন।";
      }
    } else {
      if (type === "general") {
        rawText = "Azadi General Meeting of Azadi Social Welfare Organization scheduled on June 10, 4 PM. Venue: Mirboxtula. All members must attend. Agenda: Annual Budget and Relief distributions. Sincerely, Junel Ahmed (GS).";
      } else if (type === "relief") {
        rawText = "We are distributing dry food, safe mineral water to poor families affected by recent Sylhet floods. Collecting items at Mirboxtula Road 1. Submit funds and cash to Abdul Malik, Treasurer.";
      } else {
        rawText = "Azadi youth soccer development program starting next month. Professional coaches will provide training. Football and sports kit bags will be given. Register before June 5.";
      }
    }
    setLetterDraft(rawText);
  };

  return (
    <div id="ai-hub-root" className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 mt-4 leading-normal">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Hero Banner */}
        <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-emerald-600 to-teal-900 text-white shadow-2xl p-8 md:p-14 border border-emerald-500/10">
          <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-black bg-white/20 uppercase tracking-widest text-emerald-100 backdrop-blur-md">
              <Sparkles size={14} className="animate-spin text-amber-300" />
              Google Gemini Pro
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
              {lang === "bn" ? "আজাদী এআই হাব ✨" : "Azadi AI Smart Hub ✨"}
            </h1>
            <p className="text-sm md:text-lg text-emerald-150 font-bold leading-relaxed max-w-xl">
              {lang === "bn" 
                ? "সমাজসেবায় আধুনিক কৃত্রিম বুদ্ধিমত্তার ছোঁয়া। আজাদী সমাজ কল্যাণ সংঘ-এর ফান্ডরাইজিং, ইম্প্যাক্ট স্টোরিটেলিং, অফিশিয়াল চিঠিপত্র ড্রাফটিং এবং সামাজিক উন্নয়ন পরিকল্পনা এখন এক ক্লিকে।"
                : "Pioneering AI-driven humanitarian efforts in Sylhet. Autogenerate compelling campaign proposals, simulate concrete donation impacts, and polish professional council letters beautifully."}
            </p>
          </div>
        </div>

        {/* Core Ideas Pitch Segment (Phase 1 & 2 representation as requested) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-emerald-500/10 dark:bg-emerald-950/20 border border-emerald-500/20 rounded-3xl p-6 relative overflow-hidden">
            <Flame className="text-emerald-600 dark:text-emerald-400 mb-4" size={32} />
            <h3 className="text-base font-black text-emerald-900 dark:text-emerald-300 tracking-tight uppercase">1. {lang === "bn" ? "আবেদন পত্র ও ক্যাম্পেইন লেখক" : "Campaign & Grant Generator"}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-bold leading-relaxed">
              {lang === "bn" 
                ? "স্থানীয় এলাকার বন্যা পরিস্থিতি, সুবিধাবঞ্চিতদের শিক্ষা বা ক্রীড়া সরঞ্জাম সহায়তার জন্য আবেগপূর্ণ আবেদনপত্র এক ক্লিকেই প্রস্তুত।"
                : "Creates persuasive, ready-to-use charity pitches to engage the global Sylheti diaspora for emergency projects."}
            </p>
          </div>
          <div className="bg-emerald-500/5 dark:bg-emerald-950/10 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6">
            <Heart className="text-emerald-600 dark:text-emerald-400 mb-4" size={32} />
            <h3 className="text-base font-black text-slate-800 dark:text-slate-200 tracking-tight uppercase">2. {lang === "bn" ? "বাস্তব ইম্প্যাক্ট সিমুলেটর" : "Heartwarming Impact Simulator"}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-semibold leading-relaxed">
              {lang === "bn" 
                ? "যেকোনো টাকার অংক কীভাবে সিলেটের পিছিয়ে পড়া মানুষের জীবন পরিবর্তন করবে তার একটি সুন্দর এবং স্বচ্ছ তালিকা তৈরি করুন।"
                : "Convert dry financial figures into heartwarming impact checklists, showing donors the direct value of their generosity."}
            </p>
          </div>
          <div className="bg-emerald-500/5 dark:bg-emerald-950/10 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6">
            <PenTool className="text-emerald-600 dark:text-emerald-400 mb-4" size={32} />
            <h3 className="text-base font-black text-slate-800 dark:text-slate-200 tracking-tight uppercase">3. {lang === "bn" ? "অফিসিয়াল লেটারহেড পলিশার" : "Council Letter Polisher"}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-semibold leading-relaxed">
              {lang === "bn" 
                ? "স্বেচ্ছাসেবকদের খসড়া বা মিটিং নোটসগুলোকে লেটারহেড উপযোগী সুমার্জিত একাডেমিক কাঠামোতে রূপান্তর করুন।"
                : "Elevate loose meeting notes into formal letters, automatically aligned on a pristine digital printable letterhead."}
            </p>
          </div>
        </div>

        {/* Tab Selection Navigation Bar */}
        <div className="flex bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-x-auto gap-1">
          <button 
            onClick={() => setActiveTab("impact")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-black text-xs md:text-sm whitespace-nowrap transition-all ${activeTab === "impact" ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            <Coins size={16} />
            {lang === "bn" ? "টাকা রূপান্তর ও ইম্প্যাক্ট" : "Donation Impact Simulator"}
          </button>
          
          <button 
            onClick={() => setActiveTab("campaign")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-black text-xs md:text-sm whitespace-nowrap transition-all ${activeTab === "campaign" ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            <Wand2 size={16} />
            {lang === "bn" ? "আবেদন ও ফান্ডরাইজার" : "Campaign appeal writer"}
          </button>

          <button 
            onClick={() => setActiveTab("letter")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-black text-xs md:text-sm whitespace-nowrap transition-all ${activeTab === "letter" ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            <FileText size={16} />
            {lang === "bn" ? "লেটারহোড ড্রাফট পলিশার" : "Letter Draft Polisher"}
          </button>

          <button 
            onClick={() => setActiveTab("strategy")}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-xl font-black text-xs md:text-sm whitespace-nowrap transition-all ${activeTab === "strategy" ? "bg-emerald-600 text-white shadow-xl shadow-emerald-500/20" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`}
          >
            <HelpCircle size={16} />
            {lang === "bn" ? "পরিকল্পনা ও কৌশল ব্রেইনস্টর্ম" : "Action Strategy Brainstorm"}
          </button>
        </div>

        {/* Working Bento Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Block: Interactive Input Controls */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-10 shadow-xl self-start">
            <form onSubmit={handleGenerate} className="space-y-6">
              
              {activeTab === "impact" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <span className="text-[10px] bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full uppercase font-black tracking-widest leading-none mb-3 inline-block">Calculate BDT impact</span>
                    <h2 className="text-xl font-black text-slate-800 dark:text-white leading-tight">
                      {lang === "bn" ? "ইম্প্যাক্ট বা প্রভাব অনুকূলকারী" : "Simulate Donation Impact"}
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Check how much difference your money can make</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Donation BDT Amount (টাকার পরিমাণ)</label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-xl text-slate-400">৳</span>
                      <input 
                        type="number" 
                        min="200"
                        max="500000"
                        value={impactAmount} 
                        onChange={(e) => setImpactAmount(Math.max(0, parseInt(e.target.value) || 0))}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl pl-12 pr-6 py-4 outline-none focus:border-emerald-500 font-black text-xl text-slate-800 dark:text-white transition-all shadow-inner" 
                        placeholder="Amount" 
                      />
                    </div>
                  </div>

                  {/* Preset Values Sliders */}
                  <div className="space-y-2">
                    <input 
                      type="range" 
                      min="500" 
                      max="50000" 
                      step="500" 
                      value={impactAmount} 
                      onChange={(e) => setImpactAmount(parseInt(e.target.value))} 
                      className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
                    />
                    <div className="flex justify-between text-[10px] font-black tracking-widest text-slate-400 uppercase">
                      <span>৳500 (Minimum)</span>
                      <span>৳50,000</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[1000, 3000, 5000, 10000, 25000].map((amt) => (
                      <button 
                        key={amt} 
                        type="button"
                        onClick={() => setImpactAmount(amt)}
                        className={`px-4 py-2 text-xs font-black rounded-xl border transition-all ${impactAmount === amt ? "bg-emerald-500 border-emerald-500 text-white" : "bg-transparent border-slate-100 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"}`}
                      >
                        ৳{amt.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "campaign" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <span className="text-[10px] bg-teal-500/10 text-teal-500 border border-teal-500/20 px-3 py-1 rounded-full uppercase font-black tracking-widest leading-none mb-3 inline-block">Draft persuasive appeal</span>
                    <h2 className="text-xl font-black text-slate-800 dark:text-white leading-tight">
                      {lang === "bn" ? "আবেদন পত্র ও ক্যাম্পেইন লেখক" : "Campaign Appeal Builder"}
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Draft compelling grant and fundraiser models</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Topic or Cause (ক্যাম্পেইনের বিষয়)</label>
                    <input 
                      type="text" 
                      value={campaignTitle}
                      onChange={(e) => setCampaignTitle(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3.5 outline-none focus:border-emerald-500 font-bold text-slate-800 dark:text-white transition-all text-sm" 
                      placeholder={lang === "bn" ? "উদা: বন্যা ক্ষতিগ্রস্তদের শুকনো খাবার সরবরাহ" : "e.g., Winter warm blanket distribution drive"}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Fundraising Target Goal (আর্থিক লক্ষ্য BDT)</label>
                    <input 
                      type="text" 
                      value={campaignGoal}
                      onChange={(e) => setCampaignGoal(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3.5 outline-none focus:border-emerald-500 font-bold text-slate-800 dark:text-white transition-all text-sm" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Target Audience (ভোক্তা/দাতাগোষ্ঠী)</label>
                    <select 
                      value={campaignAudience}
                      onChange={(e) => setCampaignAudience(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3.5 outline-none focus:border-emerald-500 font-bold text-slate-800 dark:text-white transition-all text-sm"
                    >
                      <option value="Generous public, global Sylheti diaspora">UK/USA Sylheti Diaspora & Public</option>
                      <option value="Local Sylhet community or young students">Local Sylhet Citizens</option>
                      <option value="Corporate donors and sports brands">Corporate Sponsors & Philanthropists</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === "letter" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <span className="text-[10px] bg-sky-500/10 text-sky-500 border border-sky-500/20 px-3 py-1 rounded-full uppercase font-black tracking-widest leading-none mb-3 inline-block">Official communications editor</span>
                    <h2 className="text-xl font-black text-slate-800 dark:text-white leading-tight">
                      {lang === "bn" ? "অফিসিয়াল লেটারহেড পলিশার" : "Council Letter Polisher"}
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Polish rough text into certified copy</p>
                  </div>

                  {/* Template Shortcuts */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Select Raw Sample Template</label>
                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        type="button"
                        onClick={() => loadDraftTemplate("general")}
                        className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-700 rounded-lg text-[10px] font-black uppercase text-slate-500 hover:text-emerald-600 transition-all"
                      >
                         General Meeting ({lang === "bn" ? "বাংলা" : "EN"})
                      </button>
                      <button 
                        type="button"
                        onClick={() => loadDraftTemplate("relief")}
                        className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-700 rounded-lg text-[10px] font-black uppercase text-slate-500 hover:text-emerald-600 transition-all"
                      >
                         Relief Drive ({lang === "bn" ? "বাংলা" : "EN"})
                      </button>
                      <button 
                        type="button"
                        onClick={() => loadDraftTemplate("athletic")}
                        className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-100 dark:border-slate-700 rounded-lg text-[10px] font-black uppercase text-slate-500 hover:text-emerald-600 transition-all"
                      >
                         Sports Program ({lang === "bn" ? "বাংলা" : "EN"})
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Raw Outline Draft Content (আবেদনপত্রের সারসংক্ষেপ)</label>
                    <textarea 
                      rows={6}
                      value={letterDraft}
                      onChange={(e) => setLetterDraft(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3.5 outline-none focus:border-emerald-500 font-medium text-slate-800 dark:text-white transition-all text-xs" 
                      placeholder={lang === "bn" ? "এখানে আপনার মিটিং এর সময়, আলোচ্য বিষয় লিখুন..." : "Type dates, signatures, location or events list in any broken format..."}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Target Tone Preset (ভঙ্গি নির্ধারণ)</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["formal", "emotional", "urgent"] as const).map((tone) => (
                        <button 
                          key={tone}
                          type="button"
                          onClick={() => setLetterTone(tone)}
                          className={`py-2 px-3 text-[10px] font-black rounded-xl uppercase border transition-all ${letterTone === tone ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-100 dark:border-slate-800 text-slate-400"}`}
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "strategy" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <span className="text-[10px] bg-rose-500/10 text-rose-500 border border-rose-500/20 px-3 py-1 rounded-full uppercase font-black tracking-widest leading-none mb-3 inline-block">Consultancy guidelines</span>
                    <h2 className="text-xl font-black text-slate-800 dark:text-white leading-tight">
                      {lang === "bn" ? "কৌশল ও অ্যাকশন প্রজেক্ট প্ল্যানার" : "Strategy & Action Planner"}
                    </h2>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Structure strategic timelines for field volunteers</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Welfare issue or Strategy target (লক্ষ্য নির্নয়)</label>
                    <input 
                      type="text" 
                      value={strategyTopic}
                      onChange={(e) => setStrategyTopic(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 rounded-2xl px-5 py-3.5 outline-none focus:border-emerald-500 font-bold text-slate-800 dark:text-white transition-all text-sm" 
                      placeholder={lang === "bn" ? "উদা: সিলেট মিরবক্সতুলায় ডেঙ্গু সচেতনতা প্রচার" : "e.g., Blood donation camps or cyber literacy among youth"}
                      required
                    />
                  </div>
                </div>
              )}

              {/* Submit triggers */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    {lang === "bn" ? "আজাদী এআই জেনারেট করছে..." : "Azadi AI is analyzing..."}
                  </>
                ) : (
                  <>
                    <Sparkles size={18} className="animate-pulse" />
                    {lang === "bn" ? "সরাসরি জেনারেট করুন" : "Generate Draft Content"}
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Block: Dynamic Output Response Screen */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Control Bar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-4 flex justify-between items-center shadow-sm">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                {lang === "bn" ? "নিরাপদ প্রতিক্রিয়া আউটপুট" : "Verified Response Sandbox"}
              </span>

              {aiResponse && (
                <div className="flex gap-2">
                  <button 
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-slate-500 hover:text-emerald-600 border border-slate-100 dark:border-slate-700 transition-all flex items-center gap-1.5 text-xs font-bold"
                    title="Copy outputs"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copied ? (lang === "bn" ? "কপি হয়েছে!" : "Copied!") : (lang === "bn" ? "কপি" : "Copy")}
                  </button>
                  
                  {activeTab === "letter" && (
                    <button 
                      onClick={handlePrint}
                      className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 text-slate-500 hover:text-emerald-600 border border-slate-100 dark:border-slate-700 transition-all flex items-center gap-1.5 text-xs font-bold"
                    >
                      <Printer size={14} />
                      {lang === "bn" ? "লেটারহোড প্রিন্ট" : "Print Letterhead"}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Error Panel */}
            {errorString && (
              <div className="p-6 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-3xl animate-in shake duration-500 text-xs md:text-sm font-semibold leading-relaxed">
                {errorString}
              </div>
            )}

            {/* Simulated Live Loading Frame */}
            {loading && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center shadow-xl min-h-[400px]">
                <div className="relative mb-8 select-none">
                  <div className="w-20 h-20 rounded-[2rem] border-4 border-emerald-500/15 border-t-emerald-500 animate-spin" />
                  <Sparkles size={24} className="absolute inset-0 m-auto text-emerald-500 animate-bounce" />
                </div>
                <h3 className="font-black text-slate-800 dark:text-white text-lg tracking-tight uppercase">
                  {lang === "bn" ? "আজাদী এআই মেন্টর সংকলন করছে" : "Consulting Gemini Pro Brains..."}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold max-w-sm mt-3 leading-relaxed uppercase tracking-widest animate-pulse">
                  {lang === "bn" 
                    ? "সিলেটের বাস্তব খরচ হিসাব প্রস্তাব এবং সমাজসেবামূলক দৃষ্টিভঙ্গি বিশ্লেষণ করা হচ্ছে..." 
                    : "Fetching local costs indices, verifying linguistic grammar, and structuring beautiful layouts..."}
                </p>
              </div>
            )}

            {/* Inactive Placeholder */}
            {!aiResponse && !loading && !errorString && (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-14 flex flex-col items-center justify-center text-center shadow-xl min-h-[400px] relative overflow-hidden group">
                <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-slate-50 dark:bg-slate-800/30 blur-2xl pointer-events-none transition-all group-hover:scale-110" />
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <Sparkles size={30} />
                </div>
                <h3 className="font-black text-slate-700 dark:text-slate-300 text-base tracking-tight uppercase">
                  {lang === "bn" ? "কোন তথ্য প্রস্তুত নেই এখনো" : "Generation Sandbox Waiting..."}
                </h3>
                <p className="text-xs text-slate-400 max-w-sm mt-2 leading-relaxed font-semibold">
                  {lang === "bn" 
                    ? "বাম পাশের ফর্মটি সঠিক তথ্য দিয়ে পূরণ করে 'জেনারেট করুন' বাটনে ক্লিক করলেই আজাদী এআই আপনার জন্য তথ্য সাজিয়ে দেবে।" 
                    : "Provide parameters on the left and hit generate, Google Gemini Pro will compile standard, pristine results in real-time."}
                </p>
              </div>
            )}

            {/* Render Output Content */}
            {aiResponse && !loading && (
              <div className="space-y-6 animate-in slide-in-from-bottom-6 duration-500">
                
                {/* Dual Purpose Layout Mode (Aesthetic markdown outputs) */}
                {activeTab !== "letter" ? (
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2.5rem] p-8 md:p-10 shadow-xl min-h-[400px] relative">
                    <SimpleMarkdown text={aiResponse} />
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Raw Text Output Preview */}
                    <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 relative">
                      <span className="absolute top-4 right-4 text-[9px] bg-slate-200 dark:bg-slate-800 px-2 py-0.5 rounded font-black tracking-widest text-slate-400 uppercase">Text preview</span>
                      <pre className="text-xs leading-relaxed font-mono font-medium overflow-x-auto whitespace-pre-wrap text-slate-700 dark:text-slate-400">
                        {aiResponse}
                      </pre>
                    </div>

                    {/* Integrated Official Letterhead Printable Sandbox */}
                    <div>
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3 block">Official Printable Letterhead Sandbox:</span>
                      
                      <div className="border border-slate-200 shadow-2xl rounded-[1.5rem] overflow-hidden bg-slate-100 p-2 md:p-6 lg:p-8 flex justify-center">
                        <LetterheadLayout brand={brand} lang={lang}>
                          <div className="whitespace-pre-wrap font-medium leading-relaxed text-xs sm:text-sm text-slate-800">
                            {aiResponse}
                          </div>
                        </LetterheadLayout>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};

export default AIHub;
