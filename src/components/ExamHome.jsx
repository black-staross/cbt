import React, { useState } from 'react';
import {
  Sparkles,
  Cpu,
  Database,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  BookOpen,
  Bookmark,
  BookX,
  Clock,
  Calendar,
  Infinity,
  Wrench,
  Landmark,
  SlidersHorizontal
} from 'lucide-react';

export default function ExamHome({
  exams = [],
  onStartExam,
  wrongNotesCountByExam = {},
  bookmarksCountByExam = {}
}) {
  // 상단 유형별 필터
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 현재 선택된 시험 ID (null이면 목록 탭, 선택되면 상세 설정 탭으로 전환)
  const [selectedExamId, setSelectedExamId] = useState(null);

  // 각 자격증별 선택된 연도/회차/과목 상태
  const [selectedYears, setSelectedYears] = useState({});
  const [selectedSessions, setSelectedSessions] = useState({});
  const [selectedSubjects, setSelectedSubjects] = useState({});

  const countByCat = (catId) => exams.filter(e => e.category === catId).length;
  const categories = [
    { id: 'all', label: `전체 (${exams.length})`, icon: Sparkles },
    { id: 'public', label: `공무원 / 한국사 (${countByCat('public')})`, icon: Landmark },
    { id: 'craftsman', label: `기능사 (${countByCat('craftsman')})`, icon: Wrench },
    { id: 'engineer', label: `기사 / 산업기사 (${countByCat('engineer')})`, icon: ShieldCheck },
    { id: 'it', label: `IT / 개발 (${countByCat('it')})`, icon: Cpu },
    { id: 'data', label: `데이터 (${countByCat('data')})`, icon: Database }
  ];

  const availableYears = ['2026', '2025', '2024', '2023', '2022', '2021', '2020'];

  const filteredExams = exams.filter(e => {
    if (selectedCategory === 'all') return true;
    return e.category === selectedCategory;
  });

  const selectedExam = exams.find(e => e.id === selectedExamId) || null;

  const handleSelectExam = (examId) => {
    setSelectedExamId(examId);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleBackToList = () => {
    setSelectedExamId(null);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleYearChange = (examId, yr) => {
    setSelectedYears(prev => ({ ...prev, [examId]: yr }));
  };

  const handleSessionChange = (examId, sessNum) => {
    setSelectedSessions(prev => ({ ...prev, [examId]: sessNum }));
  };

  const handleSubjectChange = (examId, subId) => {
    setSelectedSubjects(prev => ({ ...prev, [examId]: subId }));
  };

  // 각 시험별 연간 회차 목록 반환
  const getExamSessions = (examId) => {
    if (examId === 'sqld' || examId === 'adsp') {
      return [
        { num: 1, label: '제1회 (봄 검정)' },
        { num: 2, label: '제2회 (여름 검정)' },
        { num: 3, label: '제3회 (가을 검정)' },
        { num: 4, label: '제4회 (겨울 검정)' }
      ];
    }
    if (examId === 'history_adv') {
      return [
        { num: 1, label: '제1회 정기시험 (상반기)' },
        { num: 2, label: '제2회 정기시험 (상반기)' },
        { num: 3, label: '제3회 정기시험 (하반기)' },
        { num: 4, label: '제4회 정기시험 (하반기)' }
      ];
    }
    if (examId === 'local9_admin') {
      return [
        { num: 1, label: '제1회 지방직 기출형' },
        { num: 2, label: '제2회 국가·지방 연계형' },
        { num: 3, label: '제3회 개편기조 실전형' }
      ];
    }
    return [
      { num: 1, label: '제1회 정기검정' },
      { num: 2, label: '제2회 정기검정' },
      { num: 3, label: '제3회 정기검정' }
    ];
  };

  // ===========================================================================
  // [뷰 2] 시험 선택 시 전환되는 상세 설정 탭
  // ===========================================================================
  if (selectedExam) {
    const wrongCount = wrongNotesCountByExam[selectedExam.id] || 0;
    const bookmarkCount = bookmarksCountByExam[selectedExam.id] || 0;
    const currentYear = selectedYears[selectedExam.id] || '2026';
    const currentSession = selectedSessions[selectedExam.id] || 1;
    const currentSubject = selectedSubjects[selectedExam.id] || 'all';
    const sessions = getExamSessions(selectedExam.id);

    return (
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-7 space-y-4 overflow-x-hidden box-border">
        {/* 상단 탭 전환 바 (시험 목록 ↔ 상세 설정) */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex p-1 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xs min-w-0 max-w-full">
            <button
              type="button"
              onClick={handleBackToList}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>시험 목록</span>
            </button>

            <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-black border-2 border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/50 min-w-0">
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{selectedExam.name}</span>
            </div>
          </div>
        </div>

        {/* 상세 선택 메인 카드 */}
        <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden">
          {/* 시험 요약 헤더 */}
          <div className="p-4 sm:p-6 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-200/80 dark:border-white/10 space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                    {selectedExam.category_label}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {selectedExam.issuer} • {selectedExam.question_count}문항 • {selectedExam.time_limit}분
                  </span>
                </div>
                <h2 className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white break-keep">
                  {selectedExam.name}
                </h2>
              </div>

              {/* 오답노트 / 북마크 바로가기 아이콘 */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (wrongCount === 0) {
                      alert('저장된 오답 문제가 없습니다.');
                      return;
                    }
                    onStartExam(selectedExam.id, 'wrong');
                  }}
                  title="오답노트 복습"
                  className={`p-2 rounded-xl border transition-colors flex items-center justify-center cursor-pointer min-h-[36px] min-w-[36px] ${
                    wrongCount > 0
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500/50 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/40'
                      : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  <BookX className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (bookmarkCount === 0) {
                      alert('북마크한 문제가 없습니다.');
                      return;
                    }
                    onStartExam(selectedExam.id, 'bookmark');
                  }}
                  title="북마크 문제 복습"
                  className={`p-2 rounded-xl border transition-colors flex items-center justify-center cursor-pointer min-h-[36px] min-w-[36px] ${
                    bookmarkCount > 0
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500/50 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/40'
                      : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 transition-colors ${
                    bookmarkCount > 0 ? 'fill-blue-600 text-blue-600' : ''
                  }`} />
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep">
              {selectedExam.description}
            </p>
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              합격 기준: <span className="text-slate-700 dark:text-slate-200">{selectedExam.fail_criteria_description}</span>
            </div>
          </div>

          {/* 상세 선택 옵션 본문 */}
          <div className="p-4 sm:p-6 space-y-5">
            {/* 1단계: 기출연도 */}
            <div className="space-y-2 w-full">
              <div className="flex items-center text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>기출연도</span>
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2 w-full">
                {availableYears.map((yr) => {
                  const isSelected = currentYear === yr;
                  return (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => handleYearChange(selectedExam.id, yr)}
                      className={`py-2.5 px-1 rounded-xl text-xs font-bold text-center transition-colors cursor-pointer min-h-[38px] w-full flex items-center justify-center border ${
                        isSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-black'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-300'
                      }`}
                    >
                      <span>{yr}년</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2단계: 시험회차 */}
            <div className="space-y-2 w-full">
              <div className="flex items-center text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>시험회차</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
                {sessions.map((sess) => {
                  const isSessSelected = currentSession === sess.num;
                  return (
                    <button
                      key={sess.num}
                      type="button"
                      onClick={() => handleSessionChange(selectedExam.id, sess.num)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-colors text-center cursor-pointer break-keep leading-snug min-h-[40px] w-full flex items-center justify-center border ${
                        isSessSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-black'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-300'
                      }`}
                    >
                      <span>{sess.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3단계: 시험 과목 */}
            <div className="space-y-2 w-full">
              <div className="flex items-center text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>시험 과목</span>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full">
                <button
                  type="button"
                  onClick={() => handleSubjectChange(selectedExam.id, 'all')}
                  className={`p-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer min-h-[40px] w-full flex items-center justify-between border ${
                    currentSubject === 'all'
                      ? 'bg-blue-50/70 dark:bg-blue-950/40 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-black'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-300'
                  }`}
                >
                  <span className="font-bold">전체 과목</span>
                  <span className="font-mono text-[11px] opacity-75">{selectedExam.question_count}제</span>
                </button>

                {selectedExam.subjects && selectedExam.subjects.map((sub, sIdx) => {
                  const isSubSelected = currentSubject === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSubjectChange(selectedExam.id, sub.id)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer min-h-[40px] w-full flex items-center justify-between border ${
                        isSubSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-black'
                          : 'bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-slate-300'
                      }`}
                    >
                      <span className="truncate pr-1 break-keep text-left">{sIdx + 1}. {sub.name.replace(/^[0-9제]+\s*과목\s*/, '')}</span>
                      <span className="font-mono text-[11px] opacity-75 shrink-0">{sub.question_count}제</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4단계: 시험보기 / 연습하기 / 무제한 연습 액션 버튼 */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-white/10">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => onStartExam(
                    selectedExam.id,
                    'exam',
                    currentYear,
                    currentSubject === 'all' ? null : currentSubject,
                    currentSession
                  )}
                  className="py-3.5 px-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer min-h-[48px] break-keep text-center"
                >
                  <Play className="w-4 h-4 fill-current shrink-0" />
                  <span>시험보기</span>
                </button>

                <button
                  type="button"
                  onClick={() => onStartExam(
                    selectedExam.id,
                    'practice',
                    currentYear,
                    currentSubject === 'all' ? null : currentSubject,
                    currentSession
                  )}
                  className="py-3.5 px-4 border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-blue-500 hover:text-blue-600 text-slate-700 dark:text-slate-200 active:scale-[0.99] rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer min-h-[48px] break-keep text-center"
                >
                  <BookOpen className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>연습하기</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onStartExam(
                  selectedExam.id,
                  'unlimited',
                  'all',
                  currentSubject === 'all' ? null : currentSubject,
                  null
                )}
                className="w-full py-3.5 px-4 border-2 border-blue-600 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 active:scale-[0.99] rounded-xl sm:rounded-2xl text-xs sm:text-sm font-black transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer min-h-[48px] text-center"
              >
                <Infinity className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <span>무제한 연습</span>
                <span className="text-[11px] font-bold text-blue-500 dark:text-blue-300 opacity-90 hidden xs:inline">
                  • {currentSubject === 'all' ? '전체 과목 모든 기출 합치기' : `${selectedExam.subjects?.find(s => s.id === currentSubject)?.name?.replace(/^[0-9제]+\s*과목\s*/, '') || `${currentSubject}과목`} 모든 기출 합치기`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===========================================================================
  // [뷰 1] 기본 시험 목록 화면 (모바일 2열, 태블릿 3열, 데스크톱 4열 그리드)
  // ===========================================================================
  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-4 overflow-x-hidden box-border">
      {/* 상단 유형별 필터 바 */}
      <div className="w-full overflow-x-auto no-scrollbar flex justify-start sm:justify-center py-1">
        <div className="inline-flex p-1 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-white/10 shadow-xs shrink-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer min-h-[36px] sm:min-h-[38px] break-keep border ${
                  isActive
                    ? 'border-2 border-blue-600 text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40 shadow-xs'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1행 2열 이상(모바일 2열, 태블릿 3열, 데스크톱 4열) 컴팩트 시험 카드 그리드 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
        {filteredExams.map((exam, idx) => {
          const wrongCount = wrongNotesCountByExam[exam.id] || 0;
          const bookmarkCount = bookmarksCountByExam[exam.id] || 0;

          return (
            <div
              key={exam.id}
              role="button"
              tabIndex={0}
              onClick={() => handleSelectExam(exam.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleSelectExam(exam.id);
                }
              }}
              className="rounded-2xl bg-white/80 dark:bg-slate-900/60 hover:bg-white dark:hover:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-blue-500/60 dark:hover:border-blue-400/60 shadow-xs hover:shadow-md transition-all duration-150 p-3 sm:p-4 flex flex-col justify-between gap-2.5 cursor-pointer group active:scale-[0.985]"
            >
              {/* 상단: 번호 배지 + 카테고리 / 우측: 오답·북마크 아이콘 */}
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-[11px] font-black shrink-0 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 truncate">
                    {exam.category_label}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (wrongCount === 0) {
                        alert('저장된 오답 문제가 없습니다.');
                        return;
                      }
                      onStartExam(exam.id, 'wrong');
                    }}
                    title="오답노트 복습"
                    className={`p-1 rounded-lg border transition-colors flex items-center justify-center cursor-pointer ${
                      wrongCount > 0
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500/50 text-blue-600 hover:bg-blue-100'
                        : 'bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <BookX className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (bookmarkCount === 0) {
                        alert('북마크한 문제가 없습니다.');
                        return;
                      }
                      onStartExam(exam.id, 'bookmark');
                    }}
                    title="북마크 문제 복습"
                    className={`p-1 rounded-lg border transition-colors flex items-center justify-center cursor-pointer ${
                      bookmarkCount > 0
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500/50 text-blue-600 hover:bg-blue-100'
                        : 'bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 transition-colors ${
                      bookmarkCount > 0 ? 'fill-blue-600 text-blue-600' : ''
                    }`} />
                  </button>
                </div>
              </div>

              {/* 중단: 시험 제목 */}
              <div className="min-w-0 flex-1 flex items-center">
                <h3 className="text-[13px] sm:text-sm font-black tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 leading-snug break-keep line-clamp-2 transition-colors">
                  {exam.name}
                </h3>
              </div>

              {/* 하단: 문항수·시간 및 진입 화살표 */}
              <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-slate-100 dark:border-white/5 text-[10px] sm:text-[11px] font-medium text-slate-400 dark:text-slate-500">
                <span className="truncate">
                  {exam.question_count}문항 · {exam.time_limit}분
                </span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
