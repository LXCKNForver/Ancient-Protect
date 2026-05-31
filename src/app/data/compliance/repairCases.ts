import type { ComplianceCase } from "../../types/compliance";

export const repairCases: ComplianceCase[] = [
  {
    id: "case-cement",
    title: "某省古村落在修缮中擅自使用水泥",
    illegalAction: "改变文物原状",
    consequence: "被责令拆除重做，罚款30万元",
  },
  {
    id: "case-demolish",
    title: "某市业主未报批擅自拆除老宅重建",
    illegalAction: "擅自迁移、拆除文物",
    consequence: "判处有期徒刑2年，缓刑3年",
  },
  {
    id: "case-hide",
    title: "某县修缮中发现文物隐瞒不报",
    illegalAction: "发现文物不报告",
    consequence: "涉嫌盗掘古文化遗址罪，被刑事拘留",
  },
  {
    id: "case-unqualified",
    title: "某业主无资质施工导致文物损毁",
    illegalAction: "聘请无资质单位施工",
    consequence: "工程不予验收，承担全部修复费用并处罚款",
  },
];
