import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (base64: string, mimeType: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, selectedImage, onClear }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onImageSelected(result, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  }, [onImageSelected]);

  if (selectedImage) {
    return (
      <div className="relative group w-full h-64 bg-slate-100 rounded-xl overflow-hidden border-2 border-slate-200 shadow-inner">
        <img 
          src={selectedImage} 
          alt="Selected source" 
          className="w-full h-full object-contain p-4"
        />
        <button 
          onClick={onClear}
          className="absolute top-2 right-2 p-2 bg-white/80 hover:bg-red-100 text-slate-600 hover:text-red-600 rounded-full shadow-sm transition-all"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="absolute bottom-2 right-2 text-xs bg-black/50 text-white px-2 py-1 rounded-md backdrop-blur-sm">
          Source Image
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer bg-slate-50
        ${isDragging 
          ? 'border-brand-500 bg-brand-50 scale-[0.99]' 
          : 'border-slate-300 hover:border-brand-400 hover:bg-slate-100'
        }`}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="flex flex-col items-center space-y-3 text-slate-500">
        <div className={`p-4 rounded-full bg-white shadow-sm ${isDragging ? 'text-brand-600' : 'text-slate-400'}`}>
          <Upload className="w-8 h-8" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-700">Click to upload</p>
          <p className="text-sm">or drag and drop your product image</p>
        </div>
        <div className="text-xs text-slate-400 mt-2">
          Supports PNG, JPG, WEBP
        </div>
      </div>
    </div>
  );
};
