"use client";

import { useCallback, useRef, useState } from "react";
import { Upload, ImageIcon, X, ScanLine } from "lucide-react";
import clsx from "clsx";

interface Props {
  onImageSelect: (base64: string, mimeType: string, preview: string) => void;
  onClear: () => void;
  preview: string | null;
  isAnalyzing: boolean;
}

export default function ImageUploader({
  onImageSelect,
  onClear,
  preview,
  isAnalyzing,
}: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const base64 = dataUrl.split(",")[1];
        onImageSelect(base64, file.type, dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="relative w-full">
      {preview ? (
        <div className="relative group">
          {/* Image preview */}
          <div
            className={clsx(
              "relative overflow-hidden rounded-xl border-2",
              isAnalyzing
                ? "border-amber-500/60 shadow-[0_0_25px_rgba(245,158,11,0.2)]"
                : "border-border-dim"
            )}
          >
            <img
              src={preview}
              alt="Scene to analyze"
              className="w-full object-cover max-h-[420px]"
            />

            {/* Scanning overlay */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/30">
                {/* Scan line */}
                <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-scan-line opacity-80" />

                {/* Corner brackets */}
                <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
                <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
                <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400" />

                {/* Scanning label */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/70 px-3 py-1.5 rounded-full">
                  <ScanLine className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span className="text-amber-400 text-xs font-mono tracking-widest uppercase">
                    Analyzing Scene
                  </span>
                </div>

                {/* Grid overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(245,158,11,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.3) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
              </div>
            )}
          </div>

          {/* Clear button */}
          {!isAnalyzing && (
            <button
              onClick={onClear}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 hover:bg-red-500/80 border border-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      ) : (
        /* Drop zone */
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
          className={clsx(
            "relative flex flex-col items-center justify-center gap-4 h-64 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200",
            isDragging
              ? "border-amber-500 bg-amber-500/5 scale-[1.01]"
              : "border-border-dim hover:border-amber-500/40 hover:bg-amber-500/3 bg-bg-card"
          )}
        >
          <div className="flex flex-col items-center gap-3 text-center px-6">
            <div className={clsx(
              "p-4 rounded-full transition-colors",
              isDragging ? "bg-amber-500/20" : "bg-white/5"
            )}>
              <ImageIcon className={clsx(
                "w-8 h-8 transition-colors",
                isDragging ? "text-amber-400" : "text-slate-400"
              )} />
            </div>
            <div>
              <p className="text-slate-300 font-medium">
                Drop a scene image here
              </p>
              <p className="text-slate-500 text-sm mt-1">
                or click to browse — JPG, PNG, WEBP supported
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
              <Upload className="w-3 h-3 text-amber-400" />
              <span className="text-amber-400 text-xs font-mono">UPLOAD IMAGE</span>
            </div>
          </div>

          {/* Animated corner decorations */}
          <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-slate-600" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-slate-600" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-slate-600" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-slate-600" />
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFileChange}
      />
    </div>
  );
}
