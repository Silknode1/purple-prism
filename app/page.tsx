'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState('');
  const [loading, setLoading] = useState(false);
  const [outputFormat, setOutputFormat] = useState('quick');
  const [depth, setDepth] = useState('standard');
  const [notionSaved, setNotionSaved] = useState(false);
  const [videoVersion, setVideoVersion] = useState<'v1' | 'v2'>('v1');
  const [deepResearchMode, setDeepResearchMode] = useState(false); // Browser automation mode
  const resultsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (resultsEndRef.current) {
      resultsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [results]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    setLoading(true);
    setResults('');
    setNotionSaved(false);

    try {
      const endpoint = deepResearchMode ? '/api/deep-research' : '/api/research';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, outputFormat, depth, deepResearchMode }),
      });

      if (!response.ok) throw new Error('Research failed');

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = JSON.parse(line.slice(6));
              if (data.text) {
                setResults(prev => prev + data.text);
              }
              if (data.notionSaved) {
                setNotionSaved(true);
              }
            }
          }
        }
      }
    } catch (error) {
      setResults('Error: ' + (error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Video Background with Enhanced Liquid Glass Effect */}
      <div className="absolute inset-0 -z-10">
        {/* Base Video Layer */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover brightness-75 contrast-110 saturate-110"
        >
          <source src={videoVersion === 'v1' ? '/purple-prism-bg.mp4' : '/purple-prism-bg-v2.mp4'} type="video/mp4" />
        </video>
        
        {/* Triple-Layer Liquid Glass Overlay */}
        {/* Layer 1: Deep Purple Gradient Base */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/85 via-purple-900/80 to-indigo-950/85" />
        
        {/* Layer 2: Radial Vignette for Depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(88,28,135,0.4)_100%)]" />
        
        {/* Layer 3: Noise Texture for Glass Effect */}
        <div 
          className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat'
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header with Animated Prism */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-4 mb-4">
            {/* Animated Purple Prism SVG */}
            <svg 
              width="60" 
              height="60" 
              viewBox="0 0 100 100" 
              className="animate-pulse-glow"
            >
              <defs>
                <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C4B5FD" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Prism Triangle */}
              <path 
                d="M 50 10 L 85 90 L 15 90 Z" 
                fill="url(#purpleGradient)" 
                stroke="#C4B5FD" 
                strokeWidth="2"
                filter="url(#glow)"
                className="animate-prism-float"
              />
              {/* Light Ray Entering */}
              <line x1="5" y1="50" x2="35" y2="50" stroke="white" strokeWidth="2" opacity="0.6" className="animate-light-enter" />
              {/* Refracted Rays Exiting */}
              <line x1="65" y1="50" x2="95" y2="30" stroke="#C4B5FD" strokeWidth="2" opacity="0.6" className="animate-light-exit-1" />
              <line x1="65" y1="50" x2="95" y2="50" stroke="#8B5CF6" strokeWidth="2" opacity="0.6" className="animate-light-exit-2" />
              <line x1="65" y1="50" x2="95" y2="70" stroke="#5B21B6" strokeWidth="2" opacity="0.6" className="animate-light-exit-3" />
            </svg>
            <h1 className="text-6xl font-bold text-white tracking-tight">
              Purple Prism
            </h1>
          </div>
          <p className="text-purple-200 text-lg">Multi-Domain Research Intelligence</p>
          <p className="text-purple-300/60 text-sm mt-2">Where knowledge converges</p>
          
          {/* Control Panel */}
          <div className="flex gap-3 mt-4 items-center justify-center">
            {/* Video Version Toggle */}
            <button
              onClick={() => setVideoVersion(v => v === 'v1' ? 'v2' : 'v1')}
              className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 text-purple-200 rounded-lg backdrop-blur-sm border border-purple-400/20 transition-all"
              title="Switch background video"
            >
              BG: {videoVersion === 'v1' ? 'Dynamic (120s)' : 'Dark (61s)'}
            </button>

            {/* Deep Research Mode Toggle */}
            <button
              onClick={() => setDeepResearchMode(!deepResearchMode)}
              className={`px-4 py-1.5 text-xs rounded-lg backdrop-blur-sm border transition-all ${
                deepResearchMode 
                  ? 'bg-purple-500/30 text-purple-100 border-purple-400 shadow-lg shadow-purple-500/30' 
                  : 'bg-white/5 hover:bg-white/10 text-purple-200 border-purple-400/20'
              }`}
              title="Enable autonomous browser research"
            >
              {deepResearchMode ? '🌐 Deep Research ON' : '⚡ Deep Research OFF'}
            </button>
          </div>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-4xl mx-auto mb-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-purple-400/20">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSearch(e);
                }
              }}
              placeholder="Enter your research query..."
              className="w-full bg-white/5 text-white placeholder-purple-300/50 rounded-xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-purple-400 border border-purple-400/20 resize-none"
              disabled={loading}
            />

            {/* Output Format Buttons */}
            <div className="mt-4 mb-4">
              <label className="text-purple-200 text-sm mb-2 block">Output Format:</label>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { id: 'quick', label: '⚡ Quick', desc: 'Fast overview' },
                  { id: 'notion', label: '📊 Notion', desc: 'Structured' },
                  { id: 'presentation', label: '🎯 Presentation', desc: 'Slides' },
                  { id: 'deepdoc', label: '📄 Deep Doc', desc: 'Comprehensive' },
                  { id: 'audio', label: '🎧 Audio', desc: 'Podcast-ready' },
                ].map((format) => (
                  <button
                    key={format.id}
                    type="button"
                    onClick={() => setOutputFormat(format.id)}
                    className={`p-3 rounded-lg transition-all duration-200 ${
                      outputFormat === format.id
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white/5 text-purple-200 hover:bg-white/10'
                    }`}
                    title={format.desc}
                  >
                    {format.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Depth Buttons */}
            <div className="mb-4">
              <label className="text-purple-200 text-sm mb-2 block">Research Depth:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'quick', label: '🏃 Quick', desc: '5 min scan' },
                  { id: 'standard', label: '🚶 Standard', desc: '15 min dive' },
                  { id: 'deep', label: '🏊 Deep', desc: '30+ min immersion' },
                ].map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setDepth(level.id)}
                    className={`p-3 rounded-lg transition-all duration-200 ${
                      depth === level.id
                        ? 'bg-purple-500 text-white shadow-lg scale-105'
                        : 'bg-white/5 text-purple-200 hover:bg-white/10'
                    }`}
                    title={level.desc}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-4 rounded-xl hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-purple-500/50"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  {deepResearchMode ? 'Autonomously researching...' : 'Refracting knowledge...'}
                </span>
              ) : (
                deepResearchMode ? '🌐 Deep Research' : 'Refract Knowledge'
              )}
            </button>
          </div>
        </form>

        {/* Results */}
        {results && (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-purple-400/20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Results</h2>
                {notionSaved && (
                  <span className="text-green-400 text-sm flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Saved to Notion
                  </span>
                )}
              </div>
              <div 
                className="text-purple-50 whitespace-pre-wrap overflow-y-auto max-h-[600px] prose prose-invert prose-purple max-w-none
                  [&::-webkit-scrollbar]:w-2
                  [&::-webkit-scrollbar-track]:bg-purple-900/20
                  [&::-webkit-scrollbar-thumb]:bg-purple-500/50
                  [&::-webkit-scrollbar-thumb]:rounded-full
                  [&::-webkit-scrollbar-thumb]:hover:bg-purple-500/70"
              >
                {results}
                <div ref={resultsEndRef} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.6)); }
          50% { filter: drop-shadow(0 0 20px rgba(196, 181, 253, 0.8)); }
        }
        @keyframes prism-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes light-enter {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        @keyframes light-exit-1 {
          0%, 100% { opacity: 0.4; stroke-dashoffset: 0; }
          50% { opacity: 0.8; stroke-dashoffset: 10; }
        }
        @keyframes light-exit-2 {
          0%, 100% { opacity: 0.5; stroke-dashoffset: 5; }
          50% { opacity: 0.9; stroke-dashoffset: 15; }
        }
        @keyframes light-exit-3 {
          0%, 100% { opacity: 0.3; stroke-dashoffset: 10; }
          50% { opacity: 0.7; stroke-dashoffset: 20; }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        .animate-prism-float {
          animation: prism-float 4s ease-in-out infinite;
        }
        .animate-light-enter {
          animation: light-enter 2s ease-in-out infinite;
        }
        .animate-light-exit-1 {
          animation: light-exit-1 3s ease-in-out infinite;
          stroke-dasharray: 10;
        }
        .animate-light-exit-2 {
          animation: light-exit-2 3.5s ease-in-out infinite;
          stroke-dasharray: 10;
        }
        .animate-light-exit-3 {
          animation: light-exit-3 4s ease-in-out infinite;
          stroke-dasharray: 10;
        }
      `}</style>
    </div>
  );
}
