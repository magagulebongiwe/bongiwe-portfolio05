import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Message } from "@/components/feedback/Message";

it("renders a heading", () => {
  render(<Message title="Projects" />);
  expect(screen.getByRole("heading", { name: "Projects" })).toBeDefined();
});
