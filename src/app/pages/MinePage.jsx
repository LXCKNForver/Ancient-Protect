import { useNavigate } from "react-router";
import { User, Shield, MessageSquare, AlertTriangle, FileText, Bookmark, Settings, ChevronRight, MapPin } from 'lucide-react';

export function MinePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#F9F6F0]">
      {/* Header Profile */}
      <div className="bg-[#1F2523] pt-[44px] pb-8 px-5 rounded-b-[32px] shadow-sm shrink-0">
        <h1 className="text-[20px] font-medium text-white mb-6">我的</h1>
        <div className="flex items-center gap-4">
          <div className="w-[64px] h-[64px] rounded-full bg-[#FFFDF8] border-2 border-[#DDD6C8]/20 overflow-hidden shrink-0">
             <img src="https://images.unsplash.com/photo-1775551273338-1c3ee1270a80?crop=entropy&cs=tinysrgb&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-white mb-1">古村守护者</h2>
            <div className="flex items-center gap-1.5 text-[12px] text-[#DDD6C8]">
              <span className="bg-[#2F6F5E] px-2 py-0.5 rounded text-white font-medium">实名认证</span>
              <span>138****5678</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 -mt-4 relative z-10 space-y-4">
        
        {/* Main Entry */}
        <button onClick={() => navigate('/mine/buildings')} className="w-full bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex items-center justify-between active:bg-[#F0F2F1] transition">
          <div className="flex items-center gap-4">
            <div className="w-[44px] h-[44px] rounded-full bg-[#2F6F5E]/10 text-[#2F6F5E] flex items-center justify-center">
              <MapPin size={22} />
            </div>
            <div className="text-left">
              <h3 className="text-[16px] font-medium text-[#1F2523]">我的古建档案</h3>
              <p className="text-[12px] text-[#6B746F] mt-1">查看名下房屋法定保护义务与违规记录</p>
            </div>
          </div>
          <ChevronRight size={20} className="text-[#DDD6C8]" />
        </button>

        {/* Services Grid */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-4 shadow-sm">
          <div className="grid grid-cols-4 gap-y-4">
            <button onClick={() => navigate('/legal/ai-init')} className="flex flex-col items-center gap-2 group">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F0F2F1] flex items-center justify-center text-[#1F2523] group-active:bg-[#DDD6C8] transition">
                <MessageSquare size={20} />
              </div>
              <span className="text-[12px] text-[#1F2523]">我的咨询</span>
            </button>
            <button onClick={() => navigate('/rights/progress')} className="flex flex-col items-center gap-2 group">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F0F2F1] flex items-center justify-center text-[#1F2523] group-active:bg-[#DDD6C8] transition relative">
                <AlertTriangle size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-[#B4473D] rounded-full"></span>
              </div>
              <span className="text-[12px] text-[#1F2523]">我的投诉</span>
            </button>
            <button onClick={() => navigate('/legal/report/repair')} className="flex flex-col items-center gap-2 group">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F0F2F1] flex items-center justify-center text-[#1F2523] group-active:bg-[#DDD6C8] transition">
                <FileText size={20} />
              </div>
              <span className="text-[12px] text-[#1F2523]">合规报告</span>
            </button>
            <button onClick={() => navigate('/legal/contracts')} className="flex flex-col items-center gap-2 group">
              <div className="w-[40px] h-[40px] rounded-full bg-[#F0F2F1] flex items-center justify-center text-[#1F2523] group-active:bg-[#DDD6C8] transition">
                <Bookmark size={20} />
              </div>
              <span className="text-[12px] text-[#1F2523]">合同收藏</span>
            </button>
          </div>
        </div>

        {/* Other List */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] overflow-hidden shadow-sm">
          <button className="w-full flex justify-between items-center p-4 border-b border-[#DDD6C8] active:bg-[#F0F2F1] transition">
            <div className="flex items-center gap-3">
              <Shield size={18} className="text-[#8A9A5B]" />
              <span className="text-[15px] text-[#1F2523]">隐私与服务协议</span>
            </div>
            <ChevronRight size={18} className="text-[#DDD6C8]" />
          </button>
          <button className="w-full flex justify-between items-center p-4 active:bg-[#F0F2F1] transition">
            <div className="flex items-center gap-3">
              <Settings size={18} className="text-[#6B746F]" />
              <span className="text-[15px] text-[#1F2523]">系统设置</span>
            </div>
            <ChevronRight size={18} className="text-[#DDD6C8]" />
          </button>
        </div>

      </div>
    </div>
  );
}
