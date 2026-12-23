import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { Button } from "../button/button";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group";

export function Joined() {
  return (
    <ButtonGroup aria-label="Message actions">
      <Button>Reply</Button>
      <Button>Forward</Button>
      <Button>Mark as read</Button>
    </ButtonGroup>
  );
}

export function WithText() {
  return (
    <ButtonGroup aria-label="Pages">
      <Button iconOnly aria-label="Previous page">
        <ChevronLeft />
      </Button>
      <ButtonGroupText>3 of 12</ButtonGroupText>
      <Button iconOnly aria-label="Next page">
        <ChevronRight />
      </Button>
    </ButtonGroup>
  );
}

export function FilledAndVertical() {
  return (
    <>
      <ButtonGroup aria-label="Draft actions">
        <Button variant="soft">Preview</Button>
        <ButtonGroupSeparator />
        <Button variant="soft">Share draft</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Zoom" orientation="vertical">
        <Button iconOnly aria-label="Zoom in">
          <Plus />
        </Button>
        <Button iconOnly aria-label="Zoom out">
          <Minus />
        </Button>
      </ButtonGroup>
    </>
  );
}
