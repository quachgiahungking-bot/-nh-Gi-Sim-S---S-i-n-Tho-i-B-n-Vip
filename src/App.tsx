import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, PhoneCall, Sparkles, Gem, BarChart3, TrendingUp, CalendarDays, Loader2, Share2, Facebook, MessageCircle, Link2, Send, ArrowRightLeft, X } from 'lucide-react';
import { detectPattern, estimatePrice, calculateFengShui, generateEvaluation, formatCurrency, SimAnalysisResult } from './sim-logic';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

type Tab = 'mobile' | 'landline';

import cosmicImpactCoin from './assets/images/cosmic_impact_coin_1779609232487.png';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('mobile');
  
  // Mobile State
  const [mobileNumber, setMobileNumber] = useState('');
  const [mobileBirth, setMobileBirth] = useState('');
  const [mobileResult, setMobileResult] = useState<SimAnalysisResult | null>(null);
  const [isMobileAnalyzing, setIsMobileAnalyzing] = useState(false);

  // Landline State
  const [landlineNumber, setLandlineNumber] = useState('');
  const [landlineBirth, setLandlineBirth] = useState('');
  const [landlineResult, setLandlineResult] = useState<SimAnalysisResult | null>(null);
  const [isLandlineAnalyzing, setIsLandlineAnalyzing] = useState(false);

  // Compare State
  const [showCompareDialog, setShowCompareDialog] = useState(false);
  const [compareInput, setCompareInput] = useState('');
  const [compareResult, setCompareResult] = useState<SimAnalysisResult | null>(null);
  const [isCompareAnalyzing, setIsCompareAnalyzing] = useState(false);

  const handleAnalyzeMobile = () => {
    if (!mobileNumber) return;
    setIsMobileAnalyzing(true);
    setMobileResult(null);
    
    // Simulate AI processing delay
    setTimeout(() => {
      const pattern = detectPattern(mobileNumber);
      const price = estimatePrice(mobileNumber);
      const fsScore = calculateFengShui(mobileNumber, mobileBirth);
      const evalText = generateEvaluation(mobileNumber, fsScore);
      
      setMobileResult({
        number: mobileNumber,
        pattern,
        price,
        fengShuiScore: fsScore,
        aiEvaluation: evalText
      });
      setIsMobileAnalyzing(false);
    }, 1500);
  };

  const handleAnalyzeLandline = () => {
    if (!landlineNumber) return;
    setIsLandlineAnalyzing(true);
    setLandlineResult(null);

    // Simulate AI processing delay
    setTimeout(() => {
      const pattern = detectPattern(landlineNumber);
      const price = estimatePrice(landlineNumber);
      const fsScore = calculateFengShui(landlineNumber, landlineBirth);
      const evalText = generateEvaluation(landlineNumber, fsScore);
      
      setLandlineResult({
        number: landlineNumber,
        pattern,
        price,
        fengShuiScore: fsScore,
        aiEvaluation: evalText
      });
      setIsLandlineAnalyzing(false);
    }, 1500);
  };

  const currentResult = activeTab === 'mobile' ? mobileResult : landlineResult;

  return (
    <div className="h-screen flex flex-col bg-bg-dark text-white font-sans selection:bg-gold-500/30 overflow-hidden">
      
      {/* Header */}
      <header className="h-[80px] border-b border-line flex items-center justify-between px-6 md:px-10 shrink-0">
        <div className="font-display text-lg md:text-xl tracking-[4px] text-gold-500 uppercase">
          Cosmic Feng Shui Stone
        </div>
        <div className="text-[10px] md:text-xs tracking-[1px] opacity-70 hidden md:block">
          ĐỊNH GIÁ SIM SỐ ĐẸP - SỐ ĐIỆN THOẠI BÀN SỐ ĐẸP TẠI VIỆT NAM
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[380px_1fr] bg-line gap-[1px] overflow-hidden min-h-0">
        
        {/* Sidebar */}
        <div className="bg-bg-dark p-6 md:p-10 flex flex-col gap-8 overflow-y-auto">
          <div>
            <h2 className="font-display text-2xl mb-2">Phân Tích AI</h2>
            <p className="text-[13px] text-text-dim leading-relaxed">
              Hệ thống định giá dựa trên 12 triệu điểm dữ liệu thị trường và thuật toán Kinh Dịch.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('mobile')}
              className={`flex-1 py-3 px-4 text-[10px] md:text-xs tracking-[2px] uppercase border ${
                activeTab === 'mobile' 
                  ? 'border-gold-500 text-gold-500 bg-gold-500/10' 
                  : 'border-[#333] text-text-dim hover:border-text-dim bg-transparent'
              } rounded transition-colors`}
            >
              SIM Di Động
            </button>
            <button
              onClick={() => setActiveTab('landline')}
              className={`flex-1 py-3 px-4 text-[10px] md:text-xs tracking-[2px] uppercase border ${
                activeTab === 'landline' 
                  ? 'border-gold-500 text-gold-500 bg-gold-500/10' 
                  : 'border-[#333] text-text-dim hover:border-text-dim bg-transparent'
              } rounded transition-colors`}
            >
              Số Điện Thoại Bàn
            </button>
          </div>

          {/* Tab Content (Inputs) */}
          <AnimatePresence mode="wait">
            
            {/* MOBILE TAB */}
            {activeTab === 'mobile' && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[2px] text-text-dim flex items-center gap-2">
                    <Phone className="w-3 h-3" /> Số Điện Thoại Cần Định Giá
                  </label>
                  <input
                    type="text"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 15))}
                    placeholder="09x, 08x, 03x..."
                    className="bg-[#111] border border-[#333] p-4 text-white font-sans text-base rounded focus:outline-none focus:border-gold-500 transition-colors placeholder:text-zinc-600"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[2px] text-text-dim flex items-center gap-2">
                    <CalendarDays className="w-3 h-3" /> Ngày Tháng Năm Sinh
                  </label>
                  <input
                    type="date"
                    value={mobileBirth}
                    onChange={(e) => setMobileBirth(e.target.value)}
                    className="bg-[#111] border border-[#333] p-4 text-white font-sans text-base rounded focus:outline-none focus:border-gold-500 transition-colors [color-scheme:dark]"
                  />
                </div>

                <button
                  onClick={handleAnalyzeMobile}
                  disabled={!mobileNumber || isMobileAnalyzing}
                  className="bg-gold-500 text-black border-none p-[18px] font-semibold text-[13px] uppercase tracking-[2px] mt-2 cursor-pointer hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 rounded"
                >
                  {isMobileAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {isMobileAnalyzing ? 'ĐANG KẾT NỐI AI...' : 'KÍCH HOẠT AI ĐỊNH GIÁ'}
                </button>
              </motion.div>
            )}

            {/* LANDLINE TAB */}
            {activeTab === 'landline' && (
              <motion.div
                key="landline"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[2px] text-text-dim flex items-center gap-2">
                    <PhoneCall className="w-3 h-3" /> Số Điện Thoại Bàn
                  </label>
                  <input
                    type="text"
                    value={landlineNumber}
                    onChange={(e) => setLandlineNumber(e.target.value.replace(/\D/g, '').slice(0, 15))}
                    placeholder="024, 028..."
                    className="bg-[#111] border border-[#333] p-4 text-white font-sans text-base rounded focus:outline-none focus:border-gold-500 transition-colors placeholder:text-zinc-600"
                  />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[2px] text-text-dim flex items-center gap-2">
                    <CalendarDays className="w-3 h-3" /> Ngày Thành Lập
                  </label>
                  <input
                    type="date"
                    value={landlineBirth}
                    onChange={(e) => setLandlineBirth(e.target.value)}
                    className="bg-[#111] border border-[#333] p-4 text-white font-sans text-base rounded focus:outline-none focus:border-gold-500 transition-colors [color-scheme:dark]"
                  />
                </div>

                <button
                  onClick={handleAnalyzeLandline}
                  disabled={!landlineNumber || isLandlineAnalyzing}
                  className="bg-gold-500 text-black border-none p-[18px] font-semibold text-[13px] uppercase tracking-[2px] mt-2 cursor-pointer hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 rounded"
                >
                  {isLandlineAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {isLandlineAnalyzing ? 'ĐANG KẾT NỐI AI...' : 'KÍCH HOẠT AI ĐỊNH GIÁ'}
                </button>
              </motion.div>
            )}

          </AnimatePresence>

          <div className="mt-2 border-t border-line pt-6">
             <div className="text-[10px] uppercase tracking-[2px] text-text-dim mb-4">Đặc điểm hệ thống</div>
             <div className="flex flex-wrap gap-2">
                <span className="bg-gold-500/10 border border-gold-500 text-gold-500 px-3 py-1 rounded-full text-[9px] uppercase tracking-[1px]">Data 12M+</span>
                <span className="bg-gold-500/10 border border-gold-500 text-gold-500 px-3 py-1 rounded-full text-[9px] uppercase tracking-[1px]">Realtime</span>
                <span className="bg-gold-500/10 border border-gold-500 text-gold-500 px-3 py-1 rounded-full text-[9px] uppercase tracking-[1px]">Kinh Dịch</span>
             </div>
          </div>

        </div>

        {/* Dashboard Area */}
        <div className="bg-bg-dark p-6 md:p-10 flex flex-col h-full overflow-y-auto relative">
          {currentResult ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-rows-[auto_1fr_auto] gap-8 h-full min-h-[600px]"
            >
               {/* Valuation panel & Sparkline */}
               <div className="flex flex-col gap-4">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="border-l border-gold-muted pl-5">
                      <div className="text-[11px] text-text-dim mb-2 uppercase tracking-[1px]">Định Giá VIP (Niêm Yết)</div>
                      <div className="font-display text-3xl md:text-[28px] text-gold-500">
                        {formatCurrency(currentResult.price.vip).replace(' VNĐ', '')} <span className="text-sm">VNĐ</span>
                      </div>
                   </div>
                   <div className="border-l border-gold-muted pl-5">
                      <div className="text-[11px] text-text-dim mb-2 uppercase tracking-[1px] flex items-center justify-between">
                        <span>Giá Thị Trường (Giao Dịch)</span>
                        <TrendingUp className="w-3 h-3 text-gold-500" />
                      </div>
                      <div className="font-display text-3xl md:text-[28px] text-gold-500 flex items-center justify-between">
                        <div>{formatCurrency(currentResult.price.market).replace(' VNĐ', '')} <span className="text-sm">VNĐ</span></div>
                      </div>
                   </div>
                   <div className="border-l border-gold-muted pl-5">
                      <div className="text-[11px] text-text-dim mb-2 uppercase tracking-[1px]">Thanh Khoản Nhanh</div>
                      <div className="font-display text-3xl md:text-[28px] text-gold-500">
                        {formatCurrency(currentResult.price.fast).replace(' VNĐ', '')} <span className="text-sm">VNĐ</span>
                      </div>
                   </div>
                 </div>
                 
                 <div className="h-[60px] w-full border border-[#1a1a1a] rounded p-2 relative flex items-center bg-[#0a0a0a]">
                    <div className="absolute top-2 left-3 text-[9px] uppercase tracking-[2px] text-text-dim z-10 font-mono">Real-time Tracker (30 Days) / API Connected</div>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={currentResult.price.trend}>
                        <YAxis domain={['auto', 'auto']} hide />
                        <Line type="monotone" dataKey="price" stroke="#D4AF37" strokeWidth={1.5} dot={false} isAnimationActive={true} />
                      </LineChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* Visual Area */}
               <motion.div 
                 animate={{ boxShadow: ['0 0 15px rgba(212,175,55,0.05)', '0 0 50px rgba(212,175,55,0.25)', '0 0 15px rgba(212,175,55,0.05)'] }}
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="bg-[radial-gradient(circle_at_center,#1a150a_0%,#050505_100%)] rounded-xl flex flex-col items-center justify-center relative border border-gold-500/30 p-8"
               >
                  <div className="bg-gold-500/10 border border-gold-500 text-gold-500 px-5 py-1.5 rounded-full text-[10px] md:text-xs uppercase tracking-[2px] mb-6">
                    {currentResult.pattern}
                  </div>
                  <div className="font-display text-4xl md:text-[72px] italic mb-6 bg-[linear-gradient(180deg,#fff_0%,#aaa_100%)] text-transparent bg-clip-text text-center break-all px-4">
                    {currentResult.number.replace(/(\d{3,4})(?=\d)/g, '$1 ')}
                  </div>
                  <div className="text-[10px] md:text-sm tracking-[2px] md:tracking-[3px] text-text-dim text-center px-4 max-w-xl uppercase leading-relaxed">
                    ĐẲNG CẤP THƯƠNG HIỆU SỐ S+
                  </div>
                  
                  <div className="absolute bottom-5 left-5 text-[10px] text-[#444] tracking-widest hidden md:block">
                    HASH: CFS-{currentResult.number.replace(/\D/g, '').slice(-4)}-VIP
                  </div>
               </motion.div>

               {/* Fengshui Grid */}
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-5 border-t border-line pt-8">
                  <div className="text-center">
                    <div className="w-[60px] h-[60px] border border-gold-500 rounded-full flex items-center justify-center mx-auto mb-3 font-display text-xl text-gold-500 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                      {currentResult.fengShuiScore}
                    </div>
                    <label className="text-[10px] uppercase tracking-[2px] text-text-dim block">Điểm AI</label>
                  </div>
                  <div className="text-center">
                    <div className="w-[60px] h-[60px] border border-[#333] rounded-full flex items-center justify-center mx-auto mb-3 font-display text-base text-gold-500">
                      Kim
                    </div>
                    <label className="text-[10px] uppercase tracking-[2px] text-text-dim block">Ngũ Hành</label>
                  </div>
                  <div className="text-center">
                    <div className="w-[60px] h-[60px] border border-[#333] rounded-full flex items-center justify-center mx-auto mb-3 font-display text-base text-gold-500">
                      Càn
                    </div>
                    <label className="text-[10px] uppercase tracking-[2px] text-text-dim block">Quẻ Dịch</label>
                  </div>
                  <div className="text-center">
                    <div className="w-[60px] h-[60px] border border-[#333] rounded-full flex items-center justify-center mx-auto mb-3 font-display text-base text-gold-500">
                      8/10
                    </div>
                    <label className="text-[10px] uppercase tracking-[2px] text-text-dim block">Cân Bằng</label>
                  </div>
               </div>

               {/* AI Evaluation */}
               <div className="bg-gold-500/5 border border-gold-500/20 rounded-xl p-6 relative overflow-hidden mt-2">
                 <div className="absolute top-0 left-0 w-1 h-full bg-gold-500"></div>
                 <h4 className="flex items-center gap-2 text-gold-500 font-semibold mb-3 uppercase tracking-[2px] text-xs">
                   <Sparkles className="w-4 h-4" /> Bình giảng phong thủy chuyên sâu
                 </h4>
                 <p className="text-[#ccc] leading-relaxed text-sm text-justify font-sans whitespace-pre-wrap">
                   {currentResult.aiEvaluation}
                 </p>
               </div>

               {/* Compare Action */}
               <div className="flex justify-center mt-2">
                 <button onClick={() => setShowCompareDialog(true)} className="flex items-center gap-3 border border-gold-500/50 bg-[#111] text-gold-500 px-6 py-4 rounded-xl text-[12px] font-semibold uppercase tracking-[2px] hover:bg-gold-500/10 hover:border-gold-500 transition-all w-full md:w-auto shadow-[0_4px_15px_rgba(212,175,55,0.1)]">
                   <ArrowRightLeft className="w-4 h-4" /> So sánh với số khác
                 </button>
               </div>

               {/* Share Buttons */}
               <div className="flex flex-col items-center gap-4 mt-4 pb-4">
                 <div className="text-[10px] uppercase tracking-[2px] text-text-dim flex items-center gap-2">
                   <Share2 className="w-3 h-3" /> Chia sẻ định giá đa nền tảng
                 </div>
                 <div className="flex flex-wrap justify-center gap-3">
                   <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')} className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#333] hover:bg-[#1877F2]/10 hover:border-[#1877F2] hover:text-[#1877F2] transition-colors text-xs tracking-wider">
                     <Facebook className="w-4 h-4" /> Facebook
                   </button>
                   <button onClick={() => window.open(`https://zalo.me/share`, '_blank')} className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#333] hover:bg-[#0068FF]/10 hover:border-[#0068FF] hover:text-[#0068FF] transition-colors text-xs tracking-wider">
                     <MessageCircle className="w-4 h-4" /> Zalo
                   </button>
                   <button onClick={() => alert('Đã mở liên kết chia sẻ Tiktok App!')} className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#333] hover:bg-zinc-800 hover:text-white transition-colors text-xs tracking-wider">
                     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                       <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.68a6.34 6.34 0 0 0 6.27 6.36 6.3 6.3 0 0 0 6.25-6.36V7.94a8.05 8.05 0 0 0 4.14 1.14V5.63a4.92 4.92 0 0 1-2.07-.44z"/>
                     </svg> Tiktok
                   </button>
                   <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Đã sao chép link!'); }} className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#333] hover:bg-gold-500/10 hover:border-gold-500 hover:text-gold-500 transition-colors text-xs tracking-wider">
                     <Link2 className="w-4 h-4" /> Sao chép Link
                   </button>
                 </div>
               </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1 flex flex-col items-center justify-center min-h-[400px]"
            >
               <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border border-gold-500/20 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(212,175,55,0.15)] overflow-hidden relative">
                 <img src={cosmicImpactCoin} referrerPolicy="no-referrer" alt="Cosmic Impact" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent mix-blend-overlay"></div>
               </div>
               <div className="font-display text-2xl md:text-3xl italic text-[#444] mb-3">Chờ phân tích dữ liệu</div>
               <div className="text-[10px] uppercase tracking-[2px] text-text-dim text-center">
                 Vui lòng nhập số điện thoại và kích hoạt AI để định giá
               </div>
            </motion.div>
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="h-[60px] border-t border-line flex items-center px-6 md:px-10 text-[10px] md:text-[11px] text-text-dim justify-between shrink-0 bg-bg-dark z-10">
        <div className="flex gap-10 uppercase tracking-[1px] overflow-hidden whitespace-nowrap">
          <span className="hidden md:inline">Vinaphone: <span className="text-gold-500">+1.2%</span></span>
          <span className="hidden md:inline">Đầu 090: <span className="text-gold-500">Săn tìm cao</span></span>
          <span>Lục Quý 8: <span className="text-gold-500">3.2 tỷ VNĐ</span></span>
          <span>Taxi 6868: <span className="text-gold-500">Ổn định</span></span>
        </div>
        <div className="flex gap-5 uppercase tracking-[1px] shrink-0 ml-4">
           <span className="hidden md:inline">Dữ liệu thời gian thực</span>
           <span>© 2024 CFS LUXURY</span>
        </div>
      </footer>

      {/* Compare Modal */}
      <AnimatePresence>
        {showCompareDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-bg-dark border border-line p-6 rounded-xl w-full max-w-4xl relative max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => { setShowCompareDialog(false); setCompareResult(null); setCompareInput(''); }} className="absolute top-4 right-4 text-text-dim hover:text-white p-2">
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-xl font-display text-gold-500 mb-6 uppercase tracking-widest text-center">So Sánh Định Giá & Phong Thủy</h3>
              
              {!compareResult ? (
                <div className="max-w-md mx-auto space-y-6 md:mt-10 md:mb-10">
                  <div className="text-center mb-6">
                    <p className="text-[10px] uppercase tracking-[2px] text-text-dim mb-2">Số đang xét</p>
                    <p className="text-2xl font-display text-white">{currentResult?.number}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-text-dim">Nhập số thứ 2 để đối chiếu</label>
                    <input
                      type="text"
                      value={compareInput}
                      onChange={(e) => setCompareInput(e.target.value.replace(/\D/g, '').slice(0, 15))}
                      placeholder="Nhập số điện thoại..."
                      className="w-full bg-[#111] border border-[#333] p-4 text-white font-sans text-base rounded focus:outline-none focus:border-gold-500 transition-colors placeholder:text-zinc-600"
                    />
                  </div>
                  <button
                    onClick={() => {
                      if(!compareInput) return;
                      setIsCompareAnalyzing(true);
                      setTimeout(() => {
                        const pattern = detectPattern(compareInput);
                        const price = estimatePrice(compareInput);
                        const fsScore = calculateFengShui(compareInput);
                        const evalText = generateEvaluation(compareInput, fsScore);
                        setCompareResult({
                          number: compareInput,
                          pattern,
                          price,
                          fengShuiScore: fsScore,
                          aiEvaluation: evalText
                        });
                        setIsCompareAnalyzing(false);
                      }, 1000);
                    }}
                    disabled={!compareInput || isCompareAnalyzing}
                    className="w-full bg-gold-500 text-black border-none p-[16px] font-semibold text-[13px] uppercase tracking-[2px] cursor-pointer hover:bg-gold-400 transition-colors disabled:opacity-50 flex justify-center items-center gap-2 rounded"
                  >
                     {isCompareAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                     {isCompareAnalyzing ? 'ĐANG PHÂN TÍCH...' : 'BẮT ĐẦU SO SÁNH'}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                  {/* Box 1 (currentResult) */}
                  <div className="bg-[#111] border border-gold-500/20 p-6 rounded-xl flex flex-col items-center relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-[2px] bg-gold-500/50"></div>
                     <div className="text-[10px] text-text-dim mb-2 uppercase tracking-[2px]">SỐ ĐANG XÉT</div>
                     <div className="text-3xl font-display mb-2">{currentResult?.number}</div>
                     <div className="text-[10px] bg-gold-500/10 text-gold-500 px-3 py-1 rounded-full uppercase tracking-widest mb-6 border border-gold-500/30">{currentResult?.pattern}</div>
                     
                     <div className="w-full space-y-4">
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Định giá VIP</span>
                         <span className="text-gold-400 font-display text-lg">{formatCurrency(currentResult?.price.vip || 0)}</span>
                       </div>
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Giá thị trường</span>
                         <span className="text-gold-400 font-display text-lg">{formatCurrency(currentResult?.price.market || 0)}</span>
                       </div>
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Thanh khoản nhanh</span>
                         <span className="text-gold-400 font-display text-lg">{formatCurrency(currentResult?.price.fast || 0)}</span>
                       </div>
                       <div className="flex items-center justify-between border-b border-[#222] pb-2 pt-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Điểm phong thủy</span>
                         <span className="text-white font-display text-2xl px-3 py-1 bg-[#222] rounded-lg border border-[#333]">{currentResult?.fengShuiScore} <span className="text-sm text-text-dim">/100</span></span>
                       </div>
                     </div>
                  </div>
                  
                  {/* Box 2 (compareResult) */}
                  <div className="bg-[#111] border border-[#333] p-6 rounded-xl flex flex-col items-center relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-[2px] bg-blue-500/50"></div>
                    <div className="text-[10px] text-text-dim mb-2 uppercase tracking-[2px]">SỐ ĐỐI CHIẾU</div>
                    <div className="text-3xl font-display mb-2">{compareResult?.number}</div>
                    <div className="text-[10px] bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full uppercase tracking-widest mb-6 border border-blue-500/30">{compareResult?.pattern}</div>
                    
                     <div className="w-full space-y-4">
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Định giá VIP</span>
                         <span className="text-blue-400 font-display text-lg">{formatCurrency(compareResult?.price.vip || 0)}</span>
                       </div>
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Giá thị trường</span>
                         <span className="text-blue-400 font-display text-lg">{formatCurrency(compareResult?.price.market || 0)}</span>
                       </div>
                       <div className="flex items-end justify-between border-b border-[#222] pb-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Thanh khoản nhanh</span>
                         <span className="text-blue-400 font-display text-lg">{formatCurrency(compareResult?.price.fast || 0)}</span>
                       </div>
                       <div className="flex items-center justify-between border-b border-[#222] pb-2 pt-2">
                         <span className="text-text-dim text-[10px] uppercase tracking-[2px]">Điểm phong thủy</span>
                         <span className="text-white font-display text-2xl px-3 py-1 bg-[#222] rounded-lg border border-[#333]">{compareResult?.fengShuiScore} <span className="text-sm text-text-dim">/100</span></span>
                       </div>
                     </div>
                  </div>
                  
                  <div className="md:col-span-2 flex justify-center mt-4">
                    <button
                       onClick={() => { setCompareResult(null); setCompareInput(''); }}
                       className="border border-[#333] text-zinc-300 px-6 py-3 rounded uppercase text-[10px] tracking-[2px] hover:bg-[#111] transition-colors flex items-center gap-2"
                    >
                      <ArrowRightLeft className="w-3 h-3" /> So sánh số khác
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
