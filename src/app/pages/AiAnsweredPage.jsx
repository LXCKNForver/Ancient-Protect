import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { BookOpen, FileText, Send, Sparkles } from "lucide-react";
import { TopNav } from "../routes";

const MOCK_MATCH_GROUPS = [
  ["老房子", "老宅", "老屋", "祖屋", "古宅", "老房", "旧房"],
  ["文物", "文保", "历史建筑", "保护建筑"],
  ["申请", "申报", "认定", "登记"],
  ["哪个部门", "什么部门", "找谁", "哪里办", "去哪办", "谁负责"],
];

const MOCK_ANSWER_BLOCKS = [
  {
    type: "paragraph",
    content:
      "可以申请。但“年代久”只是参考，关键要看您家老房子有没有历史、艺术、科学价值。比如：是不是清代或民国时期建的？有没有出过名人？是不是发生过重要事件？建筑风格是不是很特别？只要符合其中一条，就可以申请。",
  },
  {
    type: "paragraph",
    content:
      "负责认定的部门一般是县（市、区）文物行政部门，通常设在县文化和旅游局内，常见名称有“文物科”或“文物所”。如果您在乡镇，可以先找乡镇政府文旅办或综合行政执法队协助对接。",
  },
  {
    type: "heading",
    content: "建议做法",
  },
  {
    type: "ordered",
    items: [
      "先去乡镇政府文旅办咨询，或者直接去县文物部门问一问，带上老房子的照片、老地契、族谱等能证明历史的材料。",
      "工作人员会初步判断有没有认定价值，如果有希望，再按要求提交书面申请。",
      "申请后配合文物部门进行现场勘查、调查，必要时可能需要参加听证等程序。",
      "认定结果一般会书面通知您；如果通过认定，后续通常还会依法进行公告。",
    ],
  },
  {
    type: "heading",
    content: "法律依据",
  },
  {
    type: "unordered",
    items: [
      "《中华人民共和国文物保护法》第2条：明确哪些建筑、遗址和与重大历史事件有关的对象可以纳入文物保护范围。",
      "《中华人民共和国文物保护法》第23条：公民、组织可以提出不可移动文物登记、公布的建议。",
      "《文物认定管理暂行办法》第3条：文物认定工作由县级以上地方文物行政部门负责。",
      "《文物认定管理暂行办法》第5条：鼓励公民、法人和其他组织在文物普查和认定中发挥作用。",
      "《文物认定管理暂行办法》第6条、第7条：所有权人、持有人及相关公民可以书面提出认定请求，文物部门应依法处理并答复。",
    ],
  },
];

function normalizeQuestion(value) {
  return value.toLowerCase().replace(/\s+/g, "").replace(/[，。！？、；：,.!?;:]/g, "");
}

function isMockQuestionMatch(value) {
  const normalizedValue = normalizeQuestion(value);

  if (!normalizedValue) {
    return false;
  }

  const matchedGroupCount = MOCK_MATCH_GROUPS.filter((group) =>
    group.some((keyword) => normalizedValue.includes(normalizeQuestion(keyword))),
  ).length;

  return matchedGroupCount >= 2;
}

function buildStreamSteps(blocks) {
  return blocks.flatMap((block) => {
    if (block.type === "paragraph" || block.type === "heading") {
      return [{ ...block }];
    }

    return block.items.map((item) => ({
      type: block.type === "ordered" ? "ordered-item" : "unordered-item",
      content: item,
    }));
  });
}

function renderAnswerContent(steps, visibleCount) {
  const visibleSteps = steps.slice(0, visibleCount);
  const elements = [];
  let orderedItems = [];
  let unorderedItems = [];

  function flushOrderedItems(key) {
    if (!orderedItems.length) {
      return;
    }

    elements.push(
      <ol key={key} className="mt-3 list-decimal space-y-2 pl-5">
        {orderedItems.map((item) => (
          <li key={item.key}>{item.content}</li>
        ))}
      </ol>,
    );
    orderedItems = [];
  }

  function flushUnorderedItems(key) {
    if (!unorderedItems.length) {
      return;
    }

    elements.push(
      <ul key={key} className="mt-3 list-disc space-y-2 pl-5">
        {unorderedItems.map((item) => (
          <li key={item.key}>{item.content}</li>
        ))}
      </ul>,
    );
    unorderedItems = [];
  }

  visibleSteps.forEach((step, index) => {
    if (step.type === "ordered-item") {
      orderedItems.push({ key: `ordered-item-${index}`, content: step.content });
      return;
    }

    if (step.type === "unordered-item") {
      unorderedItems.push({ key: `unordered-item-${index}`, content: step.content });
      return;
    }

    flushOrderedItems(`ordered-${index}`);
    flushUnorderedItems(`unordered-${index}`);

    if (step.type === "paragraph") {
      elements.push(
        <p key={`paragraph-${index}`} className={elements.length === 0 ? "" : "mt-3"}>
          {step.content}
        </p>,
      );
      return;
    }

    elements.push(
      <h3 key={`heading-${index}`} className="mt-4 text-[14px] font-semibold text-[#1F2523]">
        {step.content}
      </h3>,
    );
  });

  flushOrderedItems("ordered-final");
  flushUnorderedItems("unordered-final");

  return elements;
}

