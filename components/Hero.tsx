
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [isBooted, setIsBooted] = useState(false);

  const logs = [
    "> Initializing FinAction Kernel...",
    "> Checking behavioral modules... OK",
    "> Establishing decentralized ledger connection...",
    "> Loading Gen-Alpha psychology matrices...",
    "> Mounting automated distribution engine...",
    "> System integrity check: 100%",
    "> Booting FinAction OS User Interface..."
  ];

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logs.length) {
        setBootLogs(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
        setTimeout(() => setIsBooted(true), 500);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex flex-col items-center justify-center py-20 px-4 overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1E293B] via-[#0F172A] to-[#0F172A]">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
      
      {!isBooted ? (
        <div className="w-full max-w-2xl font-mono text-sm space-y-2 p-8 border border-[#1E293B] bg-black/40 backdrop-blur rounded-lg">
          {bootLogs.map((log, i) => (
            <div key={i} className="text-[#00E5FF] animate-pulse">
              {log}
            </div>
          ))}
          <div className="w-full bg-slate-800 h-1 mt-4">
            <div className="bg-[#00E5FF] h-full animate-[loading_2s_ease-in-out_infinite]" style={{ width: `${(bootLogs.length / logs.length) * 100}%` }}></div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 text-center max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-block px-3 py-1 mb-6 text-xs font-mono tracking-widest text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30 rounded-full">
            NEO-FINANCIAL ARCHITECTURE
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight leading-tight">
            지식만 쌓는 교육은 멈추세요.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#2979FF]">
              금융 행동 OS를 설치하세요.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            교육이 아니라 시스템입니다. 의지력 대신 자동화를 믿으세요. 
            Z세대를 위한 완벽한 금융 자율 주행 플랫폼.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-[#00E5FF] text-[#0F172A] font-bold rounded-md hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
              내 금융 OS 부팅하기
            </button>
            <Link to="/architecture" className="px-10 py-4 bg-transparent border border-slate-700 text-slate-300 font-bold rounded-md hover:bg-slate-800 transition-all">
              아키텍처 살펴보기
            </Link>
          </div>
          
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-10">
            {[
              { label: 'ACTIVE USERS', val: '124,051' },
              { label: 'AUTO TRANSFERS', val: '$2.1M+' },
              { label: 'MISSION SUCCESS', val: '94.2%' },
              { label: 'Uptime', val: '99.9%' }
            ].map((stat, i) => (
              <div key={i} className="text-center font-mono">
                <div className="text-slate-500 text-xs mb-1">{stat.label}</div>
                <div className="text-xl font-bold text-white">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
