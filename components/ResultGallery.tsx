import React from 'react';
import { Download, ExternalLink, Calendar, Ban } from 'lucide-react';
import { GeneratedImage } from '../types';

interface ResultGalleryProps {
  results: GeneratedImage[];
}

export const ResultGallery: React.FC<ResultGalleryProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="w-full h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <Calendar className="w-8 h-8 text-slate-300" />
        </div>
        <p className="text-lg font-medium">No designs generated yet</p>
        <p className="text-sm max-w-xs text-center mt-2">
          Select a scenario and generate images to see them appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8">
      {results.map((result) => (
        <div key={result.id} className="group relative bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
          <div className="aspect-square w-full bg-slate-100 relative overflow-hidden">
             {/* Comparison Slider Effect (Simplified as side-by-side on hover or just main image) */}
             {/* For now, just show result, maybe show source on hover? No, let's stick to result. */}
            <img 
              src={result.generatedImage} 
              alt={result.prompt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
               <a 
                href={result.generatedImage} 
                download={`gemini-brand-${result.id}.png`}
                className="inline-flex items-center justify-center w-full py-2 bg-white text-slate-900 font-medium rounded-lg hover:bg-slate-100 transition-colors"
               >
                 <Download className="w-4 h-4 mr-2" />
                 Download Image
               </a>
            </div>
          </div>
          
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-start justify-between">
              <div className="w-full">
                <div className="flex items-center justify-between mb-2">
                  <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-md ${result.type === 'preset' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {result.type === 'preset' ? 'Scenario Preset' : 'Custom Edit'}
                  </span>
                  <div className="text-xs text-slate-400">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 line-clamp-2 mb-2" title={result.prompt}>
                  <span className="font-medium text-slate-900">Prompt: </span>
                  {result.prompt}
                </p>

                {result.negativePrompt && (
                  <p className="text-xs text-slate-500 flex items-center mt-1">
                    <Ban className="w-3 h-3 mr-1 text-red-400" />
                    <span className="font-medium mr-1">Negative:</span> {result.negativePrompt}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};