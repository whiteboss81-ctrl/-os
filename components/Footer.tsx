
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F172A] border-t border-slate-800 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-[#00E5FF] rounded-full"></div>
              <span className="font-bold tracking-widest text-xl text-white font-mono">FIN_ACTION_OS</span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              금융 교육을 넘어 행동을 설계하는 차세대 금융 OS. 
              우리는 지식 습득이 아닌 시스템 구축을 통해 실질적인 변화를 만듭니다.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">RESOURCES</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">OS Manual</a></li>
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">Whitepaper</a></li>
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">LEGAL</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#00E5FF] transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <div>© 2025 FIN_ACTION_OS. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-6">
            <span>STATUS: <span className="text-[#00E5FF]">SYSTEM_OK</span></span>
            <span>BUILD: v1.0.4-RELEASE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
