import { useState } from "react";
import { useNavigate } from "react-router";
import { Send, Sparkles } from "lucide-react";
import { TopNav } from "../routes";

export function AiInitPage() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(nextQuestion) {
    const question = nextQuestion.trim();

    if (!question) {
      return;
    }

    navigate("/legal/ai-answered", {
      state: {
        question,
      },
    });
  }

  return (
    <div className="flex h-full flex-col bg-[#F9F6F0]">
      <TopNav title="AI 法律助手" />

      <div className="flex flex-1 flex-col overflow-y-auto p-4">
        <div className="flex items-start gap-3 rounded-[16px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F6F5E]/10 text-[#2F6F5E]">
            <Sparkles size={16} />
          </div>
          <div className="text-[13px] leading-relaxed text-[#1F2523]">
            您好，我是古村法治 AI 助手。您可以向我提问关于古建保护、宅基地纠纷、民宿经营等法律问题。
            <span className="mt-2 block rounded-md border border-[#B4473D]/10 bg-[#B4473D]/5 p-2 text-[11px] text-[#B4473D]">
              * 回答仅供参考，不作为正式法律意见。复杂问题建议结合属地政策和专业机构进一步核实。
            </span>
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-[#DDD6C8] bg-[#FFFDF8] p-4 pb-8">
        <div className="flex items-end gap-2 rounded-[20px] border border-[#DDD6C8] bg-[#F9F6F0] p-1.5 pl-4">
          <textarea
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSubmit(inputValue);
              }
            }}
            placeholder="请输入您的法律问题"
            className="min-h-[40px] max-h-[80px] flex-1 resize-none border-none bg-transparent py-2 text-[14px] text-[#1F2523] outline-none"
            rows={1}
          />
          <button
            type="button"
            onClick={() => handleSubmit(inputValue)}
            disabled={!inputValue.trim()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F6F5E] text-white active:bg-[#2F6F5E]/80 disabled:cursor-not-allowed disabled:bg-[#2F6F5E]/35"
          >
            <Send size={18} className="ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
