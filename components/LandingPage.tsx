import React from 'react';
import { CarFront, Sparkles, Zap, Image as ImageIcon, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from './Button';

interface LandingPageProps {
  onSignIn: () => void;
  onSignUp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSignIn, onSignUp }) => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-brand-200 selection:text-brand-900">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-600 to-brand-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <CarFront className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              AutoStudio <span className="text-brand-600">AI</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={onSignIn}
              className="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors hidden sm:block"
            >
              Sign In
            </button>
            <Button onClick={onSignUp} className="shadow-brand-500/25 shadow-md">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-100 rounded-full px-4 py-1.5 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-4 h-4 text-brand-600" />
            <span className="text-sm font-medium text-brand-900">New: Nano Banana 2.5 Model Integration</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Showroom Photography <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-cyan-500">
              Without the Studio
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Transform amateur car photos into premium dealership assets instantly using Generative AI. Increase click-through rates and sell faster.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Button onClick={onSignUp} className="h-14 px-8 text-lg w-full sm:w-auto shadow-xl shadow-brand-500/30">
              Start Creating Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <button onClick={onSignIn} className="h-14 px-8 text-lg font-semibold text-slate-700 hover:bg-slate-50 rounded-lg transition-colors w-full sm:w-auto">
              View Demo Gallery
            </button>
          </div>
        </div>

        {/* Hero Background Image */}
        <div className="absolute top-0 left-0 right-0 h-full w-full -z-10 overflow-hidden">
           <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-200/20 rounded-full blur-3xl"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-200/20 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Top Dealerships Choose AutoStudio</h2>
            <p className="text-lg text-slate-600">We replace expensive logistics with intelligent software, giving you full control over your inventory's visual appeal.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-amber-500" />}
              title="Instant Turnaround"
              description="Process hundreds of vehicles in minutes. No more waiting for photographers or weather conditions."
            />
            <FeatureCard 
              icon={<ImageIcon className="w-6 h-6 text-brand-500" />}
              title="Consistent Branding"
              description="Apply the same high-end showroom background to every car in your lot for a unified inventory page."
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-purple-500" />}
              title="AI Magic Editing"
              description="Remove reflections, tint windows, or change colors with simple text commands powered by Gemini."
            />
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-6">Professional results in 3 simple steps</h2>
               <div className="space-y-8">
                 <Step 
                   number="01" 
                   title="Upload Photo" 
                   desc="Take a photo of the car anywhere. Our AI identifies the vehicle and isolates it from the background." 
                 />
                 <Step 
                   number="02" 
                   title="Select Scenario" 
                   desc="Choose from our library of premium backgrounds like Luxury Showroom, Scenic Coast, or Minimalist Studio." 
                 />
                 <Step 
                   number="03" 
                   title="Generate & Download" 
                   desc="In seconds, get a high-resolution 4K marketing asset ready for your website or social media." 
                 />
               </div>
               <div className="mt-10">
                 <Button onClick={onSignUp} variant="outline" className="border-slate-300 text-slate-700">
                   Try it yourself
                 </Button>
               </div>
             </div>
             <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-cyan-400 rounded-2xl transform rotate-3 scale-105 opacity-20"></div>
                <img 
                  src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1600" 
                  alt="App Interface" 
                  className="relative rounded-2xl shadow-2xl border border-slate-200"
                />
                
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center space-x-4 animate-bounce-slow">
                   <div className="bg-emerald-100 p-2 rounded-full">
                     <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                   </div>
                   <div>
                     <div className="text-sm font-bold text-slate-900">Generation Complete</div>
                     <div className="text-xs text-slate-500">2.5s Processing Time</div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to upgrade your inventory?</h2>
          <p className="text-slate-300 text-lg mb-10">
            Join 500+ dealerships using AutoStudio AI to drive more engagement.
            <br />
            Start with 50 free credits today.
          </p>
          <Button onClick={onSignUp} className="h-14 px-8 text-lg bg-white text-slate-900 hover:bg-slate-100 hover:text-brand-700 shadow-xl">
            Create Free Account
          </Button>
          <p className="mt-6 text-sm text-slate-500">No credit card required • Cancel anytime</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
             <CarFront className="w-5 h-5 text-slate-400" />
             <span className="font-bold text-slate-700">AutoStudio AI</span>
          </div>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-brand-600">Privacy</a>
            <a href="#" className="hover:text-brand-600">Terms</a>
            <a href="#" className="hover:text-brand-600">Contact</a>
            <span className="text-slate-300">|</span>
            <span>© 2024</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: any) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-50 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">
      {description}
    </p>
  </div>
);

const Step = ({ number, title, desc }: any) => (
  <div className="flex items-start">
    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center mt-1">
      {number}
    </div>
    <div className="ml-6">
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600">{desc}</p>
    </div>
  </div>
);
