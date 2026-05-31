import type { ComplianceTodo } from "../../types/compliance";

type ComplianceTodoListProps = {
  todos: ComplianceTodo[];
};

export function ComplianceTodoList({ todos }: ComplianceTodoListProps) {
  return (
    <section className="rounded-[8px] border border-[#DDD6C8] bg-[#FFFDF8] p-4 shadow-sm">
      <h2 className="mb-3 text-[16px] font-medium text-[#1F2523]">待办事项</h2>
      {todos.length === 0 ? (
        <p className="text-[13px] leading-relaxed text-[#6B746F]">
          暂无紧急待办，请按原计划保存资料并定期巡查。
        </p>
      ) : (
        <div className="space-y-3">
          {todos.map((todo) => (
            <div key={todo.id} className="rounded-[8px] border border-[#DDD6C8] bg-[#F9F6F0] p-3">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-[#2F6F5E]/10 px-2 py-0.5 text-[11px] font-medium text-[#2F6F5E]">
                  {todo.priority}
                </span>
                <span className="text-[12px] text-[#6B746F]">{todo.timeLimit}</span>
              </div>
              <p className="text-[13px] font-medium leading-relaxed text-[#1F2523]">{todo.item}</p>
              <p className="mt-2 text-[12px] text-[#6B746F]">办理部门：{todo.department}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[#6B746F]">
                所需材料：{todo.materials.join("、")}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
