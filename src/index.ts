/**
 * An Anur plugin: Anur calls `activate` once per folder it's on in, with a context
 * for that folder, and stops what it returns when the plugin is switched off.
 * What a context offers is in @anur/plugin-api.
 */
import type { PluginContext, PluginInstance } from "@anur/plugin-api";

export function activate(ctx: PluginContext): PluginInstance {
  ctx.status({ text: "Example is on" });
  return {
    actions: {
      hello: () => {
        ctx.notify(`Hello from ${ctx.folder}`);
        return Promise.resolve(undefined);
      },
    },
    stop: () => {
      ctx.status(null);
    },
  };
}