export function AiAnsweredPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef(null);
  const initializedQuestionRef = useRef("");
  const streamSteps = useMemo(() => buildStreamSteps(MOCK_ANSWER_BLOCKS), []);
  const [inputValue, setInputValue] = useState("");
  const [chatQuestion, setChatQuestion] = useState("");
  const [visibleStepCount, setVisibleStepCount] = useState(0);
  const [isStreaming, setIsStreaming] = useState(false);
  const [fallbackAnswer, setFallbackAnswer] = useState("");

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const initialQuestion = location.state?.question?.trim?.() ?? "";

    if (!initialQuestion || initializedQuestionRef.current === initialQuestion) {
      return;
    }

    initializedQuestionRef.current = initialQuestion;
    handleQuestionSubmit(initialQuestion);
  }, [location.state]);

  function stopStreaming() {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function startStreamingAnswer(question) {
    stopStreaming();
    setChatQuestion(question);
    setVisibleStepCount(0);
    setFallbackAnswer("");
    setIsStreaming(true);

    timerRef.current = window.setInterval(() => {
      setVisibleStepCount((currentCount) => {
        const nextCount = currentCount + 1;

        if (nextCount >= streamSteps.length) {
          stopStreaming();
          setIsStreaming(false);
          return streamSteps.length;
        }

        return nextCount;
      });
    }, 360);
  }

  function showFallbackAnswer(question) {
    stopStreaming();
    setChatQuestion(question);
    setVisibleStepCount(0);
    setIsStreaming(false);
    setFallbackAnswer("已收到您的问题。当前先为您提供这条与老房子文物认定相关的法律问答演示。");
  }

  function handleQuestionSubmit(rawQuestion) {
    const nextQuestion = rawQuestion.trim();

    if (!nextQuestion || isStreaming) {
      return;
    }

    if (isMockQuestionMatch(nextQuestion)) {
      startStreamingAnswer(nextQuestion);
      return;
    }

    showFallbackAnswer(nextQuestion);
  }

  function handleSubmit() {
    const nextQuestion = inputValue.trim();

    if (!nextQuestion || isStreaming) {
      return;
    }

    handleQuestionSubmit(nextQuestion);
    setInputValue("");
  }

  return (
    <div className="flex h-full flex-col bg-[#F9F6F0]">
      <TopNav title="AI 法律助手" />

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-4">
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

        {chatQuestion ? (
          <>
            <div className="flex w-full justify-end gap-3">
              <div className="max-w-[80%] rounded-bl-[16px] rounded-br-[4px] rounded-tl-[16px] rounded-tr-[16px] bg-[#2F6F5E] p-3 text-[14px] leading-relaxed text-white shadow-sm">
                {chatQuestion}
              </div>
              <div className="mt-1 h-8 w-8 shrink-0 overflow-hidden rounded-full bg-gray-200" />
            </div>

            <div className="flex w-full justify-start gap-3">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F6F5E]/10 text-[#2F6F5E]">
                <Sparkles size={16} />
              </div>
              <div className="max-w-[85%] rounded-bl-[4px] rounded-br-[16px] rounded-tl-[16px] rounded-tr-[16px] border border-[#DDD6C8] bg-[#FFFDF8] p-3 text-[14px] leading-relaxed text-[#1F2523] shadow-sm">
                {fallbackAnswer ? (
                  <p>{fallbackAnswer}</p>
                ) : (
                  <>
                    {visibleStepCount === 0 ? (
                      <div className="space-y-2">
                        <div className="h-4 w-24 animate-pulse rounded-full bg-[#E8ECEB]" />
                        <div className="h-3 w-full animate-pulse rounded-full bg-[#F0F2F1]" />
                        <div className="h-3 w-4/5 animate-pulse rounded-full bg-[#F0F2F1]" />
                      </div>
                    ) : (
                      renderAnswerContent(streamSteps, visibleStepCount)
                    )}
                    {isStreaming ? (
                      <span className="mt-3 inline-block rounded-full bg-[#2F6F5E]/8 px-2 py-1 text-[12px] text-[#2F6F5E]">
                        正在整理回答...
                      </span>
                    ) : null}
                  </>
                )}

                <div className="mt-4 flex flex-col gap-2 border-t border-[#DDD6C8]/50 pt-3">
                  <span className="text-[12px] font-medium text-[#6B746F]">相关操作建议</span>
                  <button
                    type="button"
                    onClick={() => navigate("/legal/check")}
                    className="flex w-full items-center justify-between rounded-lg border border-[#2F6F5E]/20 bg-[#2F6F5E]/5 px-3 py-2 text-left text-[13px] text-[#2F6F5E] active:bg-[#2F6F5E]/10"
                  >
                    <span>生成修缮风险排查</span>
                    <FileText size={14} />
                  </button>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg border border-[#2F6F5E]/20 bg-[#2F6F5E]/5 px-3 py-2 text-left text-[13px] text-[#2F6F5E] active:bg-[#2F6F5E]/10"
                  >
                    <span>查看申报材料清单</span>
                    <FileText size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/legal/articles")}
                    className="flex w-full items-center justify-between rounded-lg border border-[#B4473D]/20 bg-[#B4473D]/5 px-3 py-2 text-left text-[13px] text-[#B4473D] active:bg-[#B4473D]/10"
                  >
                    <span>查看相关法律科普</span>
                    <BookOpen size={14} />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className="shrink-0 border-t border-[#DDD6C8] bg-[#FFFDF8] p-4 pb-8">
        <div className="flex items-end gap-2 rounded-[20px] border border-[#DDD6C8] bg-[#F9F6F0] p-1.5 pl-4">
          <textarea
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSubmit();
              }
            }}
            placeholder="请输入您的法律问题"
            className="min-h-[40px] max-h-[80px] flex-1 resize-none border-none bg-transparent py-2 text-[14px] text-[#1F2523] outline-none"
            rows={1}
          />
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!inputValue.trim() || isStreaming}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F6F5E] text-white active:bg-[#2F6F5E]/80 disabled:cursor-not-allowed disabled:bg-[#2F6F5E]/35"
          >
            <Send size={18} className="ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
