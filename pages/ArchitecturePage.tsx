
import React from 'react';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

const ArchitecturePage: React.FC = () => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-6 font-mono tracking-tight underline decoration-[#00E5FF]">SYSTEM_ARCHITECTURE.v1</h1>
          <p className="text-xl text-slate-400 leading-relaxed">
            FinAction OS는 기존의 '학습 중심' 금융 교육 모델을 '시스템 중심' 행동 설계 모델로 재정의합니다. 
            의지력에 의존하지 않는 자동화된 금융 습관을 형성하기 위해 3단계 구조로 설계되었습니다.
          </p>
        </div>

        <ArchitectureDiagram />

        <div className="space-y-12 mt-20">
          <section className="p-8 border-l-4 border-[#00E5FF] bg-[#1E293B]">
            <h2 className="text-2xl font-bold mb-4 font-mono">01. KERNEL (THE CORE)</h2>
            <p className="text-slate-400 leading-relaxed">
              모든 금융 행동의 근간이 되는 데이터 레이어입니다. 사용자의 계좌 정보, 소비 패턴, 
              그리고 행동 트리거가 저장되며 외부의 해킹으로부터 철저히 보호됩니다.
            </p>
          </section>

          <section className="p-8 border-l-4 border-[#2979FF] bg-[#1E293B]">
            <h2 className="text-2xl font-bold mb-4 font-mono">02. PROCESSOR (THE ENGINE)</h2>
            <p className="text-slate-400 leading-relaxed">
              커널에서 넘어온 데이터를 기반으로 실제 자금 흐름을 제어합니다. 
              월급날 자동분배, 정기 저축, 투자 리밸런싱 등 미리 정의된 알고리즘에 따라 '행동'을 실행합니다.
            </p>
          </section>

          <section className="p-8 border-l-4 border-purple-500 bg-[#1E293B]">
            <h2 className="text-2xl font-bold mb-4 font-mono">03. INTERFACE (THE HUMAN)</h2>
            <p className="text-slate-400 leading-relaxed">
              인간과 시스템이 만나는 지점입니다. 복잡한 차트 대신 직관적인 트리거 알림과 
              미션 수행 대시보드를 통해 사용자가 올바른 결정을 내리도록 가이드합니다.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ArchitecturePage;
