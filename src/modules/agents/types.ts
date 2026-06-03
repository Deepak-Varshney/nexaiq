import { inferRouterOutputs } from "@trpc/server";

import type { AppRouter } from "@/trpc/routers/_app";

export type AgentGetOne = inferRouterOutputs<AppRouter>["agents"]["getone"];
export type AgentsGetMany = inferRouterOutputs<AppRouter>["agents"]["getmany"]["items"];