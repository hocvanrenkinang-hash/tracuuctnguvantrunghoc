/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  PenTool, 
  Mic2, 
  Languages, 
  Library, 
  ChevronRight, 
  Info,
  GraduationCap,
  Filter,
  X,
  Lightbulb,
  BookMarked,
  Layout,
  Sparkles
} from 'lucide-react';
import { curriculumData } from './data/curriculum';
import { teachingMethods } from './data/teachingMethods';
import AISuggestions from './components/AISuggestions';

export default function App() {
  const [view, setView] = useState<'curriculum' | 'methods' | 'ai'>('curriculum');
  const [selectedGrade, setSelectedGrade] = useState<number>(6);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'reading' | 'writing' | 'speaking' | 'knowledge'>('all');
  const [selectedMethodCategory, setSelectedMethodCategory] = useState<'all' | 'reading' | 'writing' | 'speakingListening'>('all');

  const currentGradeData = useMemo(() => 
    curriculumData.find(d => d.grade === selectedGrade)!, 
    [selectedGrade]
  );

  const filteredCurriculum = useMemo(() => {
    if (!searchQuery) return currentGradeData;
    const query = searchQuery.toLowerCase();
    
    return {
      ...currentGradeData,
      reading: currentGradeData.reading.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.subsections.some(sub => sub.subtitle.toLowerCase().includes(query) || sub.items.some(i => i.toLowerCase().includes(query)))
      ),
      writing: currentGradeData.writing.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.subsections.some(sub => sub.subtitle.toLowerCase().includes(query) || sub.items.some(i => i.toLowerCase().includes(query)))
      ),
      speakingListening: currentGradeData.speakingListening.filter(s => 
        s.title.toLowerCase().includes(query) || 
        s.subsections.some(sub => sub.subtitle.toLowerCase().includes(query) || sub.items.some(i => i.toLowerCase().includes(query)))
      ),
      vietnameseKnowledge: currentGradeData.vietnameseKnowledge.filter(k => k.toLowerCase().includes(query)),
      literatureKnowledge: currentGradeData.literatureKnowledge.filter(k => k.toLowerCase().includes(query)),
      suggestedTexts: currentGradeData.suggestedTexts.filter(t => t.toLowerCase().includes(query))
    };
  }, [currentGradeData, searchQuery]);

  const filteredMethods = useMemo(() => {
    let methods = teachingMethods;
    if (selectedMethodCategory !== 'all') {
      methods = methods.filter(m => m.category === selectedMethodCategory);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      methods = methods.filter(m => 
        m.title.toLowerCase().includes(query) || 
        m.generalGuidance.toLowerCase().includes(query) ||
        m.details.some(d => d.title.toLowerCase().includes(query) || d.content.some(c => c.toLowerCase().includes(query)))
      );
    }
    return methods;
  }, [selectedMethodCategory, searchQuery]);

  const grades = [6, 7, 8, 9, 10, 11, 12];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 p-6 flex flex-col gap-8 sticky top-0 h-auto md:h-screen z-10 overflow-y-auto">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-200">
            <GraduationCap className="text-white w-6 h-6" />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-slate-800">Ngữ văn 2018</h1>
        </div>

        <nav className="flex flex-col gap-6">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Chế độ xem</p>
            <button
              onClick={() => setView('curriculum')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                view === 'curriculum' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Layout className="w-4 h-4" />
              <span className="text-sm font-medium">Tra cứu chương trình</span>
            </button>
            <button
              onClick={() => setView('methods')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                view === 'methods' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span className="text-sm font-medium">Phương pháp dạy học</span>
            </button>
            <button
              onClick={() => setView('ai')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                view === 'ai' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI Gợi ý sư phạm</span>
            </button>
          </div>

          {view === 'curriculum' && (
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-2">Chọn khối lớp</p>
              <div className="grid grid-cols-4 md:flex md:flex-col gap-1.5">
                {grades.map(g => (
                  <button
                    key={g}
                    onClick={() => setSelectedGrade(g)}
                    className={`flex items-center justify-center md:justify-start gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                      selectedGrade === g 
                        ? 'bg-emerald-50 text-emerald-700 font-semibold border border-emerald-100' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                    }`}
                  >
                    <span className="text-sm">Lớp {g}</span>
                    {selectedGrade === g && <ChevronRight className="hidden md:block ml-auto w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        <div className="mt-auto hidden md:block">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-emerald-600" />
              <p className="text-xs font-semibold text-slate-700">Hướng dẫn</p>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Ứng dụng hỗ trợ giáo viên tra cứu nhanh yêu cầu cần đạt để xây dựng mục tiêu bài học trong giáo án.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <header className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-1">
              {view === 'curriculum' ? `Chương trình Lớp ${selectedGrade}` : 
               view === 'methods' ? 'Phương pháp dạy học hiện đại' : 'AI Trợ lý Sư phạm'}
            </h2>
            <p className="text-slate-500 text-sm">
              {view === 'curriculum' 
                ? 'Chi tiết yêu cầu cần đạt và nội dung kiến thức cốt lõi' 
                : view === 'methods' 
                ? 'Hướng dẫn sư phạm cho các mạch kĩ năng'
                : 'Gợi ý phương pháp giảng dạy dựa trên các thuyết giáo dục hiện đại'}
            </p>
          </div>

          {view !== 'ai' && (
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
              <input 
                type="text"
                placeholder="Tìm kiếm nội dung..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-72 pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </header>

        {/* Filters/Tabs */}
        {view !== 'ai' && (
          <div className="max-w-5xl mx-auto mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {view === 'curriculum' ? (
              [
                { id: 'all', label: 'Tất cả', icon: Filter },
                { id: 'reading', label: 'Đọc hiểu', icon: BookOpen },
                { id: 'writing', label: 'Viết', icon: PenTool },
                { id: 'speaking', label: 'Nói & Nghe', icon: Mic2 },
                { id: 'knowledge', label: 'Kiến thức', icon: Languages },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? 'bg-emerald-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))
            ) : (
              [
                { id: 'all', label: 'Tất cả', icon: Filter },
                { id: 'reading', label: 'Dạy Đọc', icon: BookOpen },
                { id: 'writing', label: 'Dạy Viết', icon: PenTool },
                { id: 'speakingListening', label: 'Dạy Nói & Nghe', icon: Mic2 },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedMethodCategory(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedMethodCategory === tab.id 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))
            )}
          </div>
        )}

        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {view === 'curriculum' ? (
              <motion.div
                key={`curriculum-${selectedGrade}-${activeTab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-8"
              >
                {(activeTab === 'all' || activeTab === 'reading') && filteredCurriculum.reading.length > 0 && (
                  <DetailedSectionCard title="Kĩ năng Đọc" icon={BookOpen} color="emerald" data={filteredCurriculum.reading} />
                )}
                {(activeTab === 'all' || activeTab === 'writing') && filteredCurriculum.writing.length > 0 && (
                  <DetailedSectionCard title="Kĩ năng Viết" icon={PenTool} color="blue" data={filteredCurriculum.writing} />
                )}
                {(activeTab === 'all' || activeTab === 'speaking') && filteredCurriculum.speakingListening.length > 0 && (
                  <DetailedSectionCard title="Nói và Nghe" icon={Mic2} color="orange" data={filteredCurriculum.speakingListening} />
                )}
                {(activeTab === 'all' || activeTab === 'knowledge') && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <SimpleListCard title="Tiếng Việt" icon={Languages} color="indigo" items={filteredCurriculum.vietnameseKnowledge} />
                    <SimpleListCard title="Văn học" icon={Library} color="rose" items={filteredCurriculum.literatureKnowledge} />
                    <SimpleListCard title="Ngữ liệu gợi ý" icon={BookMarked} color="teal" items={filteredCurriculum.suggestedTexts} />
                  </div>
                )}
              </motion.div>
            ) : view === 'methods' ? (
              <motion.div
                key={`methods-${selectedMethodCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                {filteredMethods.map(method => (
                  <div key={method.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="bg-blue-600 p-2 rounded-xl text-white">
                          {method.category === 'reading' ? <BookOpen className="w-5 h-5" /> : 
                           method.category === 'writing' ? <PenTool className="w-5 h-5" /> : <Mic2 className="w-5 h-5" />}
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">{method.title}</h3>
                      </div>
                      <p className="text-slate-600 leading-relaxed italic border-l-4 border-blue-200 pl-4">
                        "{method.generalGuidance}"
                      </p>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                      {method.details.map((detail, idx) => (
                        <div key={idx} className="space-y-4">
                          <h4 className="font-bold text-slate-800 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500" />
                            {detail.title}
                          </h4>
                          <ul className="space-y-3">
                            {detail.content.map((item, i) => (
                              <li key={i} className="text-sm text-slate-600 flex gap-3 leading-relaxed">
                                <span className="text-blue-400 font-bold">•</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="ai-suggestions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <AISuggestions />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function DetailedSectionCard({ title, icon: Icon, color, data }: { title: string, icon: any, color: string, data: any[] }) {
  const colorClasses: Record<string, string> = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
  };

  const iconClasses: Record<string, string> = {
    emerald: 'bg-emerald-600',
    blue: 'bg-blue-600',
    orange: 'bg-orange-600',
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className={`px-8 py-5 border-b border-slate-100 flex items-center gap-3 ${colorClasses[color]}`}>
        <div className={`${iconClasses[color]} p-2 rounded-xl text-white shadow-sm`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-bold text-xl">{title}</h3>
      </div>
      <div className="p-8 space-y-10">
        {data.map((section, idx) => (
          <div key={idx} className="space-y-6">
            <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
              <span className={`w-1 h-4 rounded-full ${iconClasses[color]}`} />
              {section.title}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {section.subsections.map((sub: any, subIdx: number) => (
                <div key={subIdx} className="space-y-3">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sub.subtitle}</h5>
                  <ul className="space-y-3">
                    {sub.items.map((item: string, i: number) => (
                      <li key={i} className="flex gap-3 text-sm text-slate-600 leading-relaxed group">
                        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${iconClasses[color]} opacity-30 group-hover:opacity-100 transition-opacity`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SimpleListCard({ title, icon: Icon, color, items }: { title: string, icon: any, color: string, items: string[] }) {
  const colorClasses: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    rose: 'bg-rose-50 text-rose-700 border-rose-100',
    teal: 'bg-teal-50 text-teal-700 border-teal-100',
  };

  const iconClasses: Record<string, string> = {
    indigo: 'bg-indigo-600',
    rose: 'bg-rose-600',
    teal: 'bg-teal-600',
  };

  if (items.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden h-full">
      <div className={`px-6 py-4 border-b border-slate-100 flex items-center gap-3 ${colorClasses[color]}`}>
        <div className={`${iconClasses[color]} p-1.5 rounded-lg text-white`}>
          <Icon className="w-4 h-4" />
        </div>
        <h3 className="font-bold text-lg">{title}</h3>
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span 
              key={i} 
              className="px-3 py-1.5 bg-slate-50 text-slate-600 rounded-xl text-xs border border-slate-100 hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all cursor-default"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
