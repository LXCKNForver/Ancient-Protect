import { useNavigate } from "react-router";
import { TopNav } from "../routes";
import { Plus, CheckCircle2, ShieldAlert, Landmark, Building } from 'lucide-react';

export function MyBuildingsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#F9F6F0]">
      <TopNav title="我的古建档案" />
      
      <div className="flex-1 overflow-y-auto p-4 pb-8 space-y-4">
        
        {/* Main Building Card */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] overflow-hidden shadow-sm">
          <div className="h-[120px] bg-[#E8ECEB] relative">
            <img src="https://images.unsplash.com/photo-1775551273338-1c3ee1270a80?crop=entropy&cs=tinysrgb&fit=crop&w=800&h=400&q=80" alt="Building" className="w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F2523]/60 to-transparent"></div>
            <div className="absolute bottom-3 left-4 flex gap-2">
              <span className="bg-[#2F6F5E] text-white px-2 py-0.5 rounded text-[11px] font-medium shadow-sm">
                传统风貌建筑
              </span>
              <span className="bg-[#1F2523]/60 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[11px] shadow-sm">
                已确权
              </span>
            </div>
          </div>

          <div className="p-4">
            <h2 className="text-[18px] font-medium text-[#1F2523] mb-1 flex justify-between items-center">
              东巷老宅
            </h2>
            <div className="text-[12px] text-[#6B746F] mb-4 space-y-1.5 border-b border-[#DDD6C8]/50 pb-4">
              <p><span className="w-[70px] inline-block">产权人：</span>古村守护者 (100% 份额)</p>
              <p><span className="w-[70px] inline-block">产权证号：</span>晋G20210418****</p>
              <p><span className="w-[70px] inline-block">建筑面积：</span>186 平方米</p>
            </div>

            <div className="mb-4">
              <h3 className="text-[14px] font-medium text-[#1F2523] mb-2 flex items-center gap-1.5">
                <ShieldAlert size={16} className="text-[#8A9A5B]" />
                法定保护义务
              </h3>
              <ul className="text-[12px] text-[#6B746F] leading-relaxed pl-5 list-disc space-y-1">
                <li><strong className="text-[#1F2523] font-medium">不得擅自拆除、改建。</strong></li>
                <li>维护修缮须保持原有外观、色彩和结构形式。</li>
                <li>修缮前须向村建办或文保部门履行报备审批手续。</li>
              </ul>
            </div>

            <div className="bg-[#F0F2F1] rounded-lg p-3 flex justify-between items-center">
              <div className="flex items-center gap-2 text-[13px] text-[#1F2523] font-medium">
                <CheckCircle2 size={16} className="text-[#2F6F5E]" />
                违规记录
              </div>
              <span className="text-[12px] text-[#6B746F]">暂无违规</span>
            </div>
          </div>
        </div>

      </div>

      <div className="p-4 bg-[#FFFDF8] border-t border-[#DDD6C8] shrink-0 pb-8 flex gap-3">
        <button onClick={() => navigate('/legal/check')} className="flex-[2] bg-[#2F6F5E] text-white h-[48px] rounded-[12px] font-medium text-[16px] shadow-sm flex items-center justify-center gap-2 active:bg-[#2F6F5E]/90 transition">
          <Building size={18} />
          申请修缮报备
        </button>
        <button className="flex-1 bg-[#FFFDF8] border border-[#DDD6C8] text-[#1F2523] h-[48px] rounded-[12px] font-medium text-[14px] shadow-sm flex items-center justify-center gap-2 active:bg-[#F0F2F1] transition">
          <Plus size={18} />
          补充信息
        </button>
      </div>
    </div>
  );
}
