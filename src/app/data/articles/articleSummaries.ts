import heritageHeroImage from "../../../public/Homepage-optimized.jpg";
import mapImage from "../../../public/Map.png";
import type { ArticleSummary } from "../../types/article";

export const articleSummaries: ArticleSummary[] = [
  {
    id: "heritage-repair-law-baseline",
    title: "《文物保护法》重点解读：古建筑修缮的底线在哪里？",
    summary:
      "修缮古建筑并不等于可以随意翻新。本文从审批、施工资质、材料替换和风貌控制四个方面梳理修缮行为的法律边界。",
    category: "文保修缮",
    coverImage: heritageHeroImage,
    publishedAt: "2026-04-21T10:00:00+08:00",
    readMinutes: 6,
    featured: true,
    author: "古村法治服务团队",
  },
  {
    id: "land-transfer-risk-guide",
    title: "乡村旅游发展中的土地流转法律风险防范指引",
    summary:
      "乡村旅游项目常涉及宅基地、集体建设用地、农用地等多种地类。流转前如果不核清权属和用途，后续经营风险极高。",
    category: "村落普法",
    coverImage: mapImage,
    publishedAt: "2026-04-19T09:30:00+08:00",
    readMinutes: 5,
    featured: true,
    author: "古村法治服务团队",
  },
  {
    id: "homestay-license-guide",
    title: "民宿经营需要哪些证照？一文看懂办理流程",
    summary:
      "从营业执照到消防、卫生、特种行业备案，民宿经营并非“一张营业执照”就能开业。本文梳理常见办理步骤和准备材料。",
    category: "民宿经营",
    coverImage: heritageHeroImage,
    publishedAt: "2026-04-17T15:20:00+08:00",
    readMinutes: 7,
    author: "古村法治服务团队",
  },
  {
    id: "heritage-homestay-transform",
    title: "古村落文保建筑能否改造成民宿？",
    summary:
      "文保建筑并非绝对不能经营性利用，但“可利用”不等于“可随意改造”。关键在于是否保持原状、是否履行审批以及使用方式是否与保护要求冲突。",
    category: "文保修缮",
    coverImage: mapImage,
    publishedAt: "2026-04-14T11:10:00+08:00",
    readMinutes: 5,
    author: "古村法治服务团队",
  },
  {
    id: "homestead-transfer-misunderstandings",
    title: "宅基地流转常见误区解析",
    summary:
      "“宅基地可以买卖”“签了协议就一定有效”“外村人只要付钱就能取得使用权”等说法都存在明显误解，处理不慎容易引发长期纠纷。",
    category: "宅基地",
    coverImage: heritageHeroImage,
    publishedAt: "2026-04-11T08:40:00+08:00",
    readMinutes: 4,
    author: "古村法治服务团队",
  },
  {
    id: "village-cooperation-contract-risks",
    title: "合同签订中的风险提示：村民合作开发要注意什么？",
    summary:
      "村民与企业、返乡创业者合作开发古村项目时，最常见的问题不是“没签合同”，而是合同写得太泛，权责边界不清。",
    category: "合同风险",
    coverImage: mapImage,
    publishedAt: "2026-04-08T16:45:00+08:00",
    readMinutes: 6,
    author: "古村法治服务团队",
  },
];
