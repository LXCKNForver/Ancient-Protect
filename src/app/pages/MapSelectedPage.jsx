import { useParams } from "react-router";
import { HeritageMapPage } from "./HeritageMapPage";

export function MapSelectedPage() {
  const { siteId } = useParams();

  return <HeritageMapPage initialSelectedVillageId={siteId} showBackButton />;
}
