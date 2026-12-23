import { Heart, PartyPopper, ThumbsUp } from "lucide-react";
import { Reactions } from "./reactions";

export function OnAPost() {
  return (
    <Reactions
      options={[
        { id: "like", label: "Like", icon: <ThumbsUp /> },
        { id: "love", label: "Love", icon: <Heart /> },
        { id: "celebrate", label: "Celebrate", icon: <PartyPopper /> },
      ]}
      defaultValue={[
        { id: "like", count: 4, reacted: true },
        { id: "love", count: 2, reacted: false },
      ]}
    />
  );
}
