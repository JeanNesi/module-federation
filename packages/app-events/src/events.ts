import { NavigationEvents } from "./navigation";
import { AuthEvents } from "./auth";

export type AppEvents = NavigationEvents & AuthEvents;
