import { useNavigate } from "react-router";
import { AlertTriangle, Flag, Clock, ChevronRight, Phone, Scale } from 'lucide-react';

export function RightsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-full flex-col bg-[#F9F6F0] pb-6">
      <div className="pt-6 px-5 pb-4 bg-gradient-to-b from-[#E8ECEB] to-[#F9F6F0]">
        <h1 className="text-[24px] font-medium text-[#1F2523] mb-2">监督维权</h1>
        <p className="text-[13px] text-[#6B746F] leading-relaxed">
          发现古建破坏、消费纠纷或环境问题，可在此提交线索。我们将对您的信息严格保密。
        </p>
      </div>

      <div className="px-4 mt-2">
        <div className="flex flex-col gap-3">
          <button onClick={() => navigate('/rights/report')} className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-sm flex items-center justify-between active:bg-[#F0F2F1] transition">
            <div className="flex items-center gap-4">
              <div className="w-[48px] h-[48px] rounded-full bg-[#B4473D]/10 text-[#B4473D] flex items-center justify-center">
                <Flag size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-[16px] font-medium text-[#1F2523]">古建破坏举报</h3>
                <p className="text-[12px] text-[#6B746F] mt-1">擅自拆改、破坏风貌、违法施工</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-[#DDD6C8]" />
          </button>
          
          <button onClick={() => navigate('/rights/report')} className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-sm flex items-center justify-between active:bg-[#F0F2F1] transition">
            <div className="flex items-center gap-4">
              <div className="w-[48px] h-[48px] rounded-full bg-[#2F6F5E]/10 text-[#2F6F5E] flex items-center justify-center">
                <AlertTriangle size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-[16px] font-medium text-[#1F2523]">消费维权投诉</h3>
                <p className="text-[12px] text-[#6B746F] mt-1">民宿乱收费、餐饮欺客、劣质商品</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-[#DDD6C8]" />
          </button>
          
          <button onClick={() => navigate('/rights/progress')} className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-sm flex items-center justify-between active:bg-[#F0F2F1] transition">
            <div className="flex items-center gap-4">
              <div className="w-[48px] h-[48px] rounded-full bg-[#8A9A5B]/15 text-[#8A9A5B] flex items-center justify-center">
                <Clock size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-[16px] font-medium text-[#1F2523]">投诉进度查询</h3>
                <p className="text-[12px] text-[#6B746F] mt-1">查看已提交线索的处理状态</p>
              </div>
            </div>
            <ChevronRight size={20} className="text-[#DDD6C8]" />
          </button>
        </div>
      </div>

      {/* Quick Call */}
      <div className="mt-8 px-4">
        <h2 className="text-[15px] font-medium text-[#1F2523] mb-3 flex items-center gap-2">
          <span className="w-1 h-3.5 bg-[#B4473D] rounded-full inline-block"></span>
          快捷维权热线
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <button className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] p-3 flex items-center justify-center gap-2 active:bg-[#F0F2F1]">
            <Phone size={16} className="text-[#B4473D]" />
            <span className="text-[15px] font-medium text-[#1F2523]">12315</span>
          </button>
          <button className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] p-3 flex items-center justify-center gap-2 active:bg-[#F0F2F1]">
            <Phone size={16} className="text-[#B4473D]" />
            <span className="text-[15px] font-medium text-[#1F2523]">12345</span>
          </button>
        </div>
      </div>

      {/* Guide */}
      <div className="mt-8 px-4 mb-8">
        <h2 className="text-[15px] font-medium text-[#1F2523] mb-3 flex items-center gap-2">
          <span className="w-1 h-3.5 bg-[#2F6F5E] rounded-full inline-block"></span>
          维权指引
        </h2>
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] overflow-hidden">
          <button className="w-full flex justify-between items-center p-4 border-b border-[#DDD6C8] active:bg-[#F0F2F1] transition">
            <span className="text-[14px] text-[#1F2523]">遇到消费欺诈如何取证？</span>
            <ChevronRight size={18} className="text-[#6B746F]" />
          </button>
          <button className="w-full flex justify-between items-center p-4 border-b border-[#DDD6C8] active:bg-[#F0F2F1] transition">
            <span className="text-[14px] text-[#1F2523]">投诉工单一般处理流程</span>
            <ChevronRight size={18} className="text-[#6B746F]" />
          </button>
          <button className="w-full flex justify-between items-center p-4 active:bg-[#F0F2F1] transition">
            <span className="text-[14px] text-[#1F2523]">何时可以申请法律援助？</span>
            <ChevronRight size={18} className="text-[#6B746F]" />
          </button>
        </div>
      </div>
    </div>
  );
}
