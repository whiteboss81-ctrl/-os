
import React from 'react';
import { ICONS } from '../constants';

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto py-20 px-4">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">SYSTEM ARCHITECTURE</h2>
        <p className="text-slate-400">데이터가 행동으로, 행동이 자산으로 변환되는 3계층 커널 구조</p>
      </div>

      <div className="grid gap-6">
        {/* Layer 3: UI/Interface */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00E5FF] to-blue-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative flex flex-col md:flex-row items-center gap-6 p-8 bg-[#1E293B] border border-slate-700 rounded-xl">
            <div className="w-16 h-16 flex items-center justify-center bg-[#00E5FF]/10 text-[#00E5FF] rounded-lg">
              <ICONS.Layers />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">INTERFACE LAYER</h3>
              <p className="text-slate-400 text-sm">사용자의 즉각적인 행동을 유도하는 트리거 알림 및 모바일 대시보드</p>
            </div>
            <div className="px-4 py-2 bg-slate-800 text-xs font-mono text-[#00E5FF] rounded border border-slate-700">
              L3_APPLICATION
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center h-8">
          <div className="w-px bg-gradient-to-b from-[#00E5FF] to-transparent"></div>
        </div>

        {/* Layer 2: Process */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative flex flex-col md:flex-row items-center gap-6 p-8 bg-[#1E293B] border border-slate-700 rounded-xl">
            <div className="w-16 h-16 flex items-center justify-center bg-blue-500/10 text-blue-400 rounded-lg">
              <ICONS.Activity />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">PROCESS ENGINE</h3>
              <p className="text-slate-400 text-sm">월급날 자동 분배 로직 및 미션-보상 검증 자동화 시스템</p>
            </div>
            <div className="px-4 py-2 bg-slate-800 text-xs font-mono text-blue-400 rounded border border-slate-700">
              L2_EXECUTABLE
            </div>
          </div>
        </div>

        {/* Connector */}
        <div className="flex justify-center h-8">
          <div className="w-px bg-gradient-to-b from-blue-600 to-transparent"></div>
        </div>

        {/* Layer 1: Kernel */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-[#00E5FF] rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative flex flex-col md:flex-row items-center gap-6 p-8 bg-[#1E293B] border border-slate-700 rounded-xl">
            <div className="w-16 h-16 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-lg">
              <ICONS.Cpu />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">FINANCIAL KERNEL</h3>
              <p className="text-slate-400 text-sm">사용자 금융 행동 데이터 저장소 및 핵심 리스크 필터링</p>
            </div>
            <div className="px-4 py-2 bg-slate-800 text-xs font-mono text-purple-400 rounded border border-slate-700">
              L1_SYSTEM_CORE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
