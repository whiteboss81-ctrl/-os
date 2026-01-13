
import React from 'react';

const faqs = [
  { q: "실제 계좌 연동이 필요한가요?", a: "네, 오픈뱅킹 API를 통해 안전하게 계좌를 연동하여 자동 분배 시스템을 활성화할 수 있습니다." },
  { q: "미성년자도 가입할 수 있나요?", a: "물론입니다. Gen Alpha를 위해 법정대리인 동의 프로세스가 포함된 간편 가입을 지원합니다." },
  { q: "OS 삭제(탈퇴)는 언제든 가능한가요?", a: "시스템 설정 메뉴에서 언제든 설치를 해제할 수 있으며, 이 경우 모든 자동화 루틴이 중단됩니다." }
];

const SupportPage: React.FC = () => {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 font-mono">SYSTEM_SUPPORT</h1>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 bg-[#1E293B] border border-slate-700 rounded-xl hover:border-[#00E5FF] transition-all cursor-pointer">
            <h3 className="font-bold mb-2">User Manual</h3>
            <p className="text-slate-500 text-sm mb-4">OS 설치 및 사용법 완벽 가이드</p>
            <span className="text-[#00E5FF] text-xs font-mono">DOWNLOAD_PDF →</span>
          </div>
          <div className="p-6 bg-[#1E293B] border border-slate-700 rounded-xl hover:border-[#00E5FF] transition-all cursor-pointer">
            <h3 className="font-bold mb-2">API Reference</h3>
            <p className="text-slate-500 text-sm mb-4">개발자를 위한 확장성 가이드</p>
            <span className="text-[#00E5FF] text-xs font-mono">VIEW_DOCS →</span>
          </div>
          <div className="p-6 bg-[#1E293B] border border-slate-700 rounded-xl hover:border-[#00E5FF] transition-all cursor-pointer">
            <h3 className="font-bold mb-2">1:1 Hotline</h3>
            <p className="text-slate-500 text-sm mb-4">기술 지원팀과 실시간 연결</p>
            <span className="text-[#00E5FF] text-xs font-mono">OPEN_CHAT →</span>
          </div>
        </div>

        <section className="mb-20">
          <h2 className="text-2xl font-bold mb-8 font-mono tracking-tighter">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-[#1E293B] border border-slate-800 rounded-xl p-6">
                <summary className="list-none cursor-pointer flex justify-between items-center font-bold">
                  <span>Q. {f.q}</span>
                  <span className="text-[#00E5FF] group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 leading-relaxed pl-6 border-l border-slate-700">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="p-10 bg-slate-900 border border-slate-800 rounded-2xl">
          <h2 className="text-2xl font-bold mb-6">문의 사항 제출</h2>
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-500 text-xs font-mono mb-2">USER_NAME</label>
                <input type="text" className="w-full bg-[#1E293B] border border-slate-700 p-3 rounded focus:outline-none focus:border-[#00E5FF]" />
              </div>
              <div>
                <label className="block text-slate-500 text-xs font-mono mb-2">EMAIL_ADDRESS</label>
                <input type="email" className="w-full bg-[#1E293B] border border-slate-700 p-3 rounded focus:outline-none focus:border-[#00E5FF]" />
              </div>
            </div>
            <div>
              <label className="block text-slate-500 text-xs font-mono mb-2">MESSAGE_LOG</label>
              <textarea rows={5} className="w-full bg-[#1E293B] border border-slate-700 p-3 rounded focus:outline-none focus:border-[#00E5FF]"></textarea>
            </div>
            <button className="w-full py-4 bg-[#00E5FF] text-[#0F172A] font-bold rounded hover:bg-white transition-colors">
              메시지 전송 (SEND_SIGNAL)
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default SupportPage;
