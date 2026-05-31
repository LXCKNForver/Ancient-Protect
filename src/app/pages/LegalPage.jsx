import { useNavigate } from "react-router";
import {
  BookOpen,
  ChevronRight,
  Clock,
  FileCheck2,
  FileText,
  MessageSquare,
} from "lucide-react";

const legalCards = [
  {
    title: "AI 法律问答",
    description: "智能助手 24 小时在线答疑，快速梳理常见法律问题",
    icon: MessageSquare,
    iconClassName: "bg-[#2F6F5E]/10 text-[#2F6F5E]",
    path: "/legal/ai-init",
  },
  {
    title: "合规自检助手",
    description: "评估修缮、经营与流转项目的合规风险",
    icon: FileCheck2,
    iconClassName: "bg-[#2F6F5E]/10 text-[#2F6F5E]",
    path: "/legal/check",
  },
  {
    title: "合同模板库",
    description: "下载宅基地、租赁合作等常用标准协议模板",
    icon: FileText,
    iconClassName: "bg-[#8A9A5B]/15 text-[#8A9A5B]",
    path: "/legal/contracts",
  },
  {
    title: "法律科普",
    description: "了解古建修缮、宅基地、民宿经营等常见法律知识",
    icon: BookOpen,
    iconClassName: "bg-[#B4473D]/10 text-[#B4473D]",
    path: "/legal/articles",
  },
];

export function LegalPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-full flex-col bg-[#F9F6F0] pb-6">
      <div className="bg-gradient-to-b from-[#E8ECEB] to-[#F9F6F0] px-5 pb-4 pt-6">
        <h1 className="mb-2 text-[24px] font-medium text-[#1F2523]">法护古建</h1>
        <p className="text-[13px] leading-relaxed text-[#6B746F]">
          遇到古建修缮、宅基地、民宿经营、合同纠纷等问题，可先从这里开始，获取一站式法律服务和普法指引。
        </p>
      </div>

      <div className="mt-2 px-4">
        <div className="grid grid-cols-2 gap-3">
          {legalCards.map((card) => {
            const Icon = card.icon;

            return (
              <button
                key={card.title}
                type="button"
                onClick={() => navigate(card.path)}
                className="flex flex-col gap-3 rounded-[16px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] active:bg-[#F0F2F1]"
              >
                <div
                  className={`flex h-[40px] w-[40px] items-center justify-center rounded-full ${card.iconClassName}`}
                >
                  <Icon size={20} />
                </div>
                <div className="text-left">
                  <h3 className="mb-1 text-[15px] font-medium text-[#1F2523]">{card.title}</h3>
                  <p className="text-[12px] text-[#6B746F]">{card.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 px-4">
        <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">常见法律问题</h2>
        <div className="divide-y divide-[#DDD6C8] rounded-[16px] border border-[#DDD6C8] bg-[#FFFDF8]">
          {[
            "传统村落保护范围内的老房子能否拆旧重建？",
            "村民之间私下签订的宅基地转让协议是否有效？",
            "古建筑修缮申请补助资金需要满足哪些条件？",
            "租用古民居开民宿，消防责任应当由谁承担？",
          ].map((question) => (
            <button
              key={question}
              type="button"
              className="flex w-full items-start justify-between p-4 transition active:bg-[#F0F2F1]"
            >
              <span className="pr-4 text-left text-[14px] leading-relaxed text-[#1F2523]">
                {question}
              </span>
              <ChevronRight size={18} className="mt-0.5 shrink-0 text-[#6B746F]" />
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 mt-8 px-4">
        <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">最近咨询记录</h2>
        <div className="rounded-[12px] border border-[#DDD6C8] bg-[#FFFDF8] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Clock size={16} className="text-[#8A9A5B]" />
            <span className="text-[13px] font-medium text-[#1F2523]">
              关于宅基地确权问题的咨询
            </span>
          </div>
          <p className="mb-3 line-clamp-1 text-[12px] text-[#6B746F]">
            您的问题“老宅没有房产证，后续如何办理确权”已收到系统整理的参考回复。
          </p>
          <div className="flex items-center justify-between text-[11px]">
            <span className="rounded bg-[#2F6F5E]/10 px-2 py-1 text-[#2F6F5E]">已解答</span>
            <span className="text-[#6B746F]">2026-04-16</span>
          </div>
        </div>
      </div>
    </div>
  );
}
