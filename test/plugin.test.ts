import type { PluginContext } from "@anur/plugin-api";
import { describe, expect, it } from "vitest";
import { activate } from "../src/index.ts";

/** A context with only what this plugin uses; each test brings what it needs. */
function context() {
  const statuses: (string | null)[] = [];
  const notes: string[] = [];
  const ctx = {
    folder: "/spaces/Team Space",
    status: (s: { text: string } | null) => statuses.push(s?.text ?? null),
    notify: (text: string) => notes.push(text),
  } as unknown as PluginContext;
  return { ctx, statuses, notes };
}

describe("the example plugin", () => {
  it("says it's on, says hello when asked, and clears its status when stopped", async () => {
    const { ctx, statuses, notes } = context();
    const p = activate(ctx);
    expect(statuses).toEqual(["Example is on"]);
    await p.actions?.hello?.();
    expect(notes).toEqual(["Hello from /spaces/Team Space"]);
    await p.stop?.();
    expect(statuses.at(-1)).toBeNull();
  });
});
