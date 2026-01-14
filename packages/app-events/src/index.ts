import mitt from "mitt";
import type { AppEvents } from "./events";

export const eventBus = mitt<AppEvents>();

export * from "./events";
