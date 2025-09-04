import React, { useState, useEffect } from "react";

/** Backgrounds — served from public/images (absolute URLs) */
const backgrounds = {
  Luffy:  ["/images/luffy1.jpg","/images/luffy2.jpg","/images/luffy3.jpg"],
  Zoro:   ["/images/zoro1.jpg","/images/zoro2.jpg","/images/zoro3.jpg"],
  Nami:   ["/images/nami1.jpg","/images/nami2.jpg","/images/nami3.jpg"],
  Usopp:  ["/images/usopp1.jpg","/images/usopp2.jpg","/images/usopp3.jpg"],
  Sanji:  ["/images/sanji1.jpg","/images/sanji2.jpg","/images/sanji3.jpg"],
  Chopper:["/images/chopper1.jpg","/images/chopper2.jpg","/images/chopper3.jpg"],
  Robin:  ["/images/robin1.jpg","/images/robin2.jpg","/images/robin3.jpg"],
  Franky: ["/images/franky1.jpg","/images/franky2.jpg","/images/franky3.jpg"],
  Brook:  ["/images/brook1.jpg","/images/brook2.jpg","/images/brook3.jpg"],
  Jinbe:  ["/images/jinbe1.jpg","/images/jinbe2.jpg","/images/jinbe3.jpg"],
  Shanks: ["/images/shanks1.jpg","/images/shanks2.jpg"],
  Ace:    ["/images/ace1.jpg","/images/ace2.jpg"],
};

/** Enhanced vibrant themes with playful colors */
const themes = {
  Luffy:  { primary: "text-red-500",   panel: "bg-gradient-to-br from-yellow-300/40 to-red-400/30",   button: "bg-gradient-to-r from-red-500 to-yellow-500 hover:from-red-600 hover:to-yellow-600",   accent: "border-yellow-400", glow: "shadow-yellow-400/50" },
  Zoro:   { primary: "text-green-400", panel: "bg-gradient-to-br from-emerald-300/40 to-gray-700/30", button: "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700", accent: "border-green-400", glow: "shadow-green-400/50" },
  Nami:   { primary: "text-orange-400",panel: "bg-gradient-to-br from-blue-200/40 to-orange-300/30",  button: "bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600",  accent: "border-orange-400", glow: "shadow-orange-400/50" },
  Usopp:  { primary: "text-yellow-400",panel: "bg-gradient-to-br from-green-200/40 to-yellow-400/30", button: "bg-gradient-to-r from-yellow-500 to-green-500 hover:from-yellow-600 hover:to-green-600", accent: "border-yellow-400", glow: "shadow-yellow-400/50" },
  Sanji:  { primary: "text-blue-300",  panel: "bg-gradient-to-br from-gray-800/40 to-blue-400/30",    button: "bg-gradient-to-r from-blue-600 to-gray-800 hover:from-blue-700 hover:to-gray-900",     accent: "border-blue-400",   glow: "shadow-blue-400/50" },
  Chopper:{ primary: "text-pink-400",  panel: "bg-gradient-to-br from-pink-200/40 to-blue-300/30",    button: "bg-gradient-to-r from-pink-500 to-blue-500 hover:from-pink-600 hover:to-blue-600",     accent: "border-pink-400",   glow: "shadow-pink-400/50" },
  Robin:  { primary: "text-purple-400",panel: "bg-gradient-to-br from-purple-300/40 to-indigo-400/30",button: "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700", accent: "border-purple-400", glow: "shadow-purple-400/50" },
  Franky: { primary: "text-cyan-400",  panel: "bg-gradient-to-br from-cyan-300/40 to-red-400/30",     button: "bg-gradient-to-r from-cyan-500 to-red-500 hover:from-cyan-600 hover:to-red-600",       accent: "border-cyan-400",   glow: "shadow-cyan-400/50" },
  Brook:  { primary: "text-gray-300",  panel: "bg-gradient-to-br from-gray-700/40 to-purple-500/30",  button: "bg-gradient-to-r from-gray-700 to-purple-600 hover:from-gray-800 hover:to-purple-700", accent: "border-gray-300",   glow: "shadow-gray-300/50" },
  Jinbe:  { primary: "text-blue-400",  panel: "bg-gradient-to-br from-blue-300/40 to-teal-400/30",    button: "bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700",     accent: "border-blue-400",   glow: "shadow-blue-400/50" },
  Shanks: { primary: "text-red-400",   panel: "bg-gradient-to-br from-red-300/40 to-gray-500/30",     button: "bg-gradient-to-r from-red-600 to-gray-700 hover:from-red-700 hover:to-gray-800",       accent: "border-red-400",    glow: "shadow-red-400/50" },
  Ace:    { primary: "text-orange-400",panel: "bg-gradient-to-br from-orange-300/40 to-red-500/30",   button: "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700",    accent: "border-orange-400", glow: "shadow-orange-400/50" },
};

