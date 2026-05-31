import { useNavigate } from "react-router";
import { TopNav } from "../routes";
import { Camera, ChevronRight } from 'lucide-react';

export function SubmitReportPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#F9F6F0]">
      <TopNav title="提交举报" />
      
      <div className="flex-1 overflow-y-auto p-4 pb-8 space-y-4">
        
        {/* Type */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] overflow-hidden">
          <div className="px-4 py-3 border-b border-[#DDD6C8] flex justify-between items-center bg-[#F0F2F1]/50">
            <span className="text-[14px] font-medium text-[#1F2523]">投诉类型</span>
            <div className="flex items-center gap-1 text-[14px] text-[#6B746F]">
              <span>古建破坏</span>
              <ChevronRight size={16} />
            </div>
          </div>
          
          <div className="px-4 py-3">
            <label className="block text-[14px] font-medium text-[#1F2523] mb-2">事件发生地点</label>
            <input 
              type="text" 
              placeholder="请填写详细地址，如：东巷12号陈氏古宅"
              className="w-full bg-[#F9F6F0] border border-[#DDD6C8] rounded-lg px-3 py-2.5 text-[14px] text-[#1F2523] outline-none focus:border-[#2F6F5E] transition-colors"
            />
          </div>
        </div>

        {/* Description */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] p-4">
          <label className="block text-[14px] font-medium text-[#1F2523] mb-2">问题描述</label>
          <textarea 
            placeholder="请详细描述问题发生的经过、涉及的人员和具体情况..."
            rows={4}
            className="w-full bg-[#F9F6F0] border border-[#DDD6C8] rounded-lg px-3 py-2.5 text-[14px] text-[#1F2523] outline-none focus:border-[#2F6F5E] transition-colors resize-none"
          ></textarea>
        </div>

        {/* Image Upload */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] p-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-[14px] font-medium text-[#1F2523]">上传图片证据</label>
            <span className="text-[12px] text-[#6B746F]">最多4张</span>
          </div>
          <div className="flex gap-2">
            <button className="w-[80px] h-[80px] bg-[#F9F6F0] border border-dashed border-[#DDD6C8] rounded-lg flex flex-col items-center justify-center gap-1 text-[#6B746F] active:bg-[#E8ECEB]">
              <Camera size={24} />
              <span className="text-[11px]">添加图片</span>
            </button>
          </div>
        </div>

        {/* Contact info */}
        <div className="bg-[#FFFDF8] border border-[#DDD6C8] rounded-[12px] p-4">
          <label className="block text-[14px] font-medium text-[#1F2523] mb-2">联系方式 (选填)</label>
          <input 
            type="tel" 
            placeholder="请输入手机号以便我们联系您核实情况"
            className="w-full bg-[#F9F6F0] border border-[#DDD6C8] rounded-lg px-3 py-2.5 text-[14px] text-[#1F2523] outline-none focus:border-[#2F6F5E] transition-colors"
          />
          
          <div className="mt-4 flex items-center justify-between">
            <span className="text-[14px] text-[#1F2523]">是否愿意公开反馈结果</span>
            {/* Toggle Switch */}
            <div className="w-[44px] h-[24px] bg-[#2F6F5E] rounded-full p-1 cursor-pointer transition-colors shadow-inner relative flex items-center">
              <div className="w-[18px] h-[18px] bg-white rounded-full shadow-sm transform translate-x-[20px] transition-transform"></div>
            </div>
          </div>
          <p className="text-[11px] text-[#6B746F] mt-1.5">公开后其他村民可见处理结果，将隐去您的个人信息</p>
        </div>
      </div>

      {/* Submit Button */}
      <div className="p-4 bg-[#FFFDF8] border-t border-[#DDD6C8] shrink-0 pb-8">
        <button onClick={() => navigate('/rights/progress')} className="w-full bg-[#2F6F5E] text-white h-[48px] rounded-[12px] font-medium text-[16px] shadow-sm active:bg-[#2F6F5E]/90 transition">
          提交举报
        </button>
      </div>
    </div>
  );
}
