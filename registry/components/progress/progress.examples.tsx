import { Progress } from "./progress";

export function PlacesTaken() {
  return <Progress label="Places taken" value={9} max={12} valueText="9 of 12" />;
}
