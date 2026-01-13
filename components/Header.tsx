
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COLORS } from '../constants';

const Header: React.FC = () => {
  const [cpuLoad, setCpuLoad] = useState(12);
  const [time, setTime] = useState(new Date().toLocaleTimeString('ko-KR', { hour12: false }));
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * (15 - 8 + 1) + 8));
      setTime(new Date().toLocaleTimeString('ko-KR', { hour12: false }));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ARCHITECTURE', path: '/architecture' },
    { name: 'FEATURES', path: '/features' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SUPPORT', path: '/support' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-[#1E293B] font-mono text-xs overflow-hidden">
      <div className="flex items-center justify-between px-4 h-10">
        <div className="flex items-center space-gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-2 h-2 bg-[#00E5FF] rounded-full animate-pulse"></div>
            <span className="font-bold tracking-widest text-[#00E5FF] group-hover:text-white transition-colors">FIN_ACTION_OS v1.0.4</span>
          </Link>
          
          <nav className="hidden md:flex ml-10 space-x-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`transition-colors hover:text-[#00E5FF] ${location.pathname === link.path ? 'text-[#00E5FF] underline underline-offset-4' : 'text-slate-400'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-slate-500">CPU:</span>
            <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#00E5FF] transition-all duration-1000" 
                style={{ width: `${cpuLoad}%` }}
              ></div>
            </div>
            <span className="text-slate-300 w-8">{cpuLoad}%</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-slate-500">MEM:</span>
            <span className="text-slate-300">4.2GB / 16GB</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#00E5FF]">{time}</span>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`w-1 h-3 ${i <= 4 ? 'bg-[#00E5FF]' : 'bg-slate-700'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
