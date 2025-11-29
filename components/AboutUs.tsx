import React from 'react';
import { ArrowLeft, Zap, Shield, Globe, Cpu, CarFront } from 'lucide-react';
import { Button } from './Button';

interface AboutUsProps {
  onBack: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Header / Nav */}
      <div className="mb-8">
        <button 
          onClick={onBack}
          className="flex items-center text-slate-500 hover:text-brand-600 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Studio
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative bg-slate-900 rounded-3xl overflow-hidden mb-16 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 to-slate-900/90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Car Studio" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
        <div className="relative z-20 px-8 py-20 md:py-32 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center p-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
            <Cpu className="w-4 h-4 text-brand-300 mr-2" />
            <span className="text-brand-100 text-xs font-bold tracking-wider uppercase">Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Reimagining <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">Automotive Photography</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            AutoStudio AI eliminates the need for expensive photoshoots. We empower dealerships to create billboard-quality marketing assets instantly using generative AI.
          </p>
        </div>
      </div>

      {/* Mission Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Why We Built AutoStudio</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Traditional car photography is slow, expensive, and logistically complex. We're changing the game by bringing the studio to your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <FeatureCard 
            icon={<Zap className="w-6 h-6 text-amber-500" />}
            title="Instant Turnaround"
            description="Generate professional assets in seconds, not days. Get your inventory listed online faster than the competition."
          />
          <FeatureCard 
            icon={<Globe className="w-6 h-6 text-blue-500" />}
            title="Infinite Locations"
            description="Place your vehicles in the Swiss Alps, a neon Tokyo street, or a minimalist studio without leaving the lot."
          />
          <FeatureCard 
            icon={<Shield className="w-6 h-6 text-emerald-500" />}
            title="Brand Consistency"
            description="Maintain a unified look across all your listings with preset scenarios tailored to your dealership's brand identity."
          />
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">10k+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Cars Processed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">500+</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Dealerships</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-slate-900 mb-2">99%</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Uptime</div>
            </div>
            <div className="border-none">
              <div className="text-4xl font-bold text-slate-900 mb-2">2.5s</div>
              <div className="text-sm text-slate-500 uppercase tracking-wide font-medium">Avg Generation</div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-50 rounded-2xl p-12 text-center border border-brand-100">
          <CarFront className="w-12 h-12 text-brand-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to upgrade your inventory?</h2>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">
            Join hundreds of forward-thinking dealerships using AutoStudio AI to drive more engagement and sales.
          </p>
          <div className="flex justify-center gap-4">
            <Button onClick={onBack} className="shadow-lg shadow-brand-500/20">
              Go to Studio
            </Button>
            <Button variant="outline" className="bg-white">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: any) => (
  <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
    <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">
      {description}
    </p>
  </div>
);
