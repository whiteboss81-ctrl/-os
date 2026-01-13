
import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 font-mono italic">Why "Behavior OS"?</h1>
        
        <div className="prose prose-invert max-w-none text-slate-400 space-y-8 text-lg leading-relaxed">
          <p>
            우리는 지난 수십 년간 아이들에게 '금융 지식'을 가르쳐왔습니다. 
            하지만 지식을 아는 것과 실제로 올바르게 행동하는 것은 완전히 다른 영역입니다.
          </p>
          
          <p>
            금융 문맹의 근본 원인은 지식의 부족이 아니라, <span className="text-white font-bold underline decoration-[#00E5FF]">행동을 통제하는 시스템의 부재</span>에 있습니다. 
            우리는 의지력을 소모하며 매순간 결정을 내리는 대신, 이미 세팅된 시스템 위에서 금융 생활이 '자율 주행'되어야 한다고 믿습니다.
          </p>

          <div className="p-8 bg-[#1E293B] border border-slate-700 rounded-xl my-12">
            <h3 className="text-white font-bold mb-4">OUR MISSION</h3>
            <p className="text-2xl text-[#00E5FF] font-mono leading-tight">
              "To install a high-performance financial operating system into every Gen Alpha and Z's digital life."
            </p>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6 font-mono">Development Roadmap</h2>
          <div className="space-y-6">
            {[
              { phase: 'Phase 01', title: 'Behavioral Kernel v1.0', status: 'COMPLETED' },
              { phase: 'Phase 02', title: 'Multi-Asset Integration', status: 'IN PROGRESS' },
              { phase: 'Phase 03', title: 'AI Advisory Layer', status: 'UPCOMING' },
              { phase: 'Phase 04', title: 'Global Settlement Network', status: 'PLANNING' }
            ].map((step, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-lg">
                <div className="flex gap-4 items-center">
                  <span className="text-xs font-mono text-slate-500">{step.phase}</span>
                  <span className="text-white font-bold">{step.title}</span>
                </div>
                <span className={`text-[10px] font-mono px-2 py-1 rounded ${step.status === 'COMPLETED' ? 'bg-[#00E5FF]/20 text-[#00E5FF]' : 'bg-slate-800 text-slate-500'}`}>
                  {step.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
