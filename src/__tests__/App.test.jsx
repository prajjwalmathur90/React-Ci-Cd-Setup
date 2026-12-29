import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("App counter button", () => {
  it("renders the counter button starting at 0", () => {
    render(<App />);

    const button = screen.getByRole("button", { name: /count is 0/i });
    expect(button).toBeInTheDocument();
  });

  it("increments the count each time the button is clicked", () => {
    render(<App />);

    const button = screen.getByRole("button", { name: /count is 0/i });

    fireEvent.click(button);
    expect(button).toHaveTextContent("Count is 1");

    fireEvent.click(button);
    fireEvent.click(button);
    expect(button).toHaveTextContent("Count is 3");
  });
});
