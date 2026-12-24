import { Button } from "../button/button";
import { EmptyState } from "./empty-state";

export function FirstUse() {
  return (
    <EmptyState title="No sessions this week" action={<Button>Plan a session</Button>}>
      Plan one and everyone in the club can sign up.
    </EmptyState>
  );
}

export function NoResults() {
  return (
    <EmptyState title="Nothing matches “lagoon”" action={<Button>Clear search</Button>}>
      Try a place or a swimmer&apos;s name.
    </EmptyState>
  );
}
