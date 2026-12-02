import "server-only";
import { createClient } from "redis";
import { redisConfigSchema } from "@/schemas";
import type { ServiceStatus } from "@/types";

function getRedisUrl(): string {
  const parsed = redisConfigSchema.parse({
    url: process.env.REDIS_URL,
  });

  return parsed.url;
}

function createConfiguredRedisClient() {
  const client = createClient({
    url: getRedisUrl(),
    socket: {
      connectTimeout: 3000,
      reconnectStrategy: (retries) => {
        if (retries > 5) {
          return new Error("Redis reconnection limit exceeded");
        }
        return Math.min(retries * 100, 500);
      },
    },
  });

  client.on("error", (error: unknown) => {
    console.error("[Redis] Connection error:", error);
  });

  return client;
}

export type AppRedisClient = ReturnType<typeof createConfiguredRedisClient>;

interface RedisGlobalState {
  client?: AppRedisClient;
  connectPromise?: Promise<AppRedisClient>;
}

const globalForRedis = globalThis as typeof globalThis & {
  __unitedFcRedis?: RedisGlobalState;
};

function getGlobalState(): RedisGlobalState {
  if (!globalForRedis.__unitedFcRedis) {
    globalForRedis.__unitedFcRedis = {};
  }

  return globalForRedis.__unitedFcRedis;
}

export function getRedisClient(): AppRedisClient {
  const state = getGlobalState();

  if (state.client) {
    return state.client;
  }

  const client = createConfiguredRedisClient();
  state.client = client;
  return client;
}

export async function connectRedis(): Promise<AppRedisClient> {
  const state = getGlobalState();
  const client = getRedisClient();

  if (client.isOpen) {
    return client;
  }

  if (!state.connectPromise) {
    state.connectPromise = client.connect().finally(() => {
      state.connectPromise = undefined;
    });
  }

  return state.connectPromise;
}

export async function disconnectRedis(): Promise<void> {
  const state = getGlobalState();
  const client = state.client;

  if (!client) {
    return;
  }

  try {
    if (client.isOpen) {
      await client.quit();
    }
  } catch (error) {
    console.error("[Redis] Error during disconnect:", error);
    client.destroy();
  } finally {
    state.client = undefined;
    state.connectPromise = undefined;
  }
}

export async function checkRedisConnection(): Promise<ServiceStatus> {
  try {
    const client = await connectRedis();
    await client.ping();
    return { status: "connected" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Redis error";
    return { status: "disconnected", error: message };
  }
}
