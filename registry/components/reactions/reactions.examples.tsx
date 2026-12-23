import { Heart, PartyPopper, ThumbsUp } from "lucide-react";
import { Reactions } from "./reactions";

export function OnAPost() {
  return (
    <Reactions
      options={[
        { id: "like", label: "Like", icon: <ThumbsUp />, tone: "blue" },
        { id: "love", label: "Love", icon: <Heart />, tone: "red" },
        { id: "celebrate", label: "Celebrate", icon: <PartyPopper />, tone: "amber" },
      ]}
      defaultValue={[
        { id: "like", count: 4, reacted: true },
        { id: "love", count: 3, reacted: true },
      ]}
    />
  );
}
