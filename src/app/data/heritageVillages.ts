import type { HeritageVillage, HeritageVillageType } from "../types/heritageMap";

export const HERITAGE_VILLAGE_TYPE_META: Record<
  HeritageVillageType,
  {
    label: string;
    color: string;
    level: HeritageVillage["level"];
  }
> = {
  "county-cultural": {
    label: "县级文物保护单位",
    color: "#B4473D",
    level: "县级文物保护单位",
  },
  traditional: {
    label: "传统风貌建筑",
    color: "#2F6F5E",
    level: "传统风貌建筑挂牌保护",
  },
  "heritage-landscape": {
    label: "历史遗存景观",
    color: "#8A9A5B",
    level: "历史遗存景观保护点",
  },
};

const defaultForbidden = ["禁止攀爬", "禁止涂写刻画", "禁止擅自拆改", "禁止移动构件"];

const defaultDescription =
  "该村落保留了传统院落格局和地方建筑特征，是研究古村落历史风貌、乡土生活和区域营造技艺的重要样本。";

const defaultProtectionNotice =
  "保护提醒：禁止攀爬、涂写刻画、擅自拆改或移动构件。保护责任人应依法履行日常巡查和维护义务。";

const villageSeeds: Array<{
  id: string;
  city: string;
  county: string;
  village: string;
  type: HeritageVillageType;
  x: number;
  y: number;
  distance: string;
  address?: string;
}> = [
  { id: "village-01", city: "大同市", county: "高县",village:"新平堡村", type: "county-cultural", x: 78, y: 10, distance: "距中心点 12.4 公里" },
  { id: "village-02", city: "大同市", county: "灵丘县",village:"觉山寺村", type: "traditional", x: 75, y: 20, distance: "距中心点 8.6 公里" },
  { id: "village-03", city: "朔州市", county: "山阴县",village:"旧广武村", type: "heritage-landscape", x: 64, y: 24, distance: "距中心点 6.8 公里" },
  { id: "village-04", city: "朔州市", county: "平鲁区",village:"凤凰城村",type: "heritage-landscape", x: 49, y: 25, distance: "距中心点 4.1 公里" },
  { id: "village-05", city: "忻州市", county: "偏关县",village:"老牛湾村", type: "traditional", x: 37, y: 28, distance: "距中心点 9.7 公里" },
  { id: "village-06", city: "忻州市", county: "宁武县",village:"王化沟村", type: "heritage-landscape", x: 64, y: 35, distance: "距中心点 7.5 公里" },
  { id: "village-07", city: "阳泉市", county: "盂县",village:"大汖村", type: "county-cultural", x: 70, y: 43, distance: "距中心点 3.2 公里" },
  { id: "village-08", city: "阳泉市", county: "平定县",village:"娘子关村", type: "traditional", x: 78, y: 52, distance: "距中心点 5.9 公里" },
  { id: "village-09", city: "晋中市", county: "榆次县",village:"后沟古村", type: "heritage-landscape", x: 60, y: 50, distance: "距中心点 2.7 公里" },
  { id: "village-10", city: "吕梁市", county: "临县",village:"李家山村", type: "county-cultural", x: 27, y: 55, distance: "距中心点 10.3 公里" },
  { id: "village-11", city: "晋中市", county: "介休市",village:"张壁村", type: "traditional", x: 45, y: 62, distance: "距中心点 4.8 公里" },
  { id: "village-12", city: "晋中市", county: "灵石县",village:"静升村", type: "heritage-landscape", x: 68, y: 60, distance: "距中心点 6.1 公里" },
  { id: "village-13", city: "晋中市", county: "灵石县",village:"夏门村", type: "county-cultural", x: 57, y: 58, distance: "距中心点 8.0 公里" },
  { id: "village-14", city: "临汾市", county: "襄汾县",village:"丁村", type: "traditional", x: 34, y: 76, distance: "距中心点 3.9 公里" },
  { id: "village-15", city: "长治市", county: "顺县",village:"豆口村", type: "heritage-landscape", x: 55, y: 69, distance: "距中心点 7.2 公里" },
  { id: "village-16", city: "长治市", county: "顺县",village:"虹霓村", type: "county-cultural", x: 75, y: 76, distance: "距中心点 5.4 公里" },
  { id: "village-17", city: "长治市", county: "顺县",village:"岳家寨村", type: "traditional", x: 68, y: 68, distance: "距中心点 9.1 公里" },
  { id: "village-18", city: "临汾市", county: "汾西县",village:"狮家沟村", type: "heritage-landscape", x: 25, y: 67, distance: "距中心点 4.6 公里" },
  { id: "village-19", city: "晋城市", county: "沁水县",village:"郭壁村", type: "county-cultural", x: 47, y: 78, distance: "距中心点 6.5 公里" },
  { id: "village-20", city: "晋城市", county: "沁水县",village:"湘峪村", type: "traditional", x: 65, y: 78, distance: "距中心点 8.8 公里" },
  { id: "village-21", city: "晋城市", county: "阳城县",village:"郭峪村", type: "heritage-landscape", x: 55, y: 85, distance: "距中心点 11.2 公里" },
  { id: "village-22", city: "运城市", county: "新绛县",village:"光村", type: "county-cultural", x: 27, y: 84, distance: "距中心点 5.6 公里" },
  { id: "village-23", city: "运城市", county: "永济市",village:"西厢村", type: "traditional", x: 15, y: 92, distance: "距中心点 13.0 公里" },
  { id: "village-24", city: "吕梁市", county: "临县",village:"西湾村", type: "heritage-landscape", x: 25, y: 46, distance: "距中心点 7.9 公里" },
];

export const heritageVillages: HeritageVillage[] = villageSeeds.map((seed) => {
  const meta = HERITAGE_VILLAGE_TYPE_META[seed.type];

  return {
    ...seed,
    name: seed.village,
    typeLabel: meta.label,
    level: meta.level,
    address: seed.address ?? `${seed.village} 12 号`,
    description: defaultDescription,
    protectionNotice: defaultProtectionNotice,
    forbidden: defaultForbidden,
  };
});
