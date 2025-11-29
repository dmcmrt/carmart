import React, { useState, useRef, useEffect } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { ResultGallery } from './components/ResultGallery';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { LandingPage } from './components/LandingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { AboutUs } from './components/AboutUs';
import { ContactUs } from './components/ContactUs';
import { SCENARIOS, ICONS, SUGGESTED_EDITS } from './constants';
import { GeneratedImage, AppState } from './types';
import { generateMarketingContent } from './services/geminiService';
import { Sparkles, ArrowRight, Info, CarFront, LogOut, ShieldCheck, Heart, MessageCircle, Ban } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // authMode now includes 'landing' as the starting point
  const [authMode, setAuthMode] = useState<'landing' | 'signin' | 'signup'>('landing');
  const [currentView, setCurrentView] = useState<'studio' | 'admin' | 'about' | 'contact'>('studio');
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [sourceMimeType, setSourceMimeType] = useState<string>('image/png');
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [generatedResults, setGeneratedResults] = useState<GeneratedImage[]>([]);
  
  // Selection State
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(SCENARIOS[0].id);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [negativePrompt, setNegativePrompt] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Scroll ref for auto-scrolling to results
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for existing session
    const storedAuth = localStorage.getItem('autostudio_auth');
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSignIn = () => {
    localStorage.setItem('autostudio_auth', 'true');
    setIsAuthenticated(true);
    setAuthMode('landing'); // Reset for next logout
  };

  const handleSignOut = () => {
    localStorage.removeItem('autostudio_auth');
    setIsAuthenticated(false);
    setAuthMode('landing');
    setCurrentView('studio');
    setSourceImage(null);
    setGeneratedResults([]);
  };

  const handleImageSelect = (base64: string, mimeType: string) => {
    setSourceImage(base64);
    setSourceMimeType(mimeType);
    setErrorMsg(null);
  };

  const handleClearImage = () => {
    setSourceImage(null);
    setAppState(AppState.IDLE);
    setErrorMsg(null);
    setNegativePrompt('');
  };

  const handleGenerate = async () => {
    if (!sourceImage) return;

    setAppState(AppState.GENERATING);
    setErrorMsg(null);

    let finalPrompt = '';
    let type: 'preset' | 'custom' = 'preset';

    if (selectedScenarioId === 'custom') {
      if (!customPrompt.trim()) {
        setErrorMsg("Please enter a custom prompt.");
        setAppState(AppState.IDLE);
        return;
      }
      finalPrompt = customPrompt;
      type = 'custom';
    } else {
      const scenario = SCENARIOS.find(s => s.id === selectedScenarioId);
      if (scenario) {
        finalPrompt = scenario.promptTemplate;
      }
    }

    try {
      const generatedImageBase64 = await generateMarketingContent(
        sourceImage, 
        finalPrompt, 
        sourceMimeType,
        negativePrompt // Pass negative prompt to service
      );
      
      const newResult: GeneratedImage = {
        id: Date.now().toString(),
        originalImage: sourceImage,
        generatedImage: generatedImageBase64,
        prompt: finalPrompt,
        negativePrompt: negativePrompt,
        type,
        timestamp: Date.now()
      };

      setGeneratedResults(prev => [newResult, ...prev]);
      setAppState(AppState.SUCCESS);
      
      // Smooth scroll to results on mobile/small screens
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    } catch (err: any) {
      console.error(err);
      setAppState(AppState.ERROR);
      setErrorMsg(err.message || "Something went wrong during generation. Please try again.");
    } finally {
      // If error, we stay in error state, otherwise go back to idle to allow more gens
      if (appState !== AppState.ERROR) {
        setAppState(AppState.IDLE);
      }
    }
  };

  // Unauthenticated Flow
  if (!isAuthenticated) {
    switch (authMode) {
      case 'signup':
        return (
          <SignUp 
            onSignUp={handleSignIn} 
            onSignInClick={() => setAuthMode('signin')} 
          />
        );
      case 'signin':
        return (
          <SignIn 
            onSignIn={handleSignIn} 
            onSignUpClick={() => setAuthMode('signup')}
          />
        );
      case 'landing':
      default:
        return (
          <LandingPage 
            onSignIn={() => setAuthMode('signin')}
            onSignUp={() => setAuthMode('signup')}
          />
        );
    }
  }

  // Authenticated Content Routing
  const renderContent = () => {
    switch (currentView) {
      case 'admin':
        return <AdminDashboard onBack={() => setCurrentView('studio')} />;
      case 'about':
        return <AboutUs onBack={() => setCurrentView('studio')} />;
      case 'contact':
        return <ContactUs onBack={() => setCurrentView('studio')} />;
      case 'studio':
      default:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-in fade-in duration-500">
            
            {/* LEFT COLUMN: Controls */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* 1. Upload Section */}
              <section className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg">1</span>
                  <h2 className="text-lg font-bold text-slate-800">Upload Vehicle</h2>
                </div>
                <ImageUploader 
                  selectedImage={sourceImage}
                  onImageSelected={handleImageSelect}
                  onClear={handleClearImage}
                />
              </section>

              {/* 2. Configure Section */}
              <section className={`space-y-4 transition-opacity duration-300 ${!sourceImage ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <div className="flex items-center space-x-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg">2</span>
                  <h2 className="text-lg font-bold text-slate-800">Choose Setting</h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {SCENARIOS.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => {
                        setSelectedScenarioId(scenario.id);
                        setNegativePrompt('');
                      }}
                      className={`p-3 rounded-xl border text-left transition-all hover:shadow-md flex flex-col space-y-2 group
                        ${selectedScenarioId === scenario.id 
                          ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' 
                          : 'border-slate-200 bg-white hover:border-brand-300'
                        }`}
                    >
                      <div className={`${selectedScenarioId === scenario.id ? 'text-brand-600' : 'text-slate-500 group-hover:text-brand-400'}`}>
                        {ICONS[scenario.icon] || <Sparkles />}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-slate-900">{scenario.name}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{scenario.description}</div>
                      </div>
                    </button>
                  ))}
                  
                  {/* Custom Option */}
                  <button
                    onClick={() => setSelectedScenarioId('custom')}
                    className={`p-3 rounded-xl border text-left transition-all hover:shadow-md flex flex-col space-y-2 group
                      ${selectedScenarioId === 'custom' 
                        ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' 
                        : 'border-slate-200 bg-white hover:border-brand-300'
                      }`}
                  >
                    <div className={`${selectedScenarioId === 'custom' ? 'text-brand-600' : 'text-slate-500 group-hover:text-brand-400'}`}>
                      {ICONS['custom']}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-slate-900">Custom Edit</div>
                      <div className="text-xs text-slate-500">Describe your own scene</div>
                    </div>
                  </button>
                </div>

                {/* Custom Prompt Input */}
                {selectedScenarioId === 'custom' && (
                  <div className="pt-2 animate-in fade-in slide-in-from-top-2 duration-200 space-y-4">
                    
                    {/* Positive Prompt */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Describe your edit
                      </label>
                      <textarea
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder='e.g., "Change the background to a snowy mountain pass" or "Make the headlights shine brighter"'
                        className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none min-h-[100px] text-sm"
                      />
                      <div className="mt-3">
                        <p className="text-xs font-semibold text-slate-500 mb-2">Popular Edits:</p>
                        <div className="flex flex-wrap gap-2">
                          {SUGGESTED_EDITS.map((suggestion) => (
                            <button
                              key={suggestion}
                              onClick={() => setCustomPrompt(suggestion)}
                              className="px-3 py-1 bg-slate-100 hover:bg-brand-50 text-slate-600 hover:text-brand-600 rounded-full text-xs transition-colors border border-slate-200"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Negative Prompt */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center">
                        <Ban className="w-3 h-3 mr-1 text-slate-400" />
                        Negative Prompt <span className="text-slate-400 font-normal ml-1">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={negativePrompt}
                        onChange={(e) => setNegativePrompt(e.target.value)}
                        placeholder='Things to exclude, e.g., "people, blur, low quality, distortion"'
                        className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-200 focus:border-red-300 outline-none text-sm placeholder:text-slate-300"
                      />
                    </div>

                  </div>
                )}
              </section>

              {/* Action Bar (Sticky) */}
              <div className={`sticky bottom-6 z-40 bg-white/90 backdrop-blur border border-slate-200 p-4 rounded-xl shadow-xl transition-all duration-300 transform 
                ${!sourceImage ? 'translate-y-20 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}`}>
                
                {errorMsg && (
                  <div className="mb-3 p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-2 text-sm text-red-600">
                    <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <Button 
                  onClick={handleGenerate} 
                  disabled={appState === AppState.GENERATING}
                  isLoading={appState === AppState.GENERATING}
                  className="w-full h-12 text-lg shadow-brand-500/25 shadow-lg"
                >
                  {selectedScenarioId === 'custom' ? 'Apply Edit' : 'Generate Listing Photo'}
                  {!appState && <ArrowRight className="ml-2 w-5 h-5" />}
                </Button>
              </div>

            </div>

            {/* RIGHT COLUMN: Results */}
            <div className="lg:col-span-7" ref={resultsRef}>
               <div className="flex items-center space-x-2 mb-6">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg">3</span>
                  <h2 className="text-lg font-bold text-slate-800">Gallery</h2>
                </div>
                
                <ResultGallery results={generatedResults} />
            </div>

          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      
      {/* Authenticated Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentView('studio')}>
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white shadow-brand-500/20 shadow-lg">
              <CarFront className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-700 to-brand-500">
              AutoStudio AI
            </span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="text-sm text-slate-500 font-medium hidden sm:block">
              Dealer Dashboard
            </div>
            
            <button 
              onClick={() => setCurrentView(currentView === 'admin' ? 'studio' : 'admin')}
              className={`p-2 rounded-full transition-colors ${currentView === 'admin' ? 'bg-brand-100 text-brand-700' : 'text-slate-400 hover:text-brand-600 hover:bg-brand-50'}`}
              title="Admin Panel"
            >
              <ShieldCheck className="w-5 h-5" />
            </button>

            <button 
              onClick={handleSignOut}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
               <span>© 2024 AutoStudio AI Inc.</span>
               <span className="hidden md:inline text-slate-300">|</span>
               <span className="flex items-center">
                 Made with <Heart className="w-3 h-3 text-red-500 mx-1" fill="currentColor" /> in Silicon Valley
               </span>
            </div>
            <div className="flex items-center space-x-6">
              <button onClick={() => setCurrentView('about')} className="hover:text-brand-600 transition-colors">
                About Us
              </button>
              <button onClick={() => setCurrentView('contact')} className="hover:text-brand-600 transition-colors">
                Contact Support
              </button>
              <a href="#" className="hover:text-brand-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}