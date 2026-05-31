export const heritageSites = [
  {
    id: "chen-ancestral-house",
    name: "陈氏古宅",
    category: "县级文物保护单位",
    type: "protected",
    address: "古村东巷 12 号",
    distance: "距您 200 米",
    position: { top: "25%", left: "45%" },
    markerSize: "large",
    icon: "landmark",
    color: "#B4473D",
    description:
      "该建筑始建于清代中晚期，保留了完整的传统院落格局和精美的木雕构件，是村落历史风貌的重要组成部分。",
    notice:
      "禁止攀爬、涂写刻画，禁止擅自拆改或移动构件。保护责任人应依法履行日常巡查和维护义务。",
  },
  {
    id: "east-lane-old-house",
    name: "东巷老宅",
    category: "传统风貌建筑",
    type: "traditional",
    address: "古村东巷 8 号",
    distance: "距您 320 米",
    position: { top: "45%", left: "25%" },
    markerSize: "medium",
    icon: "landmark",
    color: "#2F6F5E",
    description:
      "东巷老宅延续了村落传统民居的街巷尺度和立面风貌，是展示古村生活肌理的重要节点。",
    notice:
      "修缮应保持原有高度、体量、色彩和材质，不得随意改变临街立面或破坏传统构件。",
  },
  {
    id: "century-old-well",
    name: "百年古井",
    category: "历史遗存景观",
    type: "landscape",
    address: "古村中心水埠旁",
    distance: "距您 510 米",
    position: { top: "60%", left: "65%" },
    markerSize: "small",
    icon: "pin",
    color: "#8A9A5B",
    description:
      "古井曾是村民取水和公共交流的重要场所，周边石构件保存较好，承载了村落公共生活记忆。",
    notice:
      "禁止向井内投放杂物，禁止破坏井圈、石阶和周边铺装，应保持周边环境整洁。",
  },
];

export const heritageTypeLabels = [
  { type: "protected", label: "县级文物保护单位", color: "#B4473D" },
  { type: "traditional", label: "传统风貌建筑", color: "#2F6F5E" },
  { type: "landscape", label: "历史遗存景观", color: "#8A9A5B" },
];

export function getHeritageSiteById(siteId) {
  return heritageSites.find((site) => site.id === siteId) || heritageSites[0];
}
