import { useState, useRef } from 'react';

export default function UploadSection({ onFileSelected, acceptedTypes = "image/*,.pdf" }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelected(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all-custom active-scale-down bg-white/3 hover:bg-white/5 animate-pulse-glow ${
        isDragOver
          ? 'border-teal-accent bg-teal-accent/10 shadow-[0_0_15px_rgba(45,212,191,0.3)]'
          : 'border-teal-accent/40'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes}
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-teal-accent/10 rounded-full flex items-center justify-center filter drop-shadow-[0_0_8px_rgba(45,212,191,0.3)] select-none">
          <svg className="w-8 h-8 text-teal-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
      </div>
      
      <h3 className="text-lg font-bold font-heading text-text-primary mb-2">
        Drag and drop your file here
      </h3>
      <p className="text-text-muted text-sm font-body mb-3">or click to browse</p>
      <p className="text-xs text-text-muted/70 font-body">
        Supported formats: PDF, Images (JPEG, PNG)
      </p>
    </div>
  );
}
