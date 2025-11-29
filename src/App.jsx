import React, { useState, useEffect } from 'react';
import { Download, CheckCircle2, Menu, X, Check, CheckSquare, CalendarDays, TrendingUp, Star, Home, BarChart2, Settings, ChevronRight } from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const openPlayStore = () => {
    // 본인의 앱 패키지명으로 주소 확인 필요
    window.open('https://play.google.com/store/apps/details?id=com.jeongbyeongcheol.routine2024', '_blank');
  };

  // Tailwind 커스텀 컬러 설정 (JS에서 주입)
  useEffect(() => {
    if (window.tailwind) {
      window.tailwind.config = {
        theme: {
          extend: {
            colors: {
              primary: '#10B981', // Emerald 500
              primaryDark: '#059669', // Emerald 600
              bgSoft: '#ECFDF5', // Emerald 50
            }
          }
        }
      }
    }
  }, []);

  return (
    <div className="font-sans text-gray-800 bg-[#ECFDF5] min-h-screen flex flex-col">
      {/* 네비게이션 바 */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-[#10B981] text-white p-1.5 rounded-lg">
              <CheckCircle2 size={24} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">루틴</span>
          </div>

          {/* 데스크탑 메뉴 */}
          <div className="hidden md:flex space-x-8 items-center">
            <button onClick={() => scrollToSection('features')} className="text-gray-600 hover:text-[#10B981] transition font-medium">주요 기능</button>
            <button onClick={() => scrollToSection('reviews')} className="text-gray-600 hover:text-[#10B981] transition font-medium">사용자 후기</button>
            <button onClick={openPlayStore} className="bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2 rounded-full font-bold transition shadow-lg flex items-center gap-2">
              앱 다운로드 <Download size={16} />
            </button>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-600">
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* 모바일 메뉴 드롭다운 */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg border-t border-gray-100 flex flex-col p-4 space-y-4">
            <button onClick={() => scrollToSection('features')} className="text-left text-gray-600 font-medium py-2">주요 기능</button>
            <button onClick={() => scrollToSection('reviews')} className="text-left text-gray-600 font-medium py-2">사용자 후기</button>
            <button onClick={openPlayStore} className="bg-[#10B981] text-white py-3 rounded-lg font-bold text-center">앱 다운로드하기</button>
          </div>
        )}
      </nav>

      {/* 히어로 섹션 */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* 배경 장식 */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-0 left-0 -ml-20 -mt-20 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 z-10 text-center md:text-left">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              ✨ 갓생 살기 필수 앱
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              작심삼일은 이제 그만,<br />
              <span className="text-[#10B981]">매일의 성공</span>을 기록하세요
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              복잡한 기능은 뺐습니다.<br className="md:hidden" /> 오직 당신의 성장에만 집중하세요.<br className="hidden md:block" />
              <strong>루틴(Routine)</strong>이 당신의 하루를 응원합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button onClick={openPlayStore} className="flex items-center justify-center gap-3 bg-black text-white px-6 py-3.5 rounded-xl hover:bg-gray-800 transition shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8" />
              </button>
              <button onClick={() => alert("iOS 버전은 준비 중입니다!")} className="flex items-center justify-center gap-3 bg-gray-200 text-gray-500 px-6 py-3.5 rounded-xl cursor-not-allowed">
                <span className="font-bold">App Store</span> (준비중)
              </button>
            </div>
          </div>

          {/* 앱 목업 */}
          <div className="md:w-1/2 z-10 relative flex justify-center">
            <div className="relative border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl flex flex-col overflow-hidden">
              <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
              <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
              <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
              <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>

              <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white relative flex flex-col">
                {/* 앱 헤더 */}
                <div className="bg-white p-6 pb-2 pt-12">
                  <span className="text-gray-500 text-sm">11월 29일 (금)</span>
                  <h2 className="text-2xl font-bold text-gray-900 mt-1">오늘의 루틴 <span className="text-[#10B981]">80%</span></h2>
                </div>

                {/* 리스트 */}
                <div className="p-4 space-y-3 flex-1 overflow-hidden">
                  <div className="flex items-center p-4 bg-green-50 rounded-xl border border-green-100">
                    <div className="bg-[#10B981] text-white p-1 rounded-full mr-4"><Check size={16} /></div>
                    <div>
                      <h4 className="font-bold text-gray-800 decoration-slate-400">공복에 물 한 잔</h4>
                      <p className="text-xs text-green-600 font-bold">30일 연속 달성! 🔥</p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-green-50 rounded-xl border border-green-100">
                    <div className="bg-[#10B981] text-white p-1 rounded-full mr-4"><Check size={16} /></div>
                    <div>
                      <h4 className="font-bold text-gray-800">독서 30분 하기</h4>
                    </div>
                  </div>
                  <div className="flex items-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-full mr-4"></div>
                    <div>
                      <h4 className="font-bold text-gray-400">저녁 러닝 5km</h4>
                    </div>
                  </div>
                </div>

                {/* 탭바 */}
                <div className="border-t h-16 flex justify-around items-center text-gray-400 bg-white">
                  <div className="text-[#10B981] flex flex-col items-center"><Home size={20} /></div>
                  <div className="flex flex-col items-center"><BarChart2 size={20} /></div>
                  <div className="flex flex-col items-center"><Settings size={20} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 기능 소개 섹션 */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#10B981] font-bold tracking-wide uppercase mb-3">Key Features</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">단순함의 미학</h3>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              복잡한 설정은 필요 없습니다. 루틴 앱은 당신이 목표에만 집중할 수 있도록 돕습니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6 text-[#10B981]">
                <CheckSquare size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">직관적인 기록</h4>
              <p className="text-gray-600 leading-relaxed">터치 한 번으로 오늘의 할 일을 완료하세요. 복잡한 과정 없이 가장 빠르게 기록할 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6 text-blue-500">
                <CalendarDays size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">유연한 일정 관리</h4>
              <p className="text-gray-600 leading-relaxed">월/수/금 운동, 주말 독서 등 요일별로 다른 루틴을 자유롭게 설정할 수 있습니다.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition duration-300 border border-gray-100">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-sm mb-6 text-purple-500">
                <TrendingUp size={32} />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">성장 통계</h4>
              <p className="text-gray-600 leading-relaxed">주간, 월간 달성률을 한눈에 확인하세요. 쌓여가는 데이터를 보며 성취감을 느껴보세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 후기 섹션 */}
      <section id="reviews" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900">사용자들의 리얼 후기</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { user: "김OO 님", text: "복잡한 앱들에 지쳐서 정착했어요. 딱 필요한 기능만 있어서 너무 좋습니다." },
              { user: "이OO 님", text: "광고도 없고 디자인이 깔끔해서 눈이 편해요. 개발자님 감사합니다." },
              { user: "박OO 님", text: "통계 기능이 직관적이라 좋아요. 내가 얼마나 열심히 살았는지 한눈에 보여요." },
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex text-yellow-400 mb-3 space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-900">{review.user}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 다운로드 유도 */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-[#ECFDF5] border border-green-100 rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                지금 바로 <span className="text-[#10B981]">루틴</span>을 시작하세요
              </h2>
              <button onClick={openPlayStore} className="bg-[#10B981] hover:bg-[#059669] text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl transition transform hover:scale-105 flex items-center gap-2 mx-auto">
                구글 플레이스토어에서 다운로드 <ChevronRight />
              </button>
            </div>
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-green-200 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-200 rounded-full opacity-50 blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center gap-2 mb-4 text-white font-bold text-xl">
            <CheckCircle2 /> 루틴 (Routine)
          </div>
          <p className="text-sm">© 2025 Skyview Solution. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;