import { UserCheck, UserPlus } from "lucide-react";
import { ActionSwap } from "./action-swap";

export function Follow() {
  return (
    <ActionSwap
      states={[
        { id: "follow", label: "Follow", icon: <UserPlus />, pendingLabel: "Unfollowing" },
        { id: "following", label: "Following", icon: <UserCheck />, pendingLabel: "Adding" },
      ]}
      onAction={() => new Promise((resolve) => setTimeout(resolve, 600))}
    />
  );
}
