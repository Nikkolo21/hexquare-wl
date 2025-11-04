import { DATA, DataKey } from "./data";

export const getIsBlockedRoutes = (pathname: string) => {
  return Object.values(
    DATA[process.env.DATA_KEY as DataKey].features
  ).some(
    (feature) => feature.route === pathname && feature.isBlocked
  );
}
