import metacallProtocolImport from "@metacall/protocol";
import type { API } from "@metacall/protocol";

// Set default values for testing purposes
const token = process.env.METACALL_TOKEN || "test_token_12345";
const baseUrl = process.env.METACALL_BASE_URL || "https://dashboard.metacall.io";

// Fix CommonJS default export 
const metacallProtocol =
  (metacallProtocolImport as any).default ??
  metacallProtocolImport;

export const api: API = metacallProtocol(
  token,
  baseUrl
);