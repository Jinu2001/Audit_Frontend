import React from 'react';

/**
 * PagePreview Component
 * Renders a browser mockup containing:
 * 1. Pulsing wireframes and a moving laser scanner overlay during load/audit.
 * 2. The actual screenshot of the website once successfully loaded.
 */
export default function PagePreview({ loading, screenshot, url }) {
  // Format target display URL
  const displayUrl = url ? url.replace(/^https?:\/\//i, '') : 'example.com';

  return (
    <div className="w-full bg-surface border border-outline-variant/60 rounded-xl overflow-hidden shadow-md flex flex-col transition-all duration-300">
      {/* Browser Top Header */}
      <div className="bg-surface-container-high px-sm py-xs flex items-center justify-between border-b border-outline-variant/30 select-none">
        {/* Mock Window Controls */}
        <div className="flex gap-[6px] items-center">
          <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f56]"></div>
          <div className="w-[10px] h-[10px] rounded-full bg-[#ffbd2e]"></div>
          <div className="w-[10px] h-[10px] rounded-full bg-[#27c93f]"></div>
        </div>

        {/* Mock Address Bar */}
        <div className="bg-surface rounded-md px-md py-[2px] text-caption font-mono text-outline text-[11px] w-2/3 text-center truncate border border-outline-variant/10">
          {displayUrl}
        </div>

        {/* Placeholder spacer to balance layout */}
        <div className="w-10"></div>
      </div>

      {/* Browser Content Area */}
      <div className="relative bg-surface-container-lowest h-[300px] w-full overflow-hidden flex flex-col justify-start">
        {loading ? (
          /* AUDITING ACTIVE STATE: Scanning Laser & Wireframe */
          <div className="relative w-full h-full p-sm flex flex-col gap-sm select-none">
            {/* The Laser Scan Line */}
            <div className="absolute left-0 right-0 w-full h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_12px_#4e008e] animate-scan z-20 pointer-events-none"></div>
            
            {/* Ambient scan glow background */}
            <div className="absolute inset-0 bg-primary/5 pointer-events-none z-10"></div>

            {/* Mock Header wireframe */}
            <div className="flex justify-between items-center pb-sm border-b border-outline-variant/20">
              <div className="w-12 h-3 bg-primary-container/40 rounded animate-pulse"></div>
              <div className="flex gap-xs">
                <div className="w-8 h-2 bg-outline-variant/40 rounded animate-pulse"></div>
                <div className="w-8 h-2 bg-outline-variant/40 rounded animate-pulse"></div>
                <div className="w-8 h-2 bg-outline-variant/40 rounded animate-pulse"></div>
              </div>
            </div>

            {/* Mock Hero area wireframe */}
            <div className="flex flex-col items-center gap-xs my-xs text-center py-xs">
              <div className="w-3/4 h-4 bg-outline-variant/60 rounded animate-pulse"></div>
              <div className="w-1/2 h-3 bg-outline-variant/40 rounded animate-pulse"></div>
              <div className="flex gap-xs mt-xs">
                <div className="w-16 h-5 bg-primary-container/40 rounded animate-pulse"></div>
                <div className="w-16 h-5 bg-outline-variant/40 rounded animate-pulse"></div>
              </div>
            </div>

            {/* Mock Feature section wireframe */}
            <div className="grid grid-cols-3 gap-xs mt-xs">
              <div className="bg-surface-container-high/60 border border-outline-variant/10 rounded p-[6px] flex flex-col gap-[6px] animate-pulse">
                <div className="w-5 h-5 bg-secondary-container/40 rounded-full"></div>
                <div className="w-full h-2 bg-outline-variant/40 rounded"></div>
                <div className="w-3/4 h-[6px] bg-outline-variant/30 rounded"></div>
              </div>
              <div className="bg-surface-container-high/60 border border-outline-variant/10 rounded p-[6px] flex flex-col gap-[6px] animate-pulse">
                <div className="w-5 h-5 bg-secondary-container/40 rounded-full"></div>
                <div className="w-full h-2 bg-outline-variant/40 rounded"></div>
                <div className="w-3/4 h-[6px] bg-outline-variant/30 rounded"></div>
              </div>
              <div className="bg-surface-container-high/60 border border-outline-variant/10 rounded p-[6px] flex flex-col gap-[6px] animate-pulse">
                <div className="w-5 h-5 bg-secondary-container/40 rounded-full"></div>
                <div className="w-full h-2 bg-outline-variant/40 rounded"></div>
                <div className="w-3/4 h-[6px] bg-outline-variant/30 rounded"></div>
              </div>
            </div>

            {/* Progress indicators inside preview */}
            <div className="absolute bottom-xs left-1/2 -translate-x-1/2 z-20 bg-surface/90 border border-outline-variant/40 px-xs py-[2px] rounded-full text-[9px] font-semibold text-primary animate-bounce shadow">
              <span>SCANNING SITE DOM...</span>
            </div>
          </div>
        ) : screenshot ? (
          /* RESULT READY STATE: Show Captured Screenshot */
          <div className="w-full h-full overflow-y-auto group">
            <img 
              src={`data:image/jpeg;base64,${screenshot}`} 
              alt={`Audit preview of ${displayUrl}`}
              className="w-full object-cover origin-top transition-transform duration-700 ease-out" 
            />
          </div>
        ) : (
          /* STATIC FALLBACK STATE: Home or Missing Screen */
          <div className="w-full h-full flex flex-col items-center justify-center p-md text-center bg-surface-container-lowest">
            <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-outline mb-sm border border-outline-variant/20">
              <span className="material-symbols-outlined text-3xl">language</span>
            </div>
            <p className="text-body-md text-on-surface font-semibold">No Audit Previews</p>
            <p className="text-caption text-outline max-w-[200px] mt-xs">
              Enter a live website URL above to trigger a fresh page audit & visual preview scan.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
