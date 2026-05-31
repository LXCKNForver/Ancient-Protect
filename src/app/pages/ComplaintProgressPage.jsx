import { useNavigate } from "react-router";
import { TopNav } from "../routes";
import { Phone, MapPin, ChevronRight } from 'lucide-react';

export function ComplaintProgressPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#F9F6F0]">
      <TopNav title="处理进度" />
      
      <div className="flex-1 overflow-y-auto p-4 pb-8 space-y-4">
        
        {/* Header Card */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-[13px] text-[#6B746F]">投诉编号：GC20260418001</span>
            <span className="bg-[#2F6F5E]/10 text-[#2F6F5E] px-2.5 py-1 rounded-[6px] text-[12px] font-medium border border-[#2F6F5E]/20">
              处理中
            </span>
          </div>
          
          <h2 className="text-[16px] font-medium text-[#1F2523] mb-3 leading-relaxed">发现有人擅自在东巷老宅后墙开窗，可能破坏了承重结构。</h2>
          <div className="flex items-center gap-1.5 text-[12px] text-[#6B746F]">
            <MapPin size={14} className="text-[#8A9A5B] shrink-0" />
            <span>东巷12号陈氏古宅附近</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[16px] p-5 shadow-sm">
          <h3 className="text-[15px] font-medium text-[#1F2523] mb-6 flex items-center gap-2">
            <span className="w-1 h-3.5 bg-[#8A9A5B] rounded-full inline-block"></span>
            处理轨迹
          </h3>
          
          <div className="relative pl-[14px] space-y-8 before:absolute before:inset-y-2 before:left-[17px] before:w-[2px] before:bg-[#DDD6C8] before:z-0">
            
            {/* Step 1: Submitting (Current Active) */}
            <div className="relative z-10 flex gap-4 items-start">
              <div className="w-[8px] h-[8px] rounded-full bg-[#2F6F5E] ring-[4px] ring-[#2F6F5E]/20 mt-1.5 shrink-0 -ml-[3px]"></div>
              <div className="flex-1 -mt-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[14px] font-medium text-[#2F6F5E]">工作人员核实中</span>
                  <span className="text-[11px] text-[#6B746F]">今天 10:30</span>
                </div>
                <div className="bg-[#F9F6F0] p-3 rounded-lg border border-[#DDD6C8] mt-2 shadow-sm">
                  <p className="text-[12px] text-[#1F2523] leading-relaxed">
                    您好，村建办工作人员已前往现场核实情况，初步判断该行为未经过审批。已现场勒令停工，后续将根据调查结果依法处理。
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Accepted */}
            <div className="relative z-10 flex gap-4 items-start opacity-80">
              <div className="w-[8px] h-[8px] rounded-full bg-[#8A9A5B] mt-1.5 shrink-0 bg-white ring-[2px] ring-[#8A9A5B] -ml-[3px]"></div>
              <div className="flex-1 -mt-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[14px] font-medium text-[#1F2523]">村委会已受理</span>
                  <span className="text-[11px] text-[#6B746F]">昨天 16:45</span>
                </div>
                <p className="text-[12px] text-[#6B746F] mt-1">工单已分配至村镇建设办公室进行现场核查。</p>
              </div>
            </div>

            {/* Step 3: Submitted */}
            <div className="relative z-10 flex gap-4 items-start opacity-60">
              <div className="w-[8px] h-[8px] rounded-full bg-[#1F2523] mt-1.5 shrink-0 bg-white ring-[2px] ring-[#1F2523] -ml-[3px]"></div>
              <div className="flex-1 -mt-1">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[14px] font-medium text-[#1F2523]">线索已提交</span>
                  <span className="text-[11px] text-[#6B746F]">昨天 15:20</span>
                </div>
                <p className="text-[12px] text-[#6B746F] mt-1">系统已成功接收您的举报线索信息。</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Action */}
      <div className="p-4 bg-[#FFFDF8] border-t border-[#DDD6C8] shrink-0 pb-8">
        <button className="w-full bg-[#FFFDF8] border border-[#DDD6C8] text-[#1F2523] h-[48px] rounded-[12px] font-medium text-[16px] shadow-sm flex items-center justify-center gap-2 active:bg-[#F0F2F1] transition">
          <Phone size={18} />
          联系经办工作人员
        </button>
      </div>
    </div>
  );
}
