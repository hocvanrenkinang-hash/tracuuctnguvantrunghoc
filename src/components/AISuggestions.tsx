import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Sparkles, 
  Send, 
  Loader2, 
  Brain, 
  Target, 
  Users, 
  Zap,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface SuggestionResult {
  bloom: string[];
  differentiation: string[];
  multipleIntelligences: string[];
  zpd: string[];
  summary: string;
}

export default function AISuggestions() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateSuggestions = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const model = "gemini-3-flash-preview";
      const prompt = `Bạn là một chuyên gia giáo dục am hiểu về Chương trình Giáo dục phổ thông 2018 môn Ngữ văn của Việt Nam.
Hãy gợi ý phương pháp giảng dạy cho đơn vị kiến thức sau: "${input}"

Yêu cầu phản hồi bằng tiếng Việt, định dạng JSON với cấu trúc sau:
{
  "bloom": ["danh sách các hoạt động theo các cấp độ nhận thức của Bloom (Nhận biết, Thông hiểu, Vận dụng, Phân tích, Đánh giá, Sáng tạo)"],
  "differentiation": ["danh sách các chiến thuật dạy học phân hóa cho các nhóm đối tượng học sinh khác nhau"],
  "multipleIntelligences": ["danh sách các hoạt động tích hợp thuyết đa trí tuệ (ngôn ngữ, logic, không gian, âm nhạc, vận động, tương tác, nội tâm, tự nhiên)"],
  "zpd": ["danh sách các biện pháp hỗ trợ (scaffolding) để đưa học sinh vào Vùng phát triển gần"],
  "summary": "Tóm tắt ngắn gọn lời khuyên sư phạm cốt lõi cho đơn vị kiến thức này"
}

Lưu ý: Các gợi ý phải thực tế, phù hợp với đặc thù môn Ngữ văn và bối cảnh lớp học tại Việt Nam.`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text) as SuggestionResult;
        setResult(parsed);
      }
    } catch (err) {
      console.error("AI Generation Error:", err);
      setError("Có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Input Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-600 p-2 rounded-xl text-white shadow-lg shadow-purple-100">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800">AI Trợ lý Sư phạm</h3>
            <p className="text-sm text-slate-500">Nhập đơn vị kiến thức để nhận gợi ý phương pháp giảng dạy hiện đại</p>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ví dụ: Biện pháp tu từ So sánh, Cách viết bài văn nghị luận xã hội, Đọc hiểu văn bản truyện ngắn..."
            className="w-full min-h-[120px] p-5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-700 resize-none"
          />
          <button
            onClick={generateSuggestions}
            disabled={loading || !input.trim()}
            className="absolute bottom-4 right-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-md shadow-purple-100"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang xử lý...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Gợi ý ngay
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-2xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Results Section */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-purple-100">
              <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Lời khuyên cốt lõi
              </h4>
              <p className="text-purple-50 leading-relaxed">
                {result.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bloom Card */}
              <ResultCard 
                title="Thang đo Bloom" 
                icon={Target} 
                color="blue" 
                items={result.bloom} 
                description="Các cấp độ nhận thức từ thấp đến cao"
              />
              
              {/* Differentiation Card */}
              <ResultCard 
                title="Dạy học phân hóa" 
                icon={Users} 
                color="emerald" 
                items={result.differentiation} 
                description="Chiến thuật cho từng nhóm đối tượng"
              />

              {/* Multiple Intelligences Card */}
              <ResultCard 
                title="Thuyết đa trí tuệ" 
                icon={Brain} 
                color="amber" 
                items={result.multipleIntelligences} 
                description="Tích hợp các loại hình thông minh"
              />

              {/* ZPD Card */}
              <ResultCard 
                title="Vùng phát triển gần (ZPD)" 
                icon={Sparkles} 
                color="rose" 
                items={result.zpd} 
                description="Hệ thống giàn giáo hỗ trợ học sinh"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!result && !loading && (
        <div className="py-12 text-center space-y-4">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
            <Brain className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            Nhập một đơn vị kiến thức để AI phân tích và đưa ra các gợi ý sư phạm chuyên sâu.
          </p>
        </div>
      )}
    </div>
  );
}

function ResultCard({ title, icon: Icon, color, items, description }: { 
  title: string, 
  icon: any, 
  color: 'blue' | 'emerald' | 'amber' | 'rose', 
  items: string[],
  description: string
}) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700 border-blue-100 icon-bg-blue-600',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-100 icon-bg-emerald-600',
    amber: 'bg-amber-50 text-amber-700 border-amber-100 icon-bg-amber-600',
    rose: 'bg-rose-50 text-rose-700 border-rose-100 icon-bg-rose-600',
  };

  const iconColor = {
    blue: 'bg-blue-600',
    emerald: 'bg-emerald-600',
    amber: 'bg-amber-600',
    rose: 'bg-rose-600',
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className={`px-6 py-4 border-b border-slate-100 flex items-center gap-3 ${colors[color].split(' icon-bg')[0]}`}>
        <div className={`${iconColor[color]} p-2 rounded-xl text-white shadow-sm`}>
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-slate-800">{title}</h4>
          <p className="text-[10px] opacity-70 font-medium uppercase tracking-wider">{description}</p>
        </div>
      </div>
      <div className="p-6 flex-1">
        <ul className="space-y-3">
          {items.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-sm text-slate-600 leading-relaxed group">
              <ChevronRight className={`w-4 h-4 shrink-0 mt-0.5 ${colors[color].split(' ')[1]} opacity-40 group-hover:opacity-100 transition-opacity`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
