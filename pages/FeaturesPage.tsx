
import React from 'react';
import { ICONS } from '../constants';

const features = [
  {
    title: 'Salary Day Autopilot',
    desc: '수입이 발생하면 1초 이내에 지정된 소비/저축/비상금 계좌로 자동 분산됩니다.',
    icon: <ICONS.Activity />
  },
  {
    title: 'Behavioral Trigger',
    desc: '예산 범위를 벗어난 소비 시도가 감지되면 AI 커널이 개입하여 행동을 제한하거나 경고합니다.',
    icon: <ICONS.Terminal />
  },
  {
    title: 'Mission & Reward',
    desc: '금융 습관 형성을 위한 데일리 미션을 제공하고 완료 시 즉시 리워드를 지급합니다.',
    icon: <ICONS.Shield />
  },
  {
    title: 'Real-time Analytics',
    desc: '단순 지출 내역이 아닌, 자산 성장 속도와 행동 교정 점수를 실시간으로 분석합니다.',
    icon: <ICONS.Cpu />
  }
];

const FeaturesPage: React.FC = () => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-mono uppercase tracking-tighter">System Functions</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            FinAction OS가 제공하는 강력한 도구들은 당신의 금융 환경을 완전히 자동화합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {features.map((f, i) => (
            <div key={i} className="flex gap-6 p-10 bg-[#1E293B] border border-slate-700 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 font-mono text-slate-800 text-8xl font-black select-none group-hover:text-slate-700 transition-colors">
                0{i + 1}
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 flex items-center justify-center bg-[#00E5FF]/10 text-[#00E5FF] rounded-2xl mb-8 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed text-lg">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-black border-2 border-[#00E5FF]/30 rounded-2xl font-mono">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="ml-4 text-slate-500">AutoPilot_Execution_Routine.sh</span>
          </div>
          <div className="text-[#00E5FF] space-y-2">
            <div><span className="text-slate-600">01</span> [INFO] Monitoring incoming deposit event...</div>
            <div><span className="text-slate-600">02</span> [SUCCESS] Deposit detected: <span className="text-white">+KRW 500,000</span></div>
            <div><span className="text-slate-600">03</span> [RUN] Executing partition script <span className="text-yellow-400">'split_income.py'</span></div>
            <div><span className="text-slate-600">04</span> [DONE] 50% Moved to <span className="text-blue-400">Fixed_Expense</span></div>
            <div><span className="text-slate-600">05</span> [DONE] 30% Moved to <span className="text-green-400">Longterm_Savings</span></div>
            <div><span className="text-slate-600">06</span> [DONE] 20% Moved to <span className="text-purple-400">Investment_Pool</span></div>
            <div><span className="text-slate-600">07</span> [SUCCESS] Operation complete. Current balance optimized.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
