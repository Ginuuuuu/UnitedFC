import type { z } from "zod";
import type {
  navigationConfigSchema,
  navigationItemSchema,
  postgresConfigSchema,
  redisConfigSchema,
  serverEnvSchema,
  siteConfigSchema,
} from "@/schemas";

export type NavigationItem = z.infer<typeof navigationItemSchema>;
export type NavigationConfig = z.infer<typeof navigationConfigSchema>;
export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type RedisConfig = z.infer<typeof redisConfigSchema>;
export type PostgresConfig = z.infer<typeof postgresConfigSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export interface ServiceStatus {
  status: "connected" | "disconnected";
  error?: string;
}
