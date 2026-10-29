import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { CliTerminal } from "./CliTerminal";

describe("CliTerminal dialog behavior", () => {
  it("focuses the input, closes with Escape, and restores focus to its opener", async () => {
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open terminal
          </button>
          <CliTerminal open={open} onOpenChange={setOpen} />
        </>
      );
    }

    render(<Harness />);
    const opener = screen.getByRole("button", { name: "Open terminal" });
    opener.focus();
    fireEvent.click(opener);

    const input = screen.getByRole("textbox", { name: "Terminal input" });
    await waitFor(() => expect(input).toHaveFocus());
    expect(screen.getByRole("dialog", { name: "CLI terminal" })).toHaveAttribute("aria-modal", "true");

    fireEvent.keyDown(input, { key: "Escape" });

    await waitFor(() => expect(screen.queryByRole("dialog", { name: "CLI terminal" })).not.toBeInTheDocument());
    expect(opener).toHaveFocus();
  });
});
