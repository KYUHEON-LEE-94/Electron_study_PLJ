'use client'
import { useState } from 'react';

export default function Home() {
    const [memo, setMemo] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('my-memo') || '';
        }
        return '';
    });

    const saveMemo = (val) => {
        setMemo(val);
        localStorage.setItem('my-memo', val);
    };

    // 🚀 버튼 클릭 함수: preload.js에서 정의한 이름을 그대로 사용합니다.
    const handleMinimize = () => {
        if (window.electronAPI) {
            window.electronAPI.minimize();
        }
    };

    const handleClose = () => {
        if (window.electronAPI) {
            window.electronAPI.close();
        }
    };

    return (
        <main className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-slate-200 p-6 overflow-hidden">
            {/* 🚀 상단 드래그 영역 */}
            <div
                className="h-10 flex items-center justify-between px-4 select-none"
                style={{ WebkitAppRegion: 'drag' }}
            >
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Quick Memo</span>
                </div>

                {/* 🚀 버튼 영역: 반드시 no-drag여야 클릭이 먹힙니다! */}
                <div className="flex gap-4" style={{ WebkitAppRegion: 'no-drag' }}>
                    <button
                        onClick={handleMinimize}
                        className="text-slate-400 hover:text-slate-600 p-2 transition-transform active:scale-90"
                    >
                        ⎯
                    </button>
                    <button
                        onClick={handleClose}
                        className="text-slate-400 hover:text-red-500 p-2 transition-transform active:scale-90"
                    >
                        ✕
                    </button>
                </div>
            </div>

            {/* 메모 영역 */}
            <div className="flex-1 relative group mt-2">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-200 to-yellow-400 rounded-3xl blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
                <textarea
                    className="relative w-full h-full p-6 bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl
                     text-slate-700 leading-relaxed outline-none resize-none transition-all
                     placeholder:text-slate-300 focus:ring-2 focus:ring-amber-200/50"
                    placeholder="어떤 생각을 하고 계신가요?"
                    value={memo}
                    onChange={(e) => saveMemo(e.target.value)}
                />
            </div>

            {/* 하단 정보 */}
            <div className="mt-4 flex justify-between items-center px-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  {memo.length} characters
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  Auto Saved
                </span>
            </div>
        </main>
    );
}