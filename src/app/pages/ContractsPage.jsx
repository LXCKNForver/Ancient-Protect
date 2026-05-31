import { useNavigate } from "react-router";
import { AlertCircle, Download, FileText, Filter, Search } from "lucide-react";
import { TopNav } from "../routes";

const contracts = [
  {
    title: "宅基地流转合作协议（示范）",
    category: "宅基地流转",
    desc: "适用于本村村民之间或符合政策要求的宅基地流转、出租、合作经营场景。",
    risk: "签约前应核验宅基地权属和流转资格，严禁以变相买卖方式规避政策限制。",
    tagColor: "bg-[#2F6F5E]/10 text-[#2F6F5E]",
  },
  {
    title: "古民居租赁与合作开发协议",
    category: "古民居租赁",
    desc: "适用于投资方、运营方与房屋权利人之间开展民宿、研学等项目合作。",
    risk: "建议明确修缮责任、消防责任、经营收益分配和项目退出机制，避免后期争议。",
    tagColor: "bg-[#8A9A5B]/15 text-[#8A9A5B]",
  },
  {
    title: "文保建筑修缮施工协议",
    category: "文保修缮",
    desc: "适用于房屋权利人与具备相应经验的施工单位签订专项修缮合同。",
    risk: "应附修缮方案、工艺说明及审批要求，严禁转包给无资质团队施工。",
    tagColor: "bg-[#B4473D]/10 text-[#B4473D]",
  },
];

export function ContractsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-[#F9F6F0]">
      <TopNav title="合同模板库" />

      <div className="sticky top-[44px] z-30 flex gap-2 border-b border-[#DDD6C8] bg-[#FFFDF8] px-4 py-3">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-[#DDD6C8] bg-[#F9F6F0] px-4 py-2">
          <Search size={16} className="text-[#6B746F]" />
          <input
            type="text"
            placeholder="搜索合同关键词..."
            className="w-full border-none bg-transparent text-[14px] text-[#1F2523] outline-none"
          />
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDD6C8] bg-[#F9F6F0] text-[#1F2523] active:bg-[#E8ECEB]"
        >
          <Filter size={18} />
        </button>
      </div>

      <div className="hide-scrollbar overflow-x-auto whitespace-nowrap border-b border-[#DDD6C8]/50 bg-[#F9F6F0] px-4 py-3">
        {["全部", "宅基地流转", "古民居租赁", "合作开发", "文保修缮", "劳务用工"].map((tab, index) => (
          <button
            key={tab}
            type="button"
            className={`mr-2 inline-block rounded-full px-4 py-1.5 text-[13px] transition ${
              index === 0
                ? "bg-[#2F6F5E] font-medium text-white shadow-sm"
                : "border border-[#DDD6C8] bg-[#FFFDF8] text-[#6B746F] active:bg-[#F0F2F1]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4 pb-8">
        {contracts.map((contract) => (
          <div key={contract.title} className="rounded-[16px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
            <div className="mb-2 flex items-start justify-between">
              <h3 className="pr-2 text-[16px] font-medium leading-snug text-[#1F2523]">
                {contract.title}
              </h3>
              <span className={`shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-[11px] ${contract.tagColor}`}>
                {contract.category}
              </span>
            </div>

            <p className="mb-3 text-[13px] leading-relaxed text-[#6B746F]">
              <span className="font-medium text-[#1F2523]">适用场景：</span>
              {contract.desc}
            </p>

            <div className="mb-4 flex gap-2 rounded-lg border border-[#B4473D]/20 bg-[#B4473D]/5 p-3 text-[12px] leading-relaxed text-[#B4473D]">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>
                <strong className="font-medium">风险提示：</strong>
                {contract.risk}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                className="flex h-[36px] flex-[2] items-center justify-center gap-1.5 rounded-[8px] border border-[#2F6F5E]/30 bg-[#2F6F5E]/5 text-[13px] font-medium text-[#2F6F5E] transition active:bg-[#2F6F5E]/10"
              >
                <FileText size={16} />
                预览查看
              </button>
              <button
                type="button"
                className="flex h-[36px] flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[#2F6F5E] text-[13px] font-medium text-white shadow-sm transition active:bg-[#2F6F5E]/90"
              >
                <Download size={16} />
                下载
              </button>
            </div>
          </div>
        ))}

        <div className="pb-6 pt-4 text-center text-[12px] text-[#6B746F]">
          没有找到需要的模板？试试{" "}
          <button
            type="button"
            onClick={() => navigate("/legal/ai-init")}
            className="font-medium text-[#2F6F5E] underline"
          >
            AI法律助手
          </button>
          {" "}或{" "}
          <button
            type="button"
            onClick={() => navigate("/legal/articles")}
            className="font-medium text-[#B4473D] underline"
          >
            法律科普
          </button>
        </div>
      </div>
    </div>
  );
}