export default function OnePieceAuth() {
  const [character, setCharacter] = useState("Luffy");
  const [bgIndex, setBgIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [particles, setParticles] = useState([]);

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const theme = themes[character];
  const currentBackgrounds = backgrounds[character];

  // Background cycle with enhanced fade
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setBgIndex((p) => (p + 1) % currentBackgrounds.length);
        setFade(true);
      }, 800);
    }, 6000);
    return () => clearInterval(interval);
  }, [currentBackgrounds]);

  // Smooth zoom animation
  useEffect(() => {
    const zoomInterval = setInterval(() => {
      setZoom((p) => (p >= 1.1 ? 1 : p + 0.001));
    }, 50);
    return () => clearInterval(zoomInterval);
  }, []);

  // Floating particles effect
  useEffect(() => {
    const createParticle = () => ({
      id: Math.random(),
      x: Math.random() * 100,
      y: 110,
      size: Math.random() * 6 + 2,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.5,
    });

    setParticles(Array.from({ length: 8 }, createParticle));

    const animateParticles = setInterval(() => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        y: particle.y <= -10 ? 110 : particle.y - particle.speed,
        opacity: particle.y <= 20 ? particle.opacity * 0.98 : particle.opacity,
      })));
    }, 100);

    return () => clearInterval(animateParticles);
  }, [character]);

  // Enhanced form submission with loading
  const handleSubmit = async () => {
    setIsLoading(true);
    if (!email || !password || (!isLogin && !confirmPassword)) {
      setMessage("⚠️ Please fill all fields!");
      setIsLoading(false);
      return;
    }
    if (!isLogin && password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      setIsLoading(false);
      return;
    }
    await new Promise(r => setTimeout(r, 1500));
    setMessage(isLogin ? `🎉 Welcome aboard, ${email}!` : `✨ Account created for ${email}!`);
    setEmail(""); setPassword(""); setConfirmPassword("");
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ fontFamily: '"Comic Sans MS", cursive, sans-serif' }}>
      {/* Animated background */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `linear-gradient(45deg, rgba(0,0,0,0.3), rgba(0,0,0,0.1)), url(${currentBackgrounds[bgIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: fade ? 1 : 0.3,
          transform: `scale(${zoom}) rotate(${zoom > 1.05 ? 0.5 : 0}deg)`,
          filter: `brightness(${fade ? 1.2 : 0.8}) contrast(1.3) saturate(1.4)`,
          zIndex: -3,
        }}
      />

      {/* Halftone overlay (pure CSS, no image path) */}
      <div
        className="absolute inset-0 opacity-30 z-[-2]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(255,255,255,0.8) 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px',
        }}
      />

      {/* Dynamic color overlay */}
      <div 
        className="absolute inset-0 z-[-1] transition-all duration-1000"
        style={{
          background: `radial-gradient(ellipse at center, ${
            character === 'Luffy' ? 'rgba(255,215,0,0.1)' :
            character === 'Zoro' ? 'rgba(34,197,94,0.1)' :
            character === 'Nami' ? 'rgba(251,146,60,0.1)' :
            character === 'Chopper' ? 'rgba(244,114,182,0.1)' :
            'rgba(59,130,246,0.1)'
          } 0%, transparent 70%)`
        }}
      />

      {/* Floating particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className={`absolute rounded-full pointer-events-none z-0 ${themes[character].primary.replace('text-', 'bg-')}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px rgba(255,255,255,0.5)`,
          }}
        />
      ))}

      {/* Main auth panel */}
      <div className={`
        relative p-10 rounded-3xl shadow-2xl backdrop-blur-lg w-full max-w-md mx-4 z-10 
        ${theme.panel} ${theme.glow}
        border-2 ${theme.accent}
        transform transition-all duration-700 hover:scale-105
        animate-pulse-slow
      `}>
        <div className="text-center mb-8">
          <h1 className={`text-5xl font-black mb-4 ${theme.primary} transition-all duration-500 hover:scale-110`}
              style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3), -1px -1px 0px rgba(255,255,255,0.1)' }}>
            {isLogin ? "⚓ LOGIN ⚓" : "🏴‍☠️ JOIN CREW 🏴‍☠️"}
          </h1>
          <p className="text-white/80 text-lg font-semibold">
            {isLogin ? "Welcome back, Pirate!" : "Start your adventure!"}
          </p>
        </div>

        {/* Character selector */}
        <div className="mb-8">
          <label className="block text-white font-bold text-lg mb-3 text-center">🎭 Choose Your Character</label>
          <select
            value={character}
            onChange={(e) => setCharacter(e.target.value)}
            className={`
              w-full p-4 rounded-xl font-bold text-lg text-center
              bg-white/90 backdrop-blur-sm border-2 ${theme.accent}
              focus:outline-none focus:ring-4 focus:ring-current
              transition-all duration-300 hover:bg-white
              cursor-pointer shadow-lg
            `}
          >
            {Object.keys(themes).map((c) => (
              <option key={c} value={c} className="font-bold">{c}</option>
            ))}
          </select>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="email"
            placeholder="📧 Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-white/50 bg-white/80 backdrop-blur-sm
                       focus:outline-none focus:border-current focus:bg-white transition-all duration-300
                       text-lg font-semibold placeholder-gray-500 shadow-inner hover:shadow-lg hover:bg-white/90"
            disabled={isLoading}
          />
          <input
            type="password"
            placeholder="🔐 Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-white/50 bg-white/80 backdrop-blur-sm
                       focus:outline-none focus:border-current focus:bg-white transition-all duration-300
                       text-lg font-semibold placeholder-gray-500 shadow-inner hover:shadow-lg hover:bg-white/90"
            disabled={isLoading}
          />
          {!isLogin && (
            <input
              type="password"
              placeholder="🔒 Confirm password..."
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-white/50 bg-white/80 backdrop-blur-sm
                         focus:outline-none focus:border-current focus:bg-white transition-all duration-300
                         text-lg font-semibold placeholder-gray-500 shadow-inner hover:shadow-lg hover:bg-white/90"
              disabled={isLoading}
            />
          )}
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading}
          className={`w-full mt-6 p-4 rounded-xl font-black text-xl text-white
                      ${theme.button} transform transition-all duration-300 
                      hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/50
                      disabled:opacity-70 disabled:cursor-not-allowed shadow-lg border-2 border-white/30`}
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
        >
          {isLoading ? "…LOADING…" : (isLogin ? "⚡ SET SAIL! ⚡" : "🌟 JOIN ADVENTURE! 🌟")}
        </button>

        {message && (
          <div className={`mt-6 p-4 rounded-xl text-center font-bold text-lg bg-white/90 backdrop-blur-sm shadow-lg
                           transition-all duration-500 ${message.includes('⚠️') || message.includes('❌') ? 'text-red-600 border-2 border-red-300' : 'text-green-600 border-2 border-green-300'}`}>
            {message}
          </div>
        )}

        <p
          className="mt-8 text-center text-white/90 cursor-pointer font-bold text-lg hover:text-white transition-all duration-300 hover:scale-105 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20"
          onClick={() => { setIsLogin(!isLogin); setMessage(""); setEmail(""); setPassword(""); setConfirmPassword(""); }}
        >
          {isLogin ? "🆕 New Pirate? Join the Crew!" : "🏴‍☠️ Already a Pirate? Login!"}
        </p>
      </div>
    </div>
  );
}
