import type { ComplianceTerm } from "../../types/compliance";

export const repairTerms: ComplianceTerm[] = [
  {
    id: "original-state",
    term: "不改变原状",
    explanation: "保持文物原有的形制、结构、材料、工艺，不能随意改动。",
  },
  {
    id: "minimum-intervention",
    term: "最小干预",
    explanation: "能不动就不动，能小修不大修，避免过度修缮。",
  },
  {
    id: "identifiable",
    term: "可识别",
    explanation: "新修的部分要和原来的有明显区别，不能“以假乱真”。",
  },
  {
    id: "reversible",
    term: "可逆性",
    explanation: "新加的材料日后可以拆除，不会损坏原来的文物。",
  },
  {
    id: "qualification",
    term: "文物保护资质",
    explanation: "国家颁发的专门修文物的资格证书，分设计资质和施工资质。",
  },
];
