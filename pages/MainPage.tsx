
import React from 'react';
import Hero from '../components/Hero';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import { ICONS } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Week 1', users: 1200, behavior: 40 },
  { name: 'Week 2', users: 3200, behavior: 55 },
  { name: 'Week 3', users: 5100, behavior: 68 },
  { name: 'Week 4', users: 8400, behavior: 72 },
  { name: 'Week 5', users: 12500, behavior: 85 },
  { name: 'Week 6', users: 18400, behavior: 91 },
  { name: 'Week 7', users: 24000, behavior: 96 },
];

const MainPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      
      {/* Feature Highlights */}
      <section className="py-24 px-4 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#1E293B] border border-slate-800 rounded-2xl hover:border-[#00E5FF]/50 transition-all group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <ICONS.Database />
              </div>
              <h3 className="text-xl font-bold mb-4">월급날 자동 분배</h3>
              <p className="text-slate-400 leading-relaxed">
                용돈이나 수입이 들어오는 즉시 소비/저축/투자로 자동 격리됩니다. 감정에 휘둘리지 않는 자산 운용 프로세스.
              </p>
            </div>
            
            <div className="p-8 bg-[#1E293B] border border-slate-800 rounded-2xl hover:border-[#00E5FF]/50 transition-all group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <ICONS.Terminal />
              </div>
              <h3 className="text-xl font-bold mb-4">행동 트리거 알림</h3>
              <p className="text-slate-400 leading-relaxed">
                단순 광고가 아닙니다. 지출 임계치 도달 시 커널이 즉시 개입하여 행동을 교정하는 스마트 푸시 시스템.
              </p>
            </div>

            <div className="p-8 bg-[#1E293B] border border-slate-800 rounded-2xl hover:border-[#00E5FF]/50 transition-all group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#00E5FF]/10 text-[#00E5FF] rounded-xl mb-6 group-hover:scale-110 transition-transform">
                <ICONS.Shield />
              </div>
              <h3 className="text-xl font-bold mb-4">보상 검증 시스템</h3>
              <p className="text-slate-400 leading-relaxed">
                설정된 금융 행동 미션을 수행했는지 데이터로 자동 검증하고 실시간 리워드를 지급합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ArchitectureDiagram />

      {/* Data Visualization Section */}
      <section className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-6">데이터로 증명되는<br />금융 습관 업그레이드</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                사용자의 평균 저축률 34% 증가, 불필요 지출 21% 감소. 
                FinAction OS를 설치한 사용자는 더 이상 돈 관리에 스트레스 받지 않습니다.
              </p>
              <div className="grid grid-cols-2 gap-6 font-mono">
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div className="text-[#00E5FF] text-2xl font-bold">+340%</div>
                  <div className="text-slate-500 text-xs">INVESTMENT GROWTH</div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                  <div className="text-[#2979FF] text-2xl font-bold">-28%</div>
                  <div className="text-slate-500 text-xs">IMPULSE BUYING</div>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2 h-[400px] p-6 bg-[#1E293B] border border-slate-700 rounded-2xl shadow-2xl relative">
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00E5FF] rounded-full"></div>
                <span className="text-[10px] font-mono text-slate-500 uppercase">System Growth Metric</span>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #334155', borderRadius: '8px' }}
                    itemStyle={{ color: '#00E5FF', fontFamily: 'JetBrains Mono' }}
                  />
                  <Area type="monotone" dataKey="users" stroke="#00E5FF" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-16 border border-slate-800 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00E5FF] opacity-5 blur-[100px]"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-8 italic font-mono">FIN_ACTION_OS.dmg</h2>
            <p className="text-xl text-slate-400 mb-10">
              이미 12만 명의 Gen Alpha와 Z가<br />
              자신의 금융 운영체제를 업그레이드 했습니다.
            </p>
            <button className="px-12 py-5 bg-white text-[#0F172A] font-extrabold text-lg rounded-full hover:bg-[#00E5FF] transition-all transform hover:scale-105 shadow-xl">
              지금 설치하기 (무료)
            </button>
            <p className="mt-6 text-slate-500 text-sm font-mono tracking-tighter">
              v1.0.4-RELEASE | ARM64 & X86_64 SUPPORTED
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainPage;
