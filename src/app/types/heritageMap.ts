export type HeritageVillageType =
  | "county-cultural"
  | "traditional"
  | "heritage-landscape";

export type HeritageVillageLevel =
  | "县级文物保护单位"
  | "传统风貌建筑挂牌保护"
  | "历史遗存景观保护点";

export type HeritageVillage = {
  id: string;
  name: string;
  city: string;
  county: string;
  type: HeritageVillageType;
  typeLabel: string;
  level: HeritageVillageLevel;
  x: number;
  y: number;
  address: string;
  distance: string;
  description: string;
  protectionNotice: string;
  forbidden: string[];
  image?: string;
};

export type HeritageMapMarkerProps = {
  village: HeritageVillage;
  selected: boolean;
  onSelectVillage: (village: HeritageVillage) => void;
};

export type HeritageVillageSheetProps = {
  village: HeritageVillage | null;
  onClose: () => void;
};
