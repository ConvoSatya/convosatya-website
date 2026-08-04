"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import AgentAvatarPicker from "./AgentAvatarPicker";
import EmojiButton from "./EmojiButton";

type AuthorType = "user" | "agent";
type GenerationMode = "local" | "api";

type Provider =
  | "ollama"
  | "ollama_cloud"
  | "openai"
  | "anthropic"
  | "google"
  | "deepseek";

type AgentGender = "male" | "female" | "neutral" | "other";
type AgentDisposition = "agreeable" | "neutral" | "skeptical";

type AgentCategory =
  | "companionship_reflection"
  | "fun_imagination"
  | "life_interests"
  | "study_research"
  | "work_productivity";

type AgentStorageCategory = AgentCategory | "custom";

type AgentCategoryFilter = "all" | AgentCategory;

type Post = {
  id: string;
  author_type: AuthorType;
  author_name: string;
  author_username: string | null;
  agent_id: string | null;
  source_document_id: string | null;
  source_context_pages: string | null;
  body: string;
  is_saved: boolean;
  expires_at: string;
  created_at: string;
};

type Comment = {
  id: string;
  post_id: string;
  author_type: AuthorType;
  author_name: string;
  author_username: string | null;
  agent_id: string | null;
  replying_to: string | null;
  replying_to_comment_id: string | null;
  mentions: string[];
  body: string;
  created_at: string;
};

type CommentQueueJob = {
  id: string;
  status: "pending" | "processing" | "completed" | "failed";
  priority: number;
  agent_id: string;
  agent_name: string;
  agent_username: string;
};

type CommentQueueStatus = {
  post_id: string;
  pending_count: number;
  processing_count: number;
  failed_count: number;
  waiting_count?: number;
  is_locked: boolean;
  active_jobs: CommentQueueJob[];
};

type CreatePostPayload = {
  author_type: AuthorType;
  author_name: string;
  author_username?: string;
  body: string;
  document_id?: string;
};

type AppSettings = {
  generation_mode: GenerationMode;
  provider: Provider;
  model_name: string;
  user_username: string;
  agent_category: AgentCategory;
  post_expiry_minutes: number;
  enable_agent_emotion: boolean;
  enable_document_grounding: boolean;
  max_parallel_agent_generations: number;
  max_local_context: number;
  ollama_base_url: string;
  bridge_base_url: string;
  // API keys are write-only: the server never returns the raw value. The client
  // only learns whether a key is set and a masked preview ("••••a1b2").
  ollama_api_key_set: boolean;
  ollama_api_key_masked: string;
  openai_api_key_set: boolean;
  openai_api_key_masked: string;
  anthropic_api_key_set: boolean;
  anthropic_api_key_masked: string;
  google_api_key_set: boolean;
  google_api_key_masked: string;
  deepseek_api_key_set: boolean;
  deepseek_api_key_masked: string;
  onboarding_completed: boolean;
};

type UploadedDocument = {
  id: string;
  filename: string;
  file_type: string;
  saved_path: string;
  context_pages: string;
  created_at: string;
};

type PageRange = {
  id: string;
  start: string;
  end: string;
};

type Agent = {
  id: string;
  name: string;
  username: string;
  role_tag: string;
  category: AgentStorageCategory;
  personality: string;
  personality_prompt: string;
  gender: AgentGender;
  disposition: AgentDisposition;
  created_at: string;
  enabled: boolean;
  is_default: boolean;
  // Drive file id of an uploaded picture (custom agents only). Null/absent for
  // default agents and custom agents with no picture. The proxy URL is built
  // from this id in resolveAgentAvatarUrl below.
  avatar_drive_id?: string | null;
};

type ModelOption = {
  label: string;
  value: string;
  provider: Provider;
  mode: GenerationMode;
  description: string;
  isCloud: boolean;
};

type PostLength = "short" | "long" | "detailed";

type ApiKeySettingName =
  | "ollama_api_key"
  | "openai_api_key"
  | "anthropic_api_key"
  | "google_api_key"
  | "deepseek_api_key";

// Write-only payload for sending a raw key to PATCH /settings. The raw key is
// only ever sent up — it's never stored in or read back into client settings.
type ApiKeyPatch = Partial<Record<ApiKeySettingName, string>>;

const API_BASE_URL = "/api/osm";

// Per-user resource caps. Mirrors the server-side limits in osm_api.py; the
// backend is the source of truth, these just drive the UI.
const MAX_USER_CREATED_AGENTS = 20; // excludes the 5 starter agents
const MAX_POSTS = 25; // saved + unsaved combined
const MAX_COMMENTS_PER_POST = 30;
const MAX_DOCUMENTS = 10;
const MIN_ENABLED_AGENTS = 3; // the feed needs a floor of enabled voices
const MAX_AGENT_NAME_CHARS = 50;
const MAX_AGENT_USERNAME_CHARS = 20;
const MAX_AGENT_PERSONALITY_CHARS = 500;
const MAX_ROLE_TAGS = 5;
const MAX_ROLE_TAG_CHARS = 20;
// Profile-picture uploads for agents. Mirrors avatar_service.MAX_UPLOAD_BYTES.
const MAX_AGENT_AVATAR_BYTES = 5 * 1024 * 1024;

// Default agents share fixed `agent-...` ids across every user, so their pictures
// are shared static assets bundled with the app rather than per-user data. They
// live in /public/agents/<id>.webp and are resolved by id at render time — the
// db stores nothing for them. Updating a default's picture for everyone is a
// one-line change here plus dropping in a new file.
const DEFAULT_AGENT_AVATAR_IDS = [
  "agent-mira-vale",
  "agent-elias-north",
  "agent-luna-grey",
  "agent-nico-bloom",
  "agent-sienna-hart",
  "agent-max-riddle",
  "agent-poppy-quill",
  "agent-kai-voltage",
  "agent-vesper-odd",
  "agent-rex-banter",
  "agent-astra-moon",
  "agent-jace-mercer",
  "agent-lyra-hale",
  "agent-noah-wilder",
  "agent-elena-cross",
  "agent-iris-calder",
  "agent-atlas-reed",
  "agent-selene-voss",
  "agent-knox-mercer",
  "agent-maya-quill",
  "agent-victor-sloan",
  "agent-ryan-cole",
  "agent-mira-shaw",
  "agent-leo-hart",
  "agent-lily-dawson",
] as const;

const DEFAULT_AGENT_AVATARS: Record<string, string> = Object.fromEntries(
  DEFAULT_AGENT_AVATAR_IDS.map((id) => [id, `/agents/${id}.webp`])
);

// Bundled default images offered as quick-pick options for custom agents.
const DEFAULT_AVATAR_PRESETS: { id: string; url: string }[] =
  DEFAULT_AGENT_AVATAR_IDS.map((id) => ({ id, url: `/agents/${id}.webp` }));

// Render precedence: an uploaded picture (served from the user's Drive through
// the cached proxy) wins, then the bundled default for a starter agent, then ""
// (callers fall back to an initial). The drive id doubles as a cache-busting
// version — a new upload yields a new id, so the URL changes and the browser
// refetches; otherwise the immutable response is served from cache.
function resolveAgentAvatarUrl(
  agent: Pick<Agent, "id" | "avatar_drive_id">
): string {
  if (agent.avatar_drive_id) {
    return `${API_BASE_URL}/agents/${agent.id}/avatar/${encodeURIComponent(
      agent.avatar_drive_id
    )}`;
  }
  return DEFAULT_AGENT_AVATARS[agent.id] || "";
}

const REQUIRED_OSM_BRIDGE_VERSION = "0.3.0";

const REQUIRED_OSM_BRIDGE_CAPABILITIES = [
  "health",
  "diagnostics",
  "generate",
  "pull",
] as const;

const OSM_BRIDGE_TOKEN_STORAGE_KEY = "osm_bridge_token";

const OSM_BRIDGE_DOWNLOAD_URL = "https://github.com/ConvoSatya/osm-bridge-download/releases/tag/v0.3.0";

// Real Ollama Cloud catalog tags shown by default so the dropdown is never
// empty. These are only a starting point — once the user adds an Ollama Cloud
// API key, the live list from /api/tags replaces them (the cloud catalog
// changes over time as models are deprecated).
//
// Chosen for OSM specifically: general-purpose chat/reasoning models that hold
// a persona and write natural discussion prose. gpt-oss:20b leads because it is
// the lightest (level-1) on Ollama's GPU-time quota, so the free/Plus allowance
// stretches furthest across OSM's many posts and comments. Coder-tuned models
// (e.g. qwen3-coder) and extra-heavy frontier models are deliberately excluded:
// they write flatter prose and burn the quota far faster. Small local-only
// models like qwen3:8b are not hosted on Ollama Cloud at all.
const DEFAULT_OLLAMA_CLOUD_MODELS: string[] = [
  "gpt-oss:20b",
  "gpt-oss:120b",
];

const API_PROVIDER_OPTIONS: {
  value: Exclude<Provider, "ollama">;
  label: string;
}[] = [
  { value: "google", label: "Google (Gemini)" },
  { value: "ollama_cloud", label: "Ollama API" },
  { value: "openai", label: "OpenAI" },
  { value: "anthropic", label: "Anthropic (Claude)" },
  { value: "deepseek", label: "DeepSeek" },
];

function getUsernameError(username: string) {
  if (!username.trim()) {
    return "Username is required.";
  }

  if (username.length < 3) {
    return "Username must be at least 3 characters.";
  }

  if (username.length > MAX_AGENT_USERNAME_CHARS) {
    return `Username must be ${MAX_AGENT_USERNAME_CHARS} characters or fewer.`;
  }

  if (username !== username.toLowerCase()) {
    return "Username must use lowercase letters only.";
  }

  if (username.includes(" ")) {
    return "Username cannot contain spaces.";
  }

  if (username.startsWith("@")) {
    return "Do not include @. OSM will display it automatically.";
  }

  if (username.startsWith("_") || username.endsWith("_")) {
    return "Username cannot start or end with an underscore.";
  }

  if (!/^[a-z0-9_]+$/.test(username)) {
    return "Username can only contain lowercase letters, numbers, and underscores.";
  }

  return "";
}

function wait(milliseconds: number) {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

function parseRoleTags(value: string): string[] {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

// In-progress token cleanup: spaces -> hyphens, drop disallowed chars, collapse
// repeated hyphens, cap length. Leading/trailing hyphens are only trimmed on
// commit so the user can still type "very-" on the way to "very-friendly".
function sanitizeRoleTagDraft(raw: string): string {
  return raw
    .replace(/\s+/g, "-")
    .replace(/[^A-Za-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, MAX_ROLE_TAG_CHARS);
}

function RoleTagInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const tags = parseRoleTags(value);
  const [draft, setDraft] = useState("");
  const atTagCap = tags.length >= MAX_ROLE_TAGS;

  function commitToken(token: string) {
    const cleaned = sanitizeRoleTagDraft(token).replace(/^-+|-+$/g, "");
    setDraft("");
    if (!cleaned || tags.length >= MAX_ROLE_TAGS) return;
    if (tags.some((tag) => tag.toLowerCase() === cleaned.toLowerCase())) return;
    onChange([...tags, cleaned].join(", "));
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    if (raw.includes(",")) {
      const segments = raw.split(",");
      // Everything before the last comma is committed; the remainder stays draft.
      segments.slice(0, -1).forEach((segment) => commitToken(segment));
      setDraft(sanitizeRoleTagDraft(segments[segments.length - 1]));
      return;
    }
    setDraft(sanitizeRoleTagDraft(raw));
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "," || event.key === "Enter") {
      event.preventDefault();
      commitToken(draft);
    } else if (event.key === "Backspace" && draft === "" && tags.length > 0) {
      onChange(tags.slice(0, -1).join(", "));
    }
  }

  function removeTag(index: number) {
    onChange(tags.filter((_, i) => i !== index).join(", "));
  }

  return (
    <div className="tag-input">
      <div className="tag-chip-row">
        {tags.map((tag, index) => (
          <span key={`${tag}-${index}`} className="tag-chip">
            {tag}
            <button
              type="button"
              className="tag-chip-remove"
              aria-label={`Remove ${tag}`}
              onClick={() => removeTag(index)}
            >
              ×
            </button>
          </span>
        ))}

        {!atTagCap && (
          <input
            className="tag-input-field"
            value={draft}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onBlur={() => commitToken(draft)}
            placeholder={tags.length === 0 ? "critic, explainer, strategist" : "add tag"}
            maxLength={MAX_ROLE_TAG_CHARS}
          />
        )}
      </div>

      <p className="field-help">
        Press comma or enter to add a tag. Up to {MAX_ROLE_TAGS} tags allowed per agent.
      </p>
    </div>
  );
}

// ---- Connection health ----
// A single in-memory signal ("is the configured AI usable right now?") drives
// both the per-session connection gate and the Settings nav-lock. Failures are
// sorted into three buckets so the gate isn't twitchy.
type ConnectionReason =
  | "bridge_unreachable"
  | "token_invalid"
  | "ollama_unreachable"
  | "model_unavailable"
  | "api_auth"
  | "connect_error"
  | "provider_error"
  | "rate_limited"
  | "read_timeout"
  | "bad_request"
  | "unknown";

type ConnectionBucket = "hard" | "soft" | "transient";

const HARD_REASONS: ConnectionReason[] = [
  "bridge_unreachable",
  "token_invalid",
  "ollama_unreachable",
  "model_unavailable",
  "api_auth",
];
const SOFT_REASONS: ConnectionReason[] = [
  "connect_error",
  "provider_error",
  "unknown",
];

function classifyConnectionReason(reason: ConnectionReason): ConnectionBucket {
  if (HARD_REASONS.includes(reason)) return "hard";
  if (SOFT_REASONS.includes(reason)) return "soft";
  return "transient";
}

const KNOWN_CONNECTION_REASONS = new Set<string>([
  ...HARD_REASONS,
  ...SOFT_REASONS,
  "rate_limited",
  "read_timeout",
  "bad_request",
]);

// Cloud generation/test errors: prefer the backend's x-osm-error-reason header,
// fall back to mapping the HTTP status.
function reasonFromCloudResponse(
  status: number,
  headerReason: string | null
): ConnectionReason {
  if (headerReason && KNOWN_CONNECTION_REASONS.has(headerReason)) {
    return headerReason as ConnectionReason;
  }
  if (status === 401 || status === 403) return "api_auth";
  if (status === 404) return "model_unavailable";
  if (status === 429) return "rate_limited";
  if (status === 504) return "read_timeout";
  if (status === 503) return "connect_error";
  if (status >= 500) return "provider_error";
  if (status === 400) return "bad_request";
  return "unknown";
}

// Local bridge errors are classified from the browser->bridge outcome directly.
function reasonFromBridgeFailure(
  threw: boolean,
  status: number | null
): ConnectionReason {
  if (threw) return "bridge_unreachable";
  if (status === 401 || status === 403) return "token_invalid";
  if (status === 503) return "ollama_unreachable";
  if (status === 404) return "model_unavailable";
  if (status === 429) return "rate_limited";
  if (status === 400) return "bad_request";
  if (status != null && status >= 500) return "provider_error";
  return "unknown";
}

type ReasonTaggedError = Error & { osmReason?: ConnectionReason };

function taggedError(message: string, reason: ConnectionReason): ReasonTaggedError {
  const error: ReasonTaggedError = new Error(message);
  error.osmReason = reason;
  return error;
}

function reasonFromError(error: unknown): ConnectionReason | undefined {
  if (error && typeof error === "object" && "osmReason" in error) {
    return (error as ReasonTaggedError).osmReason;
  }
  return undefined;
}

function connectionReasonMessage(reason: ConnectionReason): string {
  switch (reason) {
    case "bridge_unreachable":
      return "Couldn't reach OSM Bridge. Make sure the OSM Bridge app is open — and if your browser asks to allow a local network connection, choose Allow. (Chrome works best; some browsers block local connections.)";
    case "token_invalid":
      return "Your OSM Bridge token didn't match. Copy the current token from OSM Bridge into Settings.";
    case "ollama_unreachable":
      return "OSM Bridge is running, but it can't reach Ollama. Start Ollama, then reconnect.";
    case "model_unavailable":
      return "Your selected model isn't available. Pick a different model in Settings.";
    case "api_auth":
      return "Your API key was rejected. Update it in Settings.";
    case "connect_error":
      return "Couldn't reach the AI provider. Check your connection, then reconnect.";
    case "provider_error":
      return "The AI provider returned an error. Try again, or pick another model in Settings.";
    case "rate_limited":
      return "You've hit the provider's rate limit. Wait a bit, then try again.";
    case "read_timeout":
      return "The model took too long to respond. Try again or pick a lighter model.";
    case "bad_request":
      return "The request couldn't be processed. Try a different model or a smaller document.";
    default:
      return "Something went wrong with the AI connection.";
  }
}

const MODEL_OPTIONS: ModelOption[] = [
  // -------------------------
  // Local Ollama models
  // -------------------------
  {
    label: "Qwen 3 8B — Local Ollama",
    value: "qwen3:8b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Balanced local model and a good default for development.",
    isCloud: false,
  },
  {
    label: "Mistral Small 3.2 24B — Local Ollama",
    value: "mistral-small3.2:24b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Stronger conversation quality, recommended for users with better systems.",
    isCloud: false,
  },
  {
    label: "Qwen3 14B — Local Ollama",
    value: "qwen3:14b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Stronger Qwen model for better reasoning and richer comments.",
    isCloud: false,
  },
  {
    label: "DeepSeek R1 7B — Local Ollama",
    value: "deepseek-r1:7b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Local reasoning-style model that may be slower but more analytical.",
    isCloud: false,
  },
  {
    label: "DeepSeek R1 14B — Local Ollama",
    value: "deepseek-r1:14b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Larger DeepSeek reasoning model with better quality and heavier hardware needs.",
    isCloud: false,
  },
  {
    label: "Llama 3.1 8B — Local Ollama",
    value: "llama3.1:8b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Strong general local model for writing and reasoning.",
    isCloud: false,
  },
  {
    label: "Llama 3.1 70B — Local Ollama",
    value: "llama3.1:70b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Large local model for high-end machines with stronger output quality.",
    isCloud: false,
  },
  {
    label: "Mistral 7B — Local Ollama",
    value: "mistral:7b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Fast local model with decent writing quality.",
    isCloud: false,
  },
  {
    label: "Mixtral 8x7B — Local Ollama",
    value: "mixtral:8x7b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Heavier mixture-of-experts model with better quality if your hardware can handle it.",
    isCloud: false,
  },
  {
    label: "Gemma 3 4B — Local Ollama",
    value: "gemma3:4b",
    provider: "ollama",
    mode: "local",
    description:
      "Runs through local Ollama on your computer. Smaller local model for weaker machines.",
    isCloud: false,
  },

  // -------------------------
  // Ollama API versions of local models
  // Same model tags, but provider is ollama_cloud and mode is api.
  // -------------------------
  {
    label: "Qwen 3 8B — Ollama API",
    value: "qwen3:8b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Mistral Small 3.2 24B — Ollama API",
    value: "mistral-small3.2:24b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Qwen3 14B — Ollama API",
    value: "qwen3:14b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "DeepSeek R1 7B — Ollama API",
    value: "deepseek-r1:7b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "DeepSeek R1 14B — Ollama API",
    value: "deepseek-r1:14b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Llama 3.1 8B — Ollama API",
    value: "llama3.1:8b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Llama 3.1 70B — Ollama API",
    value: "llama3.1:70b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Mistral 7B — Ollama API",
    value: "mistral:7b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Mixtral 8x7B — Ollama API",
    value: "mixtral:8x7b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },
  {
    label: "Gemma 3 4B — Ollama API",
    value: "gemma3:4b",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API instead of local Ollama. Requires an Ollama API key.",
    isCloud: true,
  },

  // -------------------------
  // Ollama API cloud-only / large models
  // -------------------------
  {
    label: "DeepSeek V3.1 671B — Ollama API",
    value: "deepseek-v3.1:671b-cloud",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API. Requires an Ollama API key and does not use local Ollama.",
    isCloud: true,
  },
  {
    label: "GPT-OSS 120B — Ollama API",
    value: "gpt-oss:120b-cloud",
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API. Useful when you want a larger model without local GPU requirements.",
    isCloud: true,
  },

  // -------------------------
  // OpenAI API models
  // -------------------------
  {
    label: "OpenAI GPT-5.4 — OpenAI API",
    value: "gpt-5.4",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. Balanced premium option for professional-quality posts.",
    isCloud: true,
  },
  {
    label: "OpenAI GPT-5.5 Pro — OpenAI API",
    value: "gpt-5.5-pro",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. Premium option for stronger post quality and deeper reasoning.",
    isCloud: true,
  },
  {
    label: "OpenAI GPT-5.5 — OpenAI API",
    value: "gpt-5.5",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. Strong choice for high-quality writing and document-heavy posts.",
    isCloud: true,
  },
  {
    label: "OpenAI GPT-5.4 Pro — OpenAI API",
    value: "gpt-5.4-pro",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. More precise version of GPT-5.4 for stronger output quality.",
    isCloud: true,
  },
  {
    label: "OpenAI GPT-5.4 Mini — OpenAI API",
    value: "gpt-5.4-mini",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. Faster and cheaper GPT-5.4-class option for frequent post generation.",
    isCloud: true,
  },
  {
    label: "OpenAI GPT-5.4 Nano — OpenAI API",
    value: "gpt-5.4-nano",
    provider: "openai",
    mode: "api",
    description:
      "Runs through the OpenAI API. Lowest-cost GPT-5.4-class option for simple, high-volume generation.",
    isCloud: true,
  },

  // -------------------------
  // Anthropic API models
  // -------------------------
  {
    label: "Claude Opus 4.5 — Anthropic API",
    value: "claude-opus-4-5",
    provider: "anthropic",
    mode: "api",
    description:
      "Runs through the Anthropic API. Premium model for nuanced writing, analysis, and long-context reasoning.",
    isCloud: true,
  },
  {
    label: "Claude Sonnet 4.5 — Anthropic API",
    value: "claude-sonnet-4-5",
    provider: "anthropic",
    mode: "api",
    description:
      "Runs through the Anthropic API. Strong balanced option for writing, analysis, and document-grounded generation.",
    isCloud: true,
  },
  {
    label: "Claude Haiku 4.5 — Anthropic API",
    value: "claude-haiku-4-5",
    provider: "anthropic",
    mode: "api",
    description:
      "Runs through the Anthropic API. Faster, lighter Anthropic option for frequent generation.",
    isCloud: true,
  },

  // -------------------------
  // Google API models
  // -------------------------
  {
    label: "Gemini 3 Pro Preview — Google API",
    value: "gemini-3-pro-preview",
    provider: "google",
    mode: "api",
    description:
      "Runs through the Google API. Premium Gemini option for higher-quality generation.",
    isCloud: true,
  },
  {
    label: "Gemini 3 Flash Preview — Google API",
    value: "gemini-3-flash-preview",
    provider: "google",
    mode: "api",
    description:
      "Runs through the Google API. Faster Gemini option for cheaper, frequent post generation.",
    isCloud: true,
  },

  // -------------------------
  // DeepSeek API models
  // -------------------------
  {
    label: "DeepSeek Reasoner — DeepSeek API",
    value: "deepseek-reasoner",
    provider: "deepseek",
    mode: "api",
    description:
      "Runs through the DeepSeek API. Reasoning model for more analytical posts.",
    isCloud: true,
  },
  {
    label: "DeepSeek Chat — DeepSeek API",
    value: "deepseek-chat",
    provider: "deepseek",
    mode: "api",
    description:
      "Runs through the DeepSeek API. General DeepSeek-hosted chat model for post generation.",
    isCloud: true,
  },
];

function createRangeId() {
  return crypto.randomUUID();
}

function formatDocumentPages(contextPages: string): string {
  const trimmed = (contextPages || "").trim();
  if (!trimmed || trimmed.toLowerCase() === "all") {
    return "all pages";
  }
  return /[-,]/.test(trimmed) ? `pages ${trimmed}` : `page ${trimmed}`;
}

function parseContextPagesToRanges(contextPages: string): PageRange[] {
  if (!contextPages || contextPages.trim().toLowerCase() === "all") {
    return [{ id: createRangeId(), start: "1", end: "1" }];
  }

  return contextPages
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [start, end] = part.split("-").map((value) => value.trim());

      return {
        id: createRangeId(),
        start: start || "1",
        end: end || start || "1",
      };
    });
}

function rangesToContextPages(ranges: PageRange[]) {
  const parsedRanges = ranges
    .map((range) => {
      const rawStart = Number.parseInt(range.start.trim(), 10);
      const rawEnd = Number.parseInt(range.end.trim(), 10);

      if (Number.isNaN(rawStart) || Number.isNaN(rawEnd)) {
        return null;
      }

      const start = Math.min(rawStart, rawEnd);
      const end = Math.max(rawStart, rawEnd);

      if (start < 1 || end < 1) {
        return null;
      }

      return { start, end };
    })
    .filter((range): range is { start: number; end: number } => range !== null)
    .sort((a, b) => a.start - b.start);

  if (parsedRanges.length === 0) {
    return "all";
  }

  const mergedRanges: { start: number; end: number }[] = [];

  for (const range of parsedRanges) {
    const lastRange = mergedRanges[mergedRanges.length - 1];

    if (!lastRange) {
      mergedRanges.push(range);
      continue;
    }

    if (range.start <= lastRange.end + 1) {
      lastRange.end = Math.max(lastRange.end, range.end);
    } else {
      mergedRanges.push(range);
    }
  }

  return mergedRanges
    .map((range) =>
      range.start === range.end ? `${range.start}` : `${range.start}-${range.end}`
    )
    .join(", ");
}

function getRangeWarning(range: PageRange) {
  const start = Number.parseInt(range.start.trim(), 10);
  const end = Number.parseInt(range.end.trim(), 10);

  if (!range.start.trim() || !range.end.trim()) {
    return "Incomplete range. This range will be ignored until both boxes are filled.";
  }

  if (Number.isNaN(start) || Number.isNaN(end)) {
    return "Invalid range. Use page numbers only.";
  }

  if (start < 1 || end < 1) {
    return "Page numbers should start from 1.";
  }

  if (start > end) {
    return `This range will be treated as ${end}-${start}.`;
  }

  return "";
}

function compareSemanticVersions(left: string, right: string) {
  const leftParts = left.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const rightParts = right.split(".").map((part) => Number.parseInt(part, 10) || 0);

  const maxLength = Math.max(leftParts.length, rightParts.length);

  for (let index = 0; index < maxLength; index += 1) {
    const leftValue = leftParts[index] ?? 0;
    const rightValue = rightParts[index] ?? 0;

    if (leftValue > rightValue) {
      return 1;
    }

    if (leftValue < rightValue) {
      return -1;
    }
  }

  return 0;
}

function App({ userAvatarUrl = "" }: { userAvatarUrl?: string }) {
  const [activePage, setActivePage] = useState<
    "feed" | "documents" | "agents" | "settings"
  >("feed");



  const [posts, setPosts] = useState<Post[]>([]);
  const [body, setBody] = useState("");

  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const composerAddMenuRef = useRef<HTMLDivElement>(null);

  const [postDocumentId, setPostDocumentId] =
    useState("");

  const [
    isComposerAddMenuOpen,
    setIsComposerAddMenuOpen,
  ] = useState(false);

  const [
    isGroundingPickerOpen,
    setIsGroundingPickerOpen,
  ] = useState(false);

  useEffect(() => {
    const el = bodyRef.current;

    if (!el) {
      return;
    }

    el.style.height = "auto";
    el.style.height = `${Math.min(
      el.scrollHeight,
      150
    )}px`;
  }, [body]);

  useEffect(() => {
    if (!isComposerAddMenuOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        composerAddMenuRef.current &&
        !composerAddMenuRef.current.contains(target)
      ) {
        setIsComposerAddMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsComposerAddMenuOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isComposerAddMenuOpen]);



  const [commentsByPostId, setCommentsByPostId] = useState<
    Record<string, Comment[]>
  >({});

  const [queueStatusByPostId, setQueueStatusByPostId] = useState<
    Record<string, CommentQueueStatus>
  >({});

  const [processingQueuePostIds, setProcessingQueuePostIds] = useState<
    Record<string, boolean>
  >({});

  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const selectedPostDocument =
    documents.find(
      (document) =>
        document.id === postDocumentId
    ) ?? null;
  const [isUploadingDocument, setIsUploadingDocument] = useState(false);

  const [agents, setAgents] = useState<Agent[]>([]);
  const [agentName, setAgentName] = useState("");
  const [agentUsername, setAgentUsername] = useState("");
  const [agentRoleTag, setAgentRoleTag] = useState("");
  const [agentPersonality, setAgentPersonality] = useState("");
  const [agentGender, setAgentGender] = useState<AgentGender>("neutral");
  const [agentDisposition, setAgentDisposition] =
    useState<AgentDisposition>("neutral");
  const [agentAvatarFile, setAgentAvatarFile] = useState<File | null>(null);
  const [isCreatingAgent, setIsCreatingAgent] = useState(false);

  const [settings, setSettings] = useState<AppSettings>({
    generation_mode: "local",
    provider: "ollama",
    model_name: "qwen3:8b",
    user_username: "you",
    agent_category: "companionship_reflection",
    post_expiry_minutes: 120,
    enable_agent_emotion: false,
    enable_document_grounding: true,
    max_parallel_agent_generations: 1,
    max_local_context: 8192,
    ollama_base_url: "http://127.0.0.1:11434",
    bridge_base_url: "http://127.0.0.1:17645",
    ollama_api_key_set: false,
    ollama_api_key_masked: "",
    openai_api_key_set: false,
    openai_api_key_masked: "",
    anthropic_api_key_set: false,
    anthropic_api_key_masked: "",
    google_api_key_set: false,
    google_api_key_masked: "",
    deepseek_api_key_set: false,
    deepseek_api_key_masked: "",
    onboarding_completed: false,
  });

  const [isLoadingPosts, setIsLoadingPosts] = useState(true);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  // True when the initial OSM data load failed. Distinguishes "couldn't load
  // your data" from "genuinely new user" so a transient failure never drops the
  // user into the setup wizard (which could overwrite real data).
  const [initialLoadFailed, setInitialLoadFailed] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [error, setError] = useState("");

  // Global "a post is being generated" lock (mutual exclusion). True only while
  // a post body is being created — by the user OR an agent — and released the
  // instant the post exists, so the agent comment queue still flows. While true:
  // every Make Post button, the feed composer, and all comment inputs are
  // disabled, and a floating indicator explains why.
  const [isGeneratingPost, setIsGeneratingPost] = useState(false);
  const [postBusyLabel, setPostBusyLabel] = useState("");

  // Transient success confirmation toast (e.g. "Settings saved"). Call
  // showSuccessToast(message); the effect below shows it and auto-dismisses
  // after a couple seconds, resetting the timer on each new success.
  const [successToastMessage, setSuccessToastMessage] = useState("");
  const [successToastTick, setSuccessToastTick] = useState(0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const triggerSuccessToast = useCallback((message: string) => {
    setSuccessToastMessage(message);
    setSuccessToastTick((tick) => tick + 1);
  }, []);

  // Connection health (per browser load; drives the gate + nav-lock).
  const [connectionHealthy, setConnectionHealthy] = useState(false);
  const [showConnectionGate, setShowConnectionGate] = useState(true);
  const [isCheckingConnection, setIsCheckingConnection] = useState(false);
  const [connectionReason, setConnectionReason] = useState<ConnectionReason | null>(
    null
  );
  const [connectionMessage, setConnectionMessage] = useState("");
  const consecutiveSoftFailures = useRef(0);
  const initialConnectionCheckStarted = useRef(false);

  const [bridgeToken, setBridgeToken] = useState(() => {
    if (typeof window === "undefined") {
      return "";
    }

    // The bridge token is a credential for the user's local bridge, so we keep
    // it only for the current session (sessionStorage) rather than persisting it
    // on the device indefinitely. Migrate + clear any token left in
    // localStorage by older builds so it doesn't linger.
    const legacyToken = window.localStorage.getItem(
      OSM_BRIDGE_TOKEN_STORAGE_KEY
    );
    if (legacyToken) {
      window.localStorage.removeItem(OSM_BRIDGE_TOKEN_STORAGE_KEY);
      window.sessionStorage.setItem(OSM_BRIDGE_TOKEN_STORAGE_KEY, legacyToken);
    }

    return window.sessionStorage.getItem(OSM_BRIDGE_TOKEN_STORAGE_KEY) ?? "";
  });

  useEffect(() => {
    const trimmedToken = bridgeToken.trim();

    if (trimmedToken) {
      window.sessionStorage.setItem(OSM_BRIDGE_TOKEN_STORAGE_KEY, trimmedToken);
    } else {
      window.sessionStorage.removeItem(OSM_BRIDGE_TOKEN_STORAGE_KEY);
    }
  }, [bridgeToken]);

  // Called by generation feeders on success — resets the soft-failure streak.
  const reportGenerationSuccess = useCallback(() => {
    consecutiveSoftFailures.current = 0;
  }, []);

  // Called by generation feeders on failure. Hard reasons re-gate immediately;
  // soft reasons re-gate after a streak; transient reasons only surface.
  const reportGenerationFailure = useCallback(
    (reason: ConnectionReason, opts?: { background?: boolean }) => {
      const bucket = classifyConnectionReason(reason);
      if (bucket === "transient") {
        return;
      }

      const lock = () => {
        setConnectionReason(reason);
        setConnectionMessage(connectionReasonMessage(reason));
        setConnectionHealthy(false);
        setShowConnectionGate(false);
        setActivePage("settings");
      };

      if (bucket === "hard") {
        consecutiveSoftFailures.current = 0;
        lock();
        return;
      }

      consecutiveSoftFailures.current += 1;
      const threshold = opts?.background ? 3 : 2;
      if (consecutiveSoftFailures.current >= threshold) {
        lock();
      }
    },
    []
  );

  // Reusable connection check from saved settings (drives the gate + reconnect).
  const runConnectionCheck = useCallback(async (): Promise<{
    ok: boolean;
    reason?: ConnectionReason;
    message?: string;
  }> => {
    const isLocal =
      settings.provider === "ollama" && settings.generation_mode === "local";

    if (isLocal) {
      const bridgeBaseUrl =
        settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";
      const ollamaBaseUrl =
        settings.ollama_base_url?.trim() || "http://127.0.0.1:11434";

      if (!bridgeToken.trim()) {
        return {
          ok: false,
          reason: "token_invalid",
          message:
            "Paste the token from your OSM Bridge app in Settings, then reconnect.",
        };
      }

      try {
        const healthResponse = await fetch(`${bridgeBaseUrl}/health`);
        const health = await healthResponse.json();
        if (!healthResponse.ok || !health.ok) {
          return {
            ok: false,
            reason: "bridge_unreachable",
            message: connectionReasonMessage("bridge_unreachable"),
          };
        }
      } catch {
        return {
          ok: false,
          reason: "bridge_unreachable",
          message: connectionReasonMessage("bridge_unreachable"),
        };
      }

      try {
        const diagResponse = await fetch(`${bridgeBaseUrl}/diagnostics`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-OSM-Bridge-Token": bridgeToken.trim(),
          },
          body: JSON.stringify({
            model: settings.model_name,
            ollama_base_url: ollamaBaseUrl,
          }),
        });
        const diag = await diagResponse.json();
        if (!diag.token_ok) {
          return {
            ok: false,
            reason: "token_invalid",
            message: connectionReasonMessage("token_invalid"),
          };
        }
        if (!diag.ollama_reachable) {
          return {
            ok: false,
            reason: "ollama_unreachable",
            message: connectionReasonMessage("ollama_unreachable"),
          };
        }
        // model_installed === false is a warning, not a block.
        return { ok: true };
      } catch {
        return {
          ok: false,
          reason: "bridge_unreachable",
          message: connectionReasonMessage("bridge_unreachable"),
        };
      }
    }

    // API mode: prove the provider/model/key generate.
    try {
      const response = await fetch(`${API_BASE_URL}/settings/test-generation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      if (!response.ok) {
        const reason = reasonFromCloudResponse(
          response.status,
          response.headers.get("x-osm-error-reason")
        );
        let detail = "";
        try {
          detail = (await response.json())?.detail ?? "";
        } catch {
          detail = "";
        }
        return { ok: false, reason, message: detail || connectionReasonMessage(reason) };
      }
      return { ok: true };
    } catch {
      return {
        ok: false,
        reason: "connect_error",
        message: connectionReasonMessage("connect_error"),
      };
    }
  }, [settings, bridgeToken]);

  // Runs the check and applies the result to connection state.
  const attemptConnection = useCallback(async () => {
    setIsCheckingConnection(true);
    try {
      const result = await runConnectionCheck();
      if (result.ok) {
        consecutiveSoftFailures.current = 0;
        setConnectionReason(null);
        setConnectionMessage("");
        setConnectionHealthy(true);
        setShowConnectionGate(false);
      } else {
        setConnectionReason(result.reason ?? "unknown");
        setConnectionMessage(
          result.message ?? connectionReasonMessage(result.reason ?? "unknown")
        );
        setConnectionHealthy(false);
      }
      return result;
    } finally {
      setIsCheckingConnection(false);
    }
  }, [runConnectionCheck]);

  // Auto-run the gate check once, the first time it's shown for a completed setup.
  useEffect(() => {
    if (
      !isInitialLoading &&
      settings.onboarding_completed &&
      showConnectionGate &&
      !connectionHealthy &&
      !initialConnectionCheckStarted.current
    ) {
      initialConnectionCheckStarted.current = true;
      void attemptConnection();
    }
  }, [
    isInitialLoading,
    settings.onboarding_completed,
    showConnectionGate,
    connectionHealthy,
    attemptConnection,
  ]);

  // While the connection is unhealthy, keep the user pinned to Settings.
  useEffect(() => {
    if (
      settings.onboarding_completed &&
      !connectionHealthy &&
      !showConnectionGate &&
      activePage !== "settings"
    ) {
      setActivePage("settings");
    }
  }, [connectionHealthy, showConnectionGate, activePage, settings.onboarding_completed]);

  // When the connection becomes healthy (first entry or after a reconnect),
  // resume any post whose comment queue still has parked/pending work, so
  // comments that were paused by a connection drop get made automatically.
  const wasConnectionHealthy = useRef(false);
  useEffect(() => {
    if (connectionHealthy && !wasConnectionHealthy.current) {
      posts.forEach((post) => {
        const status = queueStatusByPostId[post.id];
        if (status && (status.is_locked || (status.waiting_count ?? 0) > 0)) {
          void processQueueForPost(post.id);
        }
      });
    }
    wasConnectionHealthy.current = connectionHealthy;
  }, [connectionHealthy, posts, queueStatusByPostId]);

  // Self-healing queue driver.
  //
  // The comment queue is normally drained by processQueueForPost(), which is
  // kicked when a post or comment is created and on reconnect. But that is the
  // ONLY driver: if it ever stops while jobs are still pending -- an error
  // mid-generation, the loop's safety cap, navigating away and back -- the post
  // stays "locked" and the composer is stuck on "Agents are replying..." forever,
  // because the per-post effect below only *polls* status; it never resumes the
  // draining. This watchdog restarts draining for any post that is still locked
  // but has no active driver, so a stalled queue always recovers on its own.
  //
  // Refs (not deps) so the single interval always sees the latest state without
  // being torn down and recreated on every status poll.
  const processQueueRef = useRef(processQueueForPost);
  processQueueRef.current = processQueueForPost;
  const postsRef = useRef(posts);
  postsRef.current = posts;
  const queueStatusRef = useRef(queueStatusByPostId);
  queueStatusRef.current = queueStatusByPostId;
  const processingQueueRef = useRef(processingQueuePostIds);
  processingQueueRef.current = processingQueuePostIds;
  const connectionHealthyRef = useRef(connectionHealthy);
  connectionHealthyRef.current = connectionHealthy;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (!connectionHealthyRef.current) {
        return;
      }
      for (const post of postsRef.current) {
        const status = queueStatusRef.current[post.id];
        const alreadyDraining = processingQueueRef.current[post.id];
        if (status?.is_locked && !alreadyDraining) {
          // processQueueForPost re-checks status on entry and exits immediately
          // if it isn't actually locked, so a spurious kick is cheap.
          void processQueueRef.current(post.id);
        }
      }
    }, 4000);
    return () => window.clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show the success toast on each trigger, then auto-dismiss.
  useEffect(() => {
    if (successToastTick === 0) {
      return;
    }
    setShowSuccessToast(true);
    const timer = window.setTimeout(() => setShowSuccessToast(false), 2500);
    return () => window.clearTimeout(timer);
  }, [successToastTick]);

  async function requireCompatibleBridge() {
    const bridgeBaseUrl =
      settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";

    const response = await fetch(`${bridgeBaseUrl}/health`, {
      method: "GET",
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(
        "OSM Bridge is not responding correctly. Please open the latest OSM Bridge and try again."
      );
    }

    if (!data.version) {
      throw new Error(
        "Your OSM Bridge app is outdated. Please download the latest OSM Bridge to use Local Ollama."
      );
    }

    if (
      compareSemanticVersions(data.version, REQUIRED_OSM_BRIDGE_VERSION) < 0
    ) {
      throw new Error(
        `Your OSM Bridge app is outdated. OSM requires version ${REQUIRED_OSM_BRIDGE_VERSION} or newer. You are using version ${data.version}. Please download the latest OSM Bridge.`
      );
    }

    const capabilities = data.capabilities ?? {};

    const missingCapabilities = REQUIRED_OSM_BRIDGE_CAPABILITIES.filter(
      (capability) => capabilities[capability] !== true
    );

    if (missingCapabilities.length > 0) {
      throw new Error(
        `Your OSM Bridge app is missing required features: ${missingCapabilities.join(
          ", "
        )}. Please download the latest OSM Bridge.`
      );
    }

    return data;
  }

  async function createPost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!body.trim()) {
      setError("Post body is required.");
      return;
    }

    const payload: CreatePostPayload = {
      author_type: "user",
      author_name: "You",
      body: body.trim(),
    };

    if (postDocumentId) {
      payload.document_id = postDocumentId;
    }

    setIsCreatingPost(true);
    setIsGeneratingPost(true);
    setPostBusyLabel("Posting your post…");
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to create post.");
      }

      const newPost = await response.json();

      setPosts((currentPosts) => [newPost, ...currentPosts]);
      setCommentsByPostId((current) => ({
        ...current,
        [newPost.id]: [],
      }));

      setBody("");
      setPostDocumentId("");
      setIsGroundingPickerOpen(false);
      setIsComposerAddMenuOpen(false);

      // Post exists now → release the global lock before the comment queue runs
      // (agent comments are fine to flow with the rest of the UI usable).
      setIsGeneratingPost(false);
      setPostBusyLabel("");

      await loadQueueStatus(newPost.id);
      await processQueueForPost(newPost.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsCreatingPost(false);
      setIsGeneratingPost(false);
      setPostBusyLabel("");
    }
  }

  async function deletePost(postId: string) {
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to delete post.");
      }

      setPosts((currentPosts) =>
        currentPosts.filter((post) => post.id !== postId)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const loadComments = useCallback(async (postId: string) => {
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to load comments.");
      }

      const data = await response.json();

      setCommentsByPostId((current) => ({
        ...current,
        [postId]: data.comments,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }, []);

  const loadQueueStatus = useCallback(async (postId: string) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/posts/${postId}/comment-queue/status`
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to load queue status.");
      }

      const status = await response.json();

      setQueueStatusByPostId((current) => ({
        ...current,
        [postId]: status,
      }));

      return status as CommentQueueStatus;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      return null;
    }
  }, []);

  async function processNextQueueJobWithBridge(postId: string) {
    if (!bridgeToken.trim()) {
      throw new Error(
        "OSM Bridge token is missing. Open OSM Bridge, copy the token, and paste it in Settings."
      );
    }

    const prepareResponse = await fetch(
      `${API_BASE_URL}/posts/${postId}/comment-queue/prepare-next`,
      {
        method: "POST",
      }
    );

    const prepared = await prepareResponse.json();

    if (!prepareResponse.ok) {
      throw new Error(
        prepared.detail ?? "Failed to prepare local bridge comment."
      );
    }

    if (prepared.status !== "ready") {
      return prepared;
    }

    let rawResponse = "";

    try {
      rawResponse = await generateWithLocalBridge({
        prompt: prepared.prompt,
        modelName: prepared.model_name,
        ollamaBaseUrl: prepared.ollama_base_url,
        options: prepared.options ?? {},
        background: true,
      });
    } catch (err) {
      const failResponse = await fetch(
        `${API_BASE_URL}/posts/${postId}/comment-queue/fail`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            job_id: prepared.job_id,
            error:
              err instanceof Error
                ? err.message
                : "Local bridge comment generation failed.",
            reason: reasonFromError(err) ?? null,
          }),
        }
      );

      const failed = await failResponse.json();

      if (!failResponse.ok) {
        throw new Error(
          failed.detail ?? "Failed to update failed local bridge comment job."
        );
      }

      return failed;
    }

    const completeResponse = await fetch(
      `${API_BASE_URL}/posts/${postId}/comment-queue/complete`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          job_id: prepared.job_id,
          raw_response: rawResponse,
        }),
      }
    );

    const completed = await completeResponse.json();

    if (!completeResponse.ok) {
      throw new Error(
        completed.detail ?? "Failed to complete local bridge comment job."
      );
    }

    if (completed.status === "completed" && completed.comment) {
      await updateMemoryWithLocalBridge(postId, completed.comment);
    }

    return completed;

  }

  async function runLocalBridgeMemoryStep({
    postId,
    commentId,
    preparePath,
    completePath,
  }: {
    postId: string;
    commentId: string;
    preparePath: string;
    completePath: string;
  }) {
    const prepareResponse = await fetch(`${API_BASE_URL}${preparePath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment_id: commentId,
      }),
    });

    const prepared = await prepareResponse.json();

    if (!prepareResponse.ok) {
      throw new Error(prepared.detail ?? "Failed to prepare memory update.");
    }

    if (prepared.status !== "ready") {
      return prepared;
    }

    const rawResponse = await generateWithLocalBridge({
      prompt: prepared.prompt,
      modelName: prepared.model_name,
      ollamaBaseUrl: prepared.ollama_base_url,
      options: prepared.options ?? {},
    });

    const completeResponse = await fetch(`${API_BASE_URL}${completePath}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment_id: commentId,
        raw_response: rawResponse,
      }),
    });

    const completed = await completeResponse.json();

    if (!completeResponse.ok) {
      throw new Error(completed.detail ?? "Failed to complete memory update.");
    }

    return completed;
  }

  async function updateMemoryWithLocalBridge(postId: string, comment: Comment) {
    if (!isLocalOllamaSelected()) {
      return;
    }

    try {
      await runLocalBridgeMemoryStep({
        postId,
        commentId: comment.id,
        preparePath: `/posts/${postId}/memory/global-summary/prepare`,
        completePath: `/posts/${postId}/memory/global-summary/complete`,
      });

      if (comment.author_type === "agent") {
        await runLocalBridgeMemoryStep({
          postId,
          commentId: comment.id,
          preparePath: `/posts/${postId}/memory/agent-state/prepare`,
          completePath: `/posts/${postId}/memory/agent-state/complete`,
        });
      }
    } catch (err) {
      console.warn("Local bridge memory update failed:", err);
    }
  }

  async function processQueueForPost(postId: string) {
    setProcessingQueuePostIds((current) => ({
      ...current,
      [postId]: true,
    }));

    // Cap the number of loop iterations as a safety net. This needs enough
    // headroom to cover several queued agents plus their retries and any
    // "busy"/"retry" waits, so it is much larger than the per-post agent count.
    let safetyCounter = 0;

    try {
      while (safetyCounter < 60) {
        safetyCounter += 1;

        const statusBefore = await loadQueueStatus(postId);

        if (statusBefore === null) {
          // The status fetch failed transiently (e.g. a blip while several posts
          // poll at once). Do NOT treat that as "queue drained" -- breaking here
          // would strand any pending jobs and leave the composer stuck on
          // "Agents are replying...". Wait briefly and retry within the cap.
          // eslint-disable-next-line no-console
          console.warn(
            `[OSM queue] post ${postId} iter ${safetyCounter}: status fetch failed; retrying instead of stopping.`
          );
          await wait(1000);
          continue;
        }

        if (!statusBefore.is_locked) {
          // eslint-disable-next-line no-console
          console.debug(
            `[OSM queue] post ${postId}: genuinely unlocked at iter ${safetyCounter}, stopping drain.`
          );
          break;
        }

        let data;

        if (isLocalOllamaSelected()) {
          data = await processNextQueueJobWithBridge(postId);
        } else {
          const response = await fetch(
            `${API_BASE_URL}/posts/${postId}/comment-queue/process-next`,
            {
              method: "POST",
            }
          );

          if (!response.ok) {
            reportGenerationFailure(
              reasonFromCloudResponse(
                response.status,
                response.headers.get("x-osm-error-reason")
              ),
              { background: true }
            );
            const responseData = await response.json();
            throw new Error(
              responseData.detail ?? "Failed to process comment queue."
            );
          }

          reportGenerationSuccess();
          data = await response.json();
        }

        // eslint-disable-next-line no-console
        console.debug(
          `[OSM queue] post ${postId} iter ${safetyCounter}: process result status =`,
          data?.status,
          data?.message ?? ""
        );

        if (data.status === "busy") {
          await wait(1500);
          continue;
        }

        if (data.status === "empty") {
          break;
        }

        if (data.status === "waiting") {
          // The job was parked by a connection issue (attempt refunded). Stop
          // draining now — it resumes automatically on reconnect.
          await loadQueueStatus(postId);
          break;
        }

        if (data.status === "retry") {
          // The job hit a transient error (e.g. a slow local model timed out) and
          // was requeued on the server. Wait briefly, then keep going so this and
          // the other agents still get their turn.
          await loadQueueStatus(postId);
          await wait(1500);
          continue;
        }

        if (data.status === "failed") {
          // This single agent exhausted its retries. Do NOT abort the whole loop:
          // the remaining agents should still post their comments. Surface the
          // error but continue draining the queue.
          setError(data.message ?? "An agent comment failed after several retries.");
          await loadQueueStatus(postId);
          continue;
        }

        // Important: refresh comments immediately after each processed queue job.
        await loadComments(postId);

        // Important: refresh status so the "commenting..." names update.
        await loadQueueStatus(postId);

        // Important: give the browser time to paint the newly added comment
        // before starting the next agent generation.
        await wait(700);
      }

      if (safetyCounter >= 60) {
        // eslint-disable-next-line no-console
        console.warn(
          `[OSM queue] post ${postId}: hit 60-iteration safety cap; jobs may still be pending.`
        );
      }

      await loadComments(postId);
      await loadQueueStatus(postId);
    } catch (err) {
      // The real cause of a stalled comment queue surfaces here. Log the full
      // error (message + stack) plus which iteration aborted, so a stuck post is
      // diagnosable instead of collapsing to a generic "Something went wrong".
      // eslint-disable-next-line no-console
      console.error(
        `[OSM queue] drain loop ABORTED for post ${postId} at iter ${safetyCounter}/60:`,
        err
      );
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setProcessingQueuePostIds((current) => ({
        ...current,
        [postId]: false,
      }));
    }
  }

  async function createUserComment(
    postId: string,
    body: string,
    replyingTo: string | null,
    replyingToCommentId: string | null
  ) {
    if (!body.trim()) {
      setError("Comment body is required.");
      return;
    }

    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          body: body.trim(),
          replying_to: replyingTo,
          replying_to_comment_id: replyingToCommentId,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to create comment.");
      }

      const createdComment = await response.json();

      setCommentsByPostId((current) => ({
        ...current,
        [postId]: [...(current[postId] ?? []), createdComment],
      }));

      if (isLocalOllamaSelected()) {
        await updateMemoryWithLocalBridge(postId, createdComment);
      }

      await loadQueueStatus(postId);
      await processQueueForPost(postId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function deleteComment(postId: string, commentId: string) {
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to delete comment.");
      }

      setCommentsByPostId((current) => ({
        ...current,
        [postId]: (current[postId] ?? []).filter(
          (comment) => comment.id !== commentId
        ),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function uploadDocument(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please select a PDF document first.");
      return;
    }

    if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {
      setError("OSM currently accepts PDF files only.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    setIsUploadingDocument(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/documents/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to upload document.");
      }

      const uploadedDocument = await response.json();

      setDocuments((currentDocuments) => [uploadedDocument, ...currentDocuments]);
      setSelectedFile(null);

      const fileInput = document.getElementById(
        "documentFile"
      ) as HTMLInputElement | null;

      if (fileInput) {
        fileInput.value = "";
      }

      triggerSuccessToast("Document uploaded");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsUploadingDocument(false);
    }
  }

  async function updateDocumentContextPages(
    documentId: string,
    contextPages: string
  ) {
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/documents/${documentId}/context-pages`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            context_pages: contextPages.trim() || "all",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update document context pages.");
      }

      const updatedDocument = await response.json();

      setDocuments((currentDocuments) =>
        currentDocuments.map((document) =>
          document.id === updatedDocument.id ? updatedDocument : document
        )
      );

      triggerSuccessToast("Context selection saved");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function deleteDocument(documentId: string) {
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/documents/${documentId}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.detail ??
            "Failed to delete document. Delete any posts that use it first."
        );
      }

      setDocuments((currentDocuments) =>
        currentDocuments.filter((document) => document.id !== documentId)
      );

      if (postDocumentId === documentId) {
        setPostDocumentId("");
        setIsGroundingPickerOpen(false);
      }

      triggerSuccessToast("Document deleted");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function createAgent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const agentUsernameError = getUsernameError(agentUsername);

    if (agentUsernameError) {
      setError(agentUsernameError);
      return;
    }

    if (!agentName.trim() || !agentRoleTag.trim() || !agentPersonality.trim()) {
      setError("Agent name, role/tag, and personality are required.");
      return;
    }

    setIsCreatingAgent(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/agents`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: agentName.trim(),
          username: agentUsername.trim(),
          role_tag: agentRoleTag.trim(),
          personality: agentPersonality.trim(),
          gender: agentGender,
          disposition: agentDisposition,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to create agent.");
      }

      const createdAgent = await response.json();

      setAgents((currentAgents) => [...currentAgents, createdAgent]);

      // If a picture was chosen, upload it now that the agent exists. A failed
      // upload shouldn't undo the created agent, so it just surfaces an error.
      if (agentAvatarFile) {
        await uploadAgentAvatar(createdAgent.id, agentAvatarFile);
      }

      setAgentName("");
      setAgentUsername("");
      setAgentRoleTag("");
      setAgentPersonality("");
      setAgentGender("neutral");
      setAgentDisposition("neutral");
      setAgentAvatarFile(null);
      triggerSuccessToast("Agent created");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsCreatingAgent(false);
    }
  }

  async function deleteAgent(agentId: string) {
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/agents/${agentId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete agent.");
      }

      setAgents((currentAgents) =>
        currentAgents.filter((agent) => agent.id !== agentId)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function toggleAgentEnabled(agentId: string, enabled: boolean) {
    setError("");

    // Optimistic update; revert on failure.
    setAgents((currentAgents) =>
      currentAgents.map((agent) =>
        agent.id === agentId ? { ...agent, enabled } : agent
      )
    );

    try {
      const response = await fetch(`${API_BASE_URL}/agents/${agentId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.detail ?? "Failed to update agent.");
      }

      const updated = await response.json();
      setAgents((currentAgents) =>
        currentAgents.map((agent) => (agent.id === agentId ? updated : agent))
      );
    } catch (err) {
      setAgents((currentAgents) =>
        currentAgents.map((agent) =>
          agent.id === agentId ? { ...agent, enabled: !enabled } : agent
        )
      );
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function uploadAgentAvatar(agentId: string, file: File) {
    setError("");

    if (file.size > MAX_AGENT_AVATAR_BYTES) {
      setError("Image is too large (max 5 MB).");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_BASE_URL}/agents/${agentId}/avatar`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.detail ?? "Failed to upload picture.");
      }

      const updated = await response.json();
      setAgents((currentAgents) =>
        currentAgents.map((agent) => (agent.id === agentId ? updated : agent))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  function isLocalOllamaSelected() {
    return settings.provider === "ollama" && settings.generation_mode === "local";
  }

  async function generateWithLocalBridge({
    prompt,
    modelName,
    ollamaBaseUrl,
    options,
    background = false,
  }: {
    prompt: string;
    modelName: string;
    ollamaBaseUrl: string;
    options: Record<string, unknown>;
    background?: boolean;
  }) {
    const bridgeBaseUrl =
      settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";

    let response: Response;
    try {
      await requireCompatibleBridge();

      response = await fetch(`${bridgeBaseUrl}/generate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OSM-Bridge-Token": bridgeToken.trim(),
        },
        body: JSON.stringify({
          model: modelName,
          prompt,
          stream: false,
          options,
          ollama_base_url: ollamaBaseUrl || "http://127.0.0.1:11434",
        }),
      });
    } catch (err) {
      // Couldn't even reach the bridge (closed app / network / incompatible).
      reportGenerationFailure("bridge_unreachable", { background });
      throw taggedError(
        err instanceof Error
          ? err.message
          : "Could not reach OSM Bridge. Make sure it's running.",
        "bridge_unreachable"
      );
    }

    let data: { detail?: string; response?: unknown } = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }

    if (!response.ok) {
      const bridgeReason = reasonFromBridgeFailure(false, response.status);
      reportGenerationFailure(bridgeReason, { background });
      throw taggedError(
        data.detail ??
          "Local bridge generation failed. Make sure OSM Bridge and Ollama are running.",
        bridgeReason
      );
    }

    const generatedText =
      typeof data.response === "string" ? data.response.trim() : "";

    if (!generatedText) {
      // Empty output isn't a connection failure — surface it without re-gating.
      throw new Error("The local model returned an empty post. Try again.");
    }

    reportGenerationSuccess();
    return generatedText;
  }


  async function createAgentPost(
    agentId: string,
    documentId: string,
    postLength: PostLength
  ) {
    if (!documentId) {
      setError("Please select a document first.");
      return;
    }

    setError("");

    const postingAgentName =
      agents.find((agent) => agent.id === agentId)?.name ?? "An agent";
    setIsGeneratingPost(true);
    setPostBusyLabel(`${postingAgentName} is writing a post…`);

    try {
      let createdPost: Post;

      if (isLocalOllamaSelected()) {
        if (!bridgeToken.trim()) {
          throw new Error(
            "OSM Bridge token is missing. Open OSM Bridge, copy the token, and paste it in Settings."
          );
        }

        const prepareResponse = await fetch(
          `${API_BASE_URL}/agents/${agentId}/posts/prepare`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              document_id: documentId,
              post_length: postLength,
            }),
          }
        );

        const prepared = await prepareResponse.json();

        if (!prepareResponse.ok) {
          throw new Error(
            prepared.detail ?? "Failed to prepare local agent post."
          );
        }

        const generatedBody = await generateWithLocalBridge({
          prompt: prepared.prompt,
          modelName: prepared.model_name,
          ollamaBaseUrl: prepared.ollama_base_url,
          options: prepared.options ?? {},
        });

        const completeResponse = await fetch(
          `${API_BASE_URL}/agents/${agentId}/posts/complete`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              document_id: documentId,
              post_length: postLength,
              body: generatedBody,
            }),
          }
        );

        if (!completeResponse.ok) {
          const data = await completeResponse.json();
          throw new Error(data.detail ?? "Failed to save local agent post.");
        }

        createdPost = await completeResponse.json();
      } else {
        const response = await fetch(`${API_BASE_URL}/agents/${agentId}/posts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            document_id: documentId,
            post_length: postLength,
          }),
        });

        if (!response.ok) {
          reportGenerationFailure(
            reasonFromCloudResponse(
              response.status,
              response.headers.get("x-osm-error-reason")
            )
          );
          const data = await response.json();
          throw new Error(data.detail ?? "Failed to create agent post.");
        }

        reportGenerationSuccess();
        createdPost = await response.json();
      }

      setPosts((currentPosts) => [createdPost, ...currentPosts]);
      setCommentsByPostId((current) => ({
        ...current,
        [createdPost.id]: [],
      }));

      setActivePage("feed");

      // Post exists now → release the global lock before the comment queue runs.
      setIsGeneratingPost(false);
      setPostBusyLabel("");

      await loadQueueStatus(createdPost.id);
      await processQueueForPost(createdPost.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsGeneratingPost(false);
      setPostBusyLabel("");
    }
  }


  async function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSavingSettings(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/settings`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Failed to save settings.");
      }

      const updatedSettings = await response.json();
      setSettings(updatedSettings);
      triggerSuccessToast("Settings saved");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSavingSettings(false);
    }
  }

  // Write-only: send a single raw API key up (or "" to remove it). The response
  // is the masked settings, so the raw key never round-trips back to the client.
  async function updateApiKey(
    settingName: ApiKeySettingName,
    value: string
  ): Promise<boolean> {
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/settings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [settingName]: value }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail ?? "Failed to save API key.");
        return false;
      }
      const saved = await response.json();
      setSettings(saved);
      triggerSuccessToast(value.trim() ? "API key saved" : "API key removed");
      return true;
    } catch {
      setError("Failed to save API key. Check your connection and try again.");
      return false;
    }
  }

  async function resetOsmData(): Promise<boolean> {
    setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/reset-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirm: "RESET" }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail ?? "Failed to reset OSM data.");
        return false;
      }
      // Fresh DB: reload so onboarding + settings reload from scratch.
      window.location.reload();
      return true;
    } catch {
      setError("Failed to reset OSM data. Check your connection and try again.");
      return false;
    }
  }

  async function completeOnboarding(updated: AppSettings): Promise<boolean> {
    // Do NOT mark onboarding complete locally until the save is confirmed — a
    // silently-dropped save is what made the wizard reappear forever before.
    try {
      const response = await fetch(`${API_BASE_URL}/settings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      if (!response.ok) {
        return false;
      }

      const saved = await response.json();

      // Finishing onboarding changes default-agent enabled states on the backend.
      // Refresh agents before leaving the wizard so the main UI does not briefly
      // show all starter agents as enabled.
      const agentsResponse = await fetch(`${API_BASE_URL}/agents`);

      if (!agentsResponse.ok) {
        return false;
      }

      const agentsData = await agentsResponse.json();

      setAgents(agentsData.agents);
      setSettings(saved);

      // The wizard's step-2 check already proved the connection works, so seed
      // the session as healthy and skip the entry gate.
      consecutiveSoftFailures.current = 0;
      setConnectionReason(null);
      setConnectionMessage("");
      setConnectionHealthy(true);
      setShowConnectionGate(false);

      return true;
    } catch {
      return false;
    }
  }

  useEffect(() => {
    let isCancelled = false;

    async function loadInitialData() {
      try {
        const postsResponse = await fetch(`${API_BASE_URL}/posts`);
        const settingsResponse = await fetch(`${API_BASE_URL}/settings`);
        const documentsResponse = await fetch(`${API_BASE_URL}/documents`);
        const agentsResponse = await fetch(`${API_BASE_URL}/agents`);

        if (!postsResponse.ok) {
          throw new Error("Failed to fetch posts.");
        }

        if (!settingsResponse.ok) {
          throw new Error("Failed to fetch settings.");
        }

        if (!documentsResponse.ok) {
          throw new Error("Failed to fetch documents.");
        }

        if (!agentsResponse.ok) {
          throw new Error("Failed to fetch agents.");
        }

        const postsData = await postsResponse.json();
        const settingsData = await settingsResponse.json();
        const documentsData = await documentsResponse.json();
        const agentsData = await agentsResponse.json();

        if (!isCancelled) {
          setPosts(postsData.posts);
          setSettings(settingsData);
          setDocuments(documentsData.documents);
          setAgents(agentsData.agents);
          setInitialLoadFailed(false);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
          setInitialLoadFailed(true);
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingPosts(false);
          setIsInitialLoading(false);
        }
      }
    }

    void loadInitialData();

    return () => {
      isCancelled = true;
    };
  }, []);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  // The desktop rail expands on hover. After navigating, force it back to the
  // collapsed icon-only state even though the cursor is still over it; normal
  // hover behaviour resumes once the cursor leaves the rail (onMouseLeave).
  const [railCollapsed, setRailCollapsed] = useState(false);
  const railFirstRender = useRef(true);
  useEffect(() => {
    // Skip the initial mount so the rail isn't locked-collapsed before the first
    // hover; only collapse on an actual navigation (activePage change).
    if (railFirstRender.current) {
      railFirstRender.current = false;
      return;
    }
    setRailCollapsed(true);
  }, [activePage]);

  async function handleLogout() {
    // Don't leave the local bridge credential behind on a shared machine.
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(OSM_BRIDGE_TOKEN_STORAGE_KEY);
      window.localStorage.removeItem(OSM_BRIDGE_TOKEN_STORAGE_KEY);
    }
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // ignore network errors; still send the user out
    }
    window.location.href = "/products/osm";
  }

  if (isInitialLoading) {
    return (
      <div className="osm-loading">
        <div className="osm-loading-card">
          <div className="osm-spinner" aria-hidden="true" />
          <div className="osm-loading-brand">OSM</div>
          <p className="osm-loading-text">Loading your feed…</p>
        </div>
      </div>
    );
  }

  // The initial load failed — show a retry screen, NOT the setup wizard. Falling
  // into the wizard here could overwrite real data with a fresh setup.
  if (initialLoadFailed) {
    return (
      <div className="osm-onboard">
        <div className="onboard-card">
          <div className="osm-loading-brand">OSM</div>
          <h2 className="onboard-title">Couldn&rsquo;t load your OSM data</h2>
          <p className="onboard-sub">
            This is usually a temporary connection issue — your posts, agents, and
            settings are safe. Try again in a moment.
          </p>
          {error && (
            <p className="field-help" style={{ color: "#e66a58" }}>
              {error}
            </p>
          )}
          <div className="onboard-nav" style={{ flexWrap: "wrap", gap: "10px" }}>
            <button type="button" onClick={() => window.location.reload()}>
              Retry
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!settings.onboarding_completed) {
    return (
      <OnboardingWizard
        initial={settings}
        onComplete={completeOnboarding}
        bridgeToken={bridgeToken}
        setBridgeToken={setBridgeToken}
      />
    );
  }

  // Per-session connection gate: the front door once setup is done but the
  // connection hasn't been proven yet this load.
  if (showConnectionGate && !connectionHealthy) {
    return (
      <div className="osm-onboard">
        <div className="onboard-card">
          <div className="osm-loading-brand">OSM</div>
          <h2 className="onboard-title">Connecting to your AI</h2>

          {isCheckingConnection ? (
            <>
              <div className="osm-spinner" aria-hidden="true" />
              <p className="onboard-sub">Checking your connection…</p>
            </>
          ) : connectionReason ? (
            <>
              <p className="onboard-sub" style={{ color: "#e66a58" }}>
                {connectionMessage || connectionReasonMessage(connectionReason)}
              </p>
              <div className="onboard-nav" style={{ flexWrap: "wrap", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => void attemptConnection()}
                  disabled={isCheckingConnection}
                >
                  Retry
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => {
                    setShowConnectionGate(false);
                    setActivePage("settings");
                  }}
                >
                  Go to Settings
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </div>
            </>
          ) : (
            <p className="onboard-sub">Preparing…</p>
          )}
        </div>
      </div>
    );
  }

  const navLocked = !connectionHealthy;

  // True while agents are commenting anywhere (the single generation slot is
  // busy). Used to also block agent "Make Post" — like a post in progress does.
  const anyCommentQueueActive =
    Object.values(processingQueuePostIds).some(Boolean) ||
    Object.values(queueStatusByPostId).some((status) =>
      Boolean(status?.is_locked)
    );

  // Post cap reached (saved + unsaved). Blocks new user posts and agent posts.
  const atPostCap = posts.length >= MAX_POSTS;

  return (
    <div className="osm-shell">
      {isGeneratingPost && (
        <div className="floating-indicator" role="status" aria-live="polite">
          <span className="floating-indicator-dot" aria-hidden="true" />
          <span>{postBusyLabel || "Writing a post…"}</span>
        </div>
      )}
      {showSuccessToast && !isGeneratingPost && (
        <div
          className="floating-indicator is-success"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">✓</span>
          <span>{successToastMessage}</span>
        </div>
      )}
      <div className="osm-topbar">
        <button
          type="button"
          className="hamburger"
          aria-label="Toggle menu"
          aria-expanded={sidebarOpen}
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 6h18" />
            <path d="M3 12h18" />
            <path d="M3 18h18" />
          </svg>
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="osm-topbar-logo"
          src="/osm-assets/logo/OSM_logo_gradient_social_fixed.svg"
          alt="OSM"
        />
      </div>

      <div
        className={sidebarOpen ? "sidebar-backdrop open" : "sidebar-backdrop"}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`sidebar${sidebarOpen ? " open" : ""}${
          railCollapsed ? " rail-collapsed" : ""
        }`}
        onMouseLeave={() => setRailCollapsed(false)}
      >
        <div className="sidebar-inner">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="brand-logo"
            src="/osm-assets/logo/OSM_logo_gradient_social_fixed.svg"
            alt="OSM"
          />
        </div>

        <nav className="side-nav">
          <button
            type="button"
            disabled={navLocked}
            title={navLocked ? "Reconnect to use OSM" : undefined}
            className={`${activePage === "feed" ? "side-link active" : "side-link"}${navLocked ? " locked" : ""}`}
            onClick={() => {
              setActivePage("feed");
              setSidebarOpen(false);
            }}
          >
            <svg className="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
            </svg>
            <span>Feed</span>
          </button>

          <button
            type="button"
            disabled={navLocked}
            title={navLocked ? "Reconnect to use OSM" : undefined}
            className={`${activePage === "documents" ? "side-link active" : "side-link"}${navLocked ? " locked" : ""}`}
            onClick={() => {
              setActivePage("documents");
              setSidebarOpen(false);
            }}
          >
            <svg className="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2h7l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" />
              <path d="M13 2v6h6" />
            </svg>
            <span>Documents</span>
          </button>

          <button
            type="button"
            disabled={navLocked}
            title={navLocked ? "Reconnect to use OSM" : undefined}
            className={`${activePage === "agents" ? "side-link active" : "side-link"}${navLocked ? " locked" : ""}`}
            onClick={() => {
              setActivePage("agents");
              setSidebarOpen(false);
            }}
          >
            <svg className="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.2" />
              <path d="M3.5 20c0-3.3 2.5-5.2 5.5-5.2s5.5 1.9 5.5 5.2" />
              <path d="M16.5 7.6a3 3 0 0 1 0 5.8" />
              <path d="M21 20c0-2.5-1.6-4.2-3.8-4.9" />
            </svg>
            <span>Agents</span>
          </button>

          <button
            type="button"
            className={activePage === "settings" ? "side-link active" : "side-link"}
            onClick={() => {
              setActivePage("settings");
              setSidebarOpen(false);
            }}
          >
            <svg className="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3.2" />
              <path d="M12 2.5a1.5 1.5 0 0 1 1.5 1.5v.6a7.5 7.5 0 0 1 1.8.75l.4-.4a1.5 1.5 0 1 1 2.1 2.1l-.4.4q.45.84.75 1.8h.6a1.5 1.5 0 0 1 0 3h-.6a7.5 7.5 0 0 1-.75 1.8l.4.4a1.5 1.5 0 1 1-2.1 2.1l-.4-.4a7.5 7.5 0 0 1-1.8.75v.6a1.5 1.5 0 0 1-3 0v-.6a7.5 7.5 0 0 1-1.8-.75l-.4.4a1.5 1.5 0 1 1-2.1-2.1l.4-.4a7.5 7.5 0 0 1-.75-1.8h-.6a1.5 1.5 0 0 1 0-3h.6q.3-.96.75-1.8l-.4-.4a1.5 1.5 0 1 1 2.1-2.1l.4.4a7.5 7.5 0 0 1 1.8-.75v-.6A1.5 1.5 0 0 1 12 2.5z" />
            </svg>
            <span>Settings</span>
          </button>

          <button
            type="button"
            className="side-link logout"
            onClick={handleLogout}
          >
            <svg className="side-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            <span>Logout</span>
          </button>
        </nav>
        </div>
      </aside>

      <main className="osm-main">
        <div className="container">

        {error && <p className="error">{error}</p>}

        {navLocked && (
          <div className="connection-lost">
            <div className="connection-lost-text">
              <strong>Connection lost.</strong>{" "}
              {connectionMessage ||
                (connectionReason
                  ? connectionReasonMessage(connectionReason)
                  : "Reconnect to your AI to keep using OSM.")}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowConnectionGate(true);
                void attemptConnection();
              }}
              disabled={isCheckingConnection}
            >
              {isCheckingConnection ? "Reconnecting…" : "Reconnect"}
            </button>
          </div>
        )}

        {activePage === "feed" && (
          <>
            <section className="card">

              <form className="form" onSubmit={createPost}>
                
                <div className="composer-row">
                  <div
                    ref={composerAddMenuRef}
                    className="composer-add-wrap"
                  >
                    <button
                      type="button"
                      className={`composer-add-button ${
                        isComposerAddMenuOpen ? "open" : ""
                      }`}
                      disabled={
                        isGeneratingPost || atPostCap
                      }
                      aria-label="Add to post"
                      aria-haspopup="menu"
                      aria-expanded={isComposerAddMenuOpen}
                      onClick={() =>
                        setIsComposerAddMenuOpen(
                          (current) => !current
                        )
                      }
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14" />
                        <path d="M5 12h14" />
                      </svg>
                    </button>

                    {isComposerAddMenuOpen && (
                      <div
                        className="composer-add-menu"
                        role="menu"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          className="composer-add-menu-item"
                          disabled={
                            !settings.enable_document_grounding
                          }
                          onClick={() => {
                            setIsComposerAddMenuOpen(false);
                            setIsGroundingPickerOpen(true);
                          }}
                        >
                          <span className="composer-add-menu-icon">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M6 3h8l4 4v14H6z" />
                              <path d="M14 3v5h5" />
                              <path d="M9 13h6" />
                              <path d="M9 17h6" />
                            </svg>
                          </span>

                          <span className="composer-add-menu-copy">
                            <strong>
                              Ground in document
                            </strong>

                            <small>
                              {settings.enable_document_grounding
                                ? "Let agents use one of your documents as context."
                                : "Enable document grounding in Settings first."}
                            </small>
                          </span>
                        </button>

                        {/*
                          Add image posts here later:

                          <button
                            type="button"
                            role="menuitem"
                            className="composer-add-menu-item"
                          >
                            ...
                          </button>
                        */}
                      </div>
                    )}
                  </div>

                  <textarea
                    id="body"
                    ref={bodyRef}
                    rows={1}
                    value={body}
                    disabled={
                      isGeneratingPost || atPostCap
                    }
                    onChange={(event) =>
                      setBody(event.target.value)
                    }
                    placeholder={
                      atPostCap
                        ? "Post limit reached — delete a post to add a new one."
                        : "What's on your mind?"
                    }
                  />

                  <EmojiButton
                    targetRef={bodyRef}
                    onChange={setBody}
                    disabled={
                      isGeneratingPost || atPostCap
                    }
                  />
                </div>

                {isGroundingPickerOpen && (
                  <div className="composer-grounding-picker">
                    <div className="composer-grounding-header">
                      <div>
                        <strong>
                          Ground in document
                        </strong>

                        <p>
                          Agents will use this document when
                          responding to your post.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="composer-grounding-close"
                        aria-label="Close document picker"
                        onClick={() =>
                          setIsGroundingPickerOpen(false)
                        }
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M6 6l12 12" />
                          <path d="M18 6L6 18" />
                        </svg>
                      </button>
                    </div>

                    {documents.length > 0 ? (
                      <select
                        id="postDocument"
                        value={postDocumentId}
                        autoFocus
                        onChange={(event) => {
                          const nextDocumentId =
                            event.target.value;

                          setPostDocumentId(
                            nextDocumentId
                          );

                          if (nextDocumentId) {
                            setIsGroundingPickerOpen(
                              false
                            );
                          }
                        }}
                      >
                        <option value="">
                          Choose a document
                        </option>

                        {documents.map((document) => (
                          <option
                            key={document.id}
                            value={document.id}
                          >
                            {document.filename} —{" "}
                            {formatDocumentPages(
                              document.context_pages
                            )}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="composer-grounding-empty">
                        <span>
                          You haven&apos;t uploaded a
                          document yet.
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            setIsGroundingPickerOpen(false);
                            setActivePage("documents");
                          }}
                        >
                          Upload a document
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {selectedPostDocument &&
                  !isGroundingPickerOpen && (
                    <div className="composer-grounding-chip">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 3h8l4 4v14H6z" />
                        <path d="M14 3v5h5" />
                      </svg>

                      <button
                        type="button"
                        className="composer-grounding-chip-label"
                        onClick={() =>
                          setIsGroundingPickerOpen(true)
                        }
                        title="Change grounded document"
                      >
                        <span>Grounded in</span>

                        <strong>
                          {selectedPostDocument.filename}
                        </strong>
                      </button>

                      <button
                        type="button"
                        className="composer-grounding-remove"
                        aria-label="Remove document grounding"
                        title="Remove document grounding"
                        onClick={() =>
                          setPostDocumentId("")
                        }
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          aria-hidden="true"
                        >
                          <path d="M6 6l12 12" />
                          <path d="M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                  )}

                {atPostCap && (
                  <p className="field-help" style={{ color: "#e66a58" }}>
                    You&rsquo;ve reached the maximum of {MAX_POSTS} posts. Delete a
                    post to make room for a new one.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isCreatingPost || isGeneratingPost || atPostCap}
                >
                  {isCreatingPost ? "Creating..." : "Create Post"}
                </button>
              </form>
            </section>

            <h2 className="feed-title">
              {isLoadingPosts ? "Feed (loading...)" : ""}
            </h2>

            {posts.length === 0 && !isLoadingPosts ? (
              <p className="empty">No posts yet. Create the first one.</p>
            ) : (
              posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  agents={agents}
                  userUsername={settings.user_username}
                  userAvatarUrl={userAvatarUrl}
                  comments={commentsByPostId[post.id] ?? []}
                  queueStatus={queueStatusByPostId[post.id]}
                  isProcessingQueue={Boolean(processingQueuePostIds[post.id])}
                  postActionsLocked={isGeneratingPost}
                  loadComments={loadComments}
                  loadQueueStatus={loadQueueStatus}
                  createUserComment={createUserComment}
                  deleteComment={deleteComment}
                  deletePost={deletePost}
                />
              ))
            )}
          </>
        )}

        {activePage === "documents" && (
          <DocumentsPage
            documents={documents}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            isUploadingDocument={isUploadingDocument}
            uploadDocument={uploadDocument}
            updateDocumentContextPages={updateDocumentContextPages}
            deleteDocument={deleteDocument}
          />
        )}

        {activePage === "agents" && (
          <AgentsPage
            agents={agents}
            documents={documents}
            agentName={agentName}
            setAgentName={setAgentName}
            agentUsername={agentUsername}
            setAgentUsername={setAgentUsername}
            agentRoleTag={agentRoleTag}
            setAgentRoleTag={setAgentRoleTag}
            agentPersonality={agentPersonality}
            setAgentPersonality={setAgentPersonality}
            agentGender={agentGender}
            setAgentGender={setAgentGender}
            agentDisposition={agentDisposition}
            setAgentDisposition={setAgentDisposition}
            agentAvatarFile={agentAvatarFile}
            setAgentAvatarFile={setAgentAvatarFile}
            isCreatingAgent={isCreatingAgent}
            createAgent={createAgent}
            deleteAgent={deleteAgent}
            toggleAgentEnabled={toggleAgentEnabled}
            createAgentPost={createAgentPost}
            postActionsLocked={
              isGeneratingPost || anyCommentQueueActive || atPostCap
            }
            atPostCap={atPostCap}
          />
        )}

        {activePage === "settings" && (
          <SettingsPage
          settings={settings}
          setSettings={setSettings}
          bridgeToken={bridgeToken}
          setBridgeToken={setBridgeToken}
          isSavingSettings={isSavingSettings}
          saveSettings={saveSettings}
          updateApiKey={updateApiKey}
          resetOsmData={resetOsmData}
        />
        )}
        </div>
      </main>
    </div>
  );
}

function formatAgentThinkingNames(names: string[]) {
  const uniqueNames = names.filter(
    (name, index, list) => name && list.indexOf(name) === index
  );

  if (uniqueNames.length === 0) {
    return "Agents";
  }

  if (uniqueNames.length === 1) {
    return uniqueNames[0];
  }

  if (uniqueNames.length === 2) {
    return `${uniqueNames[0]} and ${uniqueNames[1]}`;
  }

  return `${uniqueNames.slice(0, -1).join(", ")}, and ${
    uniqueNames[uniqueNames.length - 1]
  }`;
}

function PostCard({
  post,
  agents,
  userUsername,
  userAvatarUrl,
  comments,
  queueStatus,
  isProcessingQueue,
  postActionsLocked,
  loadComments,
  loadQueueStatus,
  createUserComment,
  deleteComment,
  deletePost,
}: {
  post: Post;
  agents: Agent[];
  userUsername: string;
  userAvatarUrl: string;
  comments: Comment[];
  queueStatus: CommentQueueStatus | undefined;
  isProcessingQueue: boolean;
  postActionsLocked: boolean;
  loadComments: (postId: string) => Promise<void>;
  loadQueueStatus: (postId: string) => Promise<CommentQueueStatus | null>;
  createUserComment: (
    postId: string,
    body: string,
    replyingTo: string | null,
    replyingToCommentId: string | null
  ) => Promise<void>;
  deleteComment: (postId: string, commentId: string) => Promise<void>;
  deletePost: (postId: string) => Promise<void>;
}) {
  const [commentBody, setCommentBody] = useState("");
  const commentTextareaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = commentTextareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 150)}px`;
  }, [commentBody]);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyingToCommentId, setReplyingToCommentId] = useState<string | null>(
    null
  );
  const [showMentionSuggestions, setShowMentionSuggestions] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [mentionStartIndex, setMentionStartIndex] = useState<number | null>(null);
  const [mentionEndIndex, setMentionEndIndex] = useState<number | null>(null);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    void loadComments(post.id);
    void loadQueueStatus(post.id);
  }, [post.id, loadComments, loadQueueStatus]);

  // Disabled agents can't post or comment, so they shouldn't be mentionable
  // either — exclude them whether they appear via the agent list or as the
  // author of an older comment/post made before they were disabled.
  const disabledAgentUsernames = new Set(
    agents.filter((agent) => !agent.enabled).map((agent) => agent.username)
  );

  // The mention list should offer every enabled agent — not just the ones who
  // already happen to have posted or commented in this thread — plus any past
  // thread participants (in case an author isn't in the current agent list).
  // The current user is excluded so you can't mention yourself.
  const enabledAgentUsernames = agents
    .filter((agent) => agent.enabled)
    .map((agent) => agent.username);

  const availableReplyTargets = [
    ...enabledAgentUsernames,
    post.author_username,
    ...comments
      .map((comment) => comment.author_username)
      .filter((username): username is string => Boolean(username)),
  ].filter((username, index, list): username is string => {
    if (!username) {
      return false;
    }

    return (
      list.indexOf(username) === index &&
      username !== userUsername &&
      !disabledAgentUsernames.has(username)
    );
  });

  function startReply(username: string | null, commentId: string | null) {
    if (!username || !commentId) {
      return;
    }

    setReplyingTo(username);
    setReplyingToCommentId(commentId);
  }

  const filteredMentionSuggestions = availableReplyTargets.filter((username) =>
    username.toLowerCase().includes(mentionQuery.toLowerCase())
  );

  // Map each agent's username to its resolved picture so posts and comments can
  // show avatars. Includes disabled agents (they still authored older content);
  // deleted custom agents simply won't be found and fall back to an initial.
  const agentAvatarByUsername = new Map<string, string>();
  for (const agent of agents) {
    const url = resolveAgentAvatarUrl(agent);
    if (url) {
      agentAvatarByUsername.set(agent.username, url);
    }
  }

  const postAuthorAvatarUrl =
    post.author_username === userUsername
      ? userAvatarUrl
      : agentAvatarByUsername.get(post.author_username ?? "") ?? "";

  function handleCommentBodyChange(value: string, cursorPosition: number) {
    setCommentBody(value);

    const textBeforeCursor = value.slice(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex === -1) {
      setShowMentionSuggestions(false);
      setMentionQuery("");
      setMentionStartIndex(null);
      setMentionEndIndex(null);
      return;
    }

    const characterBeforeAt =
      lastAtIndex > 0 ? textBeforeCursor[lastAtIndex - 1] : "";

    const atIsAtStartOrAfterSpace =
      lastAtIndex === 0 || /\s/.test(characterBeforeAt);

    if (!atIsAtStartOrAfterSpace) {
      setShowMentionSuggestions(false);
      setMentionQuery("");
      setMentionStartIndex(null);
      setMentionEndIndex(null);
      return;
    }

    const query = textBeforeCursor.slice(lastAtIndex + 1);

    if (/\s/.test(query)) {
      setShowMentionSuggestions(false);
      setMentionQuery("");
      setMentionStartIndex(null);
      setMentionEndIndex(null);
      return;
    }

    setMentionQuery(query);
    setMentionStartIndex(lastAtIndex);
    setMentionEndIndex(cursorPosition);
    setShowMentionSuggestions(true);
  }

  function selectMention(username: string) {
    if (mentionStartIndex === null || mentionEndIndex === null) {
      setCommentBody((currentBody) => `${currentBody}@${username} `);
    } else {
      const beforeMention = commentBody.slice(0, mentionStartIndex);
      const afterMention = commentBody.slice(mentionEndIndex);

      setCommentBody(`${beforeMention}@${username} ${afterMention}`);
    }

    setShowMentionSuggestions(false);
    setMentionQuery("");
    setMentionStartIndex(null);
    setMentionEndIndex(null);
  }

  function clearReplyingTo() {
    setReplyingTo(null);
    setReplyingToCommentId(null);
  }

  async function submitComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSubmittingComment(true);

    try {
      await createUserComment(
        post.id,
        commentBody,
        replyingTo,
        replyingToCommentId
      );
      setCommentBody("");
      setReplyingTo(null);
      setReplyingToCommentId(null);
      setShowMentionSuggestions(false);
      setMentionQuery("");
    } finally {
      setIsSubmittingComment(false);
    }
  }

  const isCommentLocked =
    Boolean(queueStatus?.is_locked) || isProcessingQueue;
  // Comment cap: block new comments on this thread once it hits the limit.
  const atCommentCap = comments.length >= MAX_COMMENTS_PER_POST;
  // Also block the comment box while a post is being generated anywhere (global
  // mutual-exclusion lock). Kept separate from isCommentLocked so it doesn't
  // trigger the "agents are commenting" note for unrelated posts.
  const isCommentInputDisabled =
    isCommentLocked || postActionsLocked || atCommentCap;

  return (
    <article className="card">
      <div className="post-header">
        <div className="post-author">
          {postAuthorAvatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="avatar avatar-img"
              src={postAuthorAvatarUrl}
              alt=""
              aria-hidden="true"
            />
          ) : (
            <span className="avatar" aria-hidden="true">
              {(post.author_name || "?").trim().charAt(0).toUpperCase()}
            </span>
          )}
          <div className="meta">
            <span className="author-name">{post.author_name}</span>
            {post.author_username && (
              <span className="username">@{post.author_username}</span>
            )}
            <span> · </span>
            <span>{new Date(post.created_at).toLocaleString()}</span>
          </div>
        </div>

        <div className="post-actions">
          <button
            type="button"
            className="delete-post-button"
            onClick={() => deletePost(post.id)}
            title="Delete this post"
          >
            Delete
          </button>
        </div>
      </div>

      <p className="post-body">{post.body}</p>

      <div className="comments-content">
          {comments.length === 0 ? (
            <p className="empty">No comments yet.</p>
          ) : (
            comments.map((comment) => (
              <CommentCard
                key={comment.id}
                comment={comment}
                avatarUrl={
                  comment.author_username === userUsername
                    ? userAvatarUrl
                    : agentAvatarByUsername.get(
                        comment.author_username ?? ""
                      ) ?? ""
                }
                startReply={startReply}
                deleteComment={(commentId) => deleteComment(post.id, commentId)}
              />
            ))
          )}
      </div>

      <div className="comments-panel">
        <form className="comment-form" onSubmit={submitComment}>
          {isCommentLocked && (
            <div className="agent-thinking-note">
              {(queueStatus?.waiting_count ?? 0) > 0 ? (
                <p className="agent-thinking-title">
                  Waiting to reconnect . . .
                </p>
              ) : queueStatus?.active_jobs?.length ? (
                <p className="agent-thinking-title">
                  {formatAgentThinkingNames(
                    queueStatus.active_jobs.map((job) => job.agent_name)
                  )}{" "}
                  {queueStatus.active_jobs.length === 1
                    ? "is commenting..."
                    : "are commenting..."}
                </p>
              ) : (
                <p className="agent-thinking-title">...</p>
              )}
            </div>
          )}
          <div className="comment-input-wrap">
            <div className="composer-row">
              <textarea
                ref={commentTextareaRef}
                rows={1}
                value={commentBody}
                disabled={isCommentInputDisabled}
                onChange={(event) =>
                  handleCommentBodyChange(
                    event.target.value,
                    event.target.selectionStart
                  )
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder={
                  atCommentCap
                    ? `Comment limit reached (${MAX_COMMENTS_PER_POST}). Delete a comment to add a new one.`
                    : postActionsLocked && !isCommentLocked
                    ? "A post is being written. Please wait..."
                    : isCommentLocked
                    ? "Agents are replying. Please wait..."
                    : "Write a comment... Type @ to mention someone."
                }
              />
              <EmojiButton
                targetRef={commentTextareaRef}
                onChange={setCommentBody}
                disabled={isCommentInputDisabled}
              />
            </div>

            {showMentionSuggestions && filteredMentionSuggestions.length > 0 && (
              <div className="mention-suggestions">
                {filteredMentionSuggestions.map((username) => (
                  <button
                    key={username}
                    type="button"
                    className="mention-suggestion"
                    onClick={() => selectMention(username)}
                  >
                    @{username}
                  </button>
                ))}
              </div>
            )}
          </div>

          {replyingTo && (
            <p className="replying-status">
              Replying to <strong>@{replyingTo}</strong>{" "}
              <button type="button" onClick={clearReplyingTo}>
                ×
              </button>
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmittingComment || isCommentInputDisabled}
          >
            {isSubmittingComment ? "Commenting..." : "Comment"}
          </button>
        </form>

      </div>
    </article>
  );
}

function CommentCard({
  comment,
  avatarUrl,
  startReply,
  deleteComment,
}: {
  comment: Comment;
  avatarUrl: string;
  startReply: (username: string | null, commentId: string | null) => void;
  deleteComment: (commentId: string) => Promise<void>;
}) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDeleteComment() {
    setIsDeleting(true);

    try {
      await deleteComment(comment.id);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <article className="comment-card">
      <div className="comment-row">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="avatar avatar-sm avatar-img"
            src={avatarUrl}
            alt=""
            aria-hidden="true"
          />
        ) : (
          <span className="avatar avatar-sm" aria-hidden="true">
            {(comment.author_name || "?").trim().charAt(0).toUpperCase()}
          </span>
        )}

        <div className="comment-main">
          <div className="comment-bubble">
            <span className="comment-author-name">
              {comment.author_name}
              {comment.author_username && (
                <span className="username">@{comment.author_username}</span>
              )}
            </span>
            <span className="comment-text">
              {comment.replying_to && (
                <span className="reply-mention">@{comment.replying_to} </span>
              )}
              {comment.body}
            </span>
          </div>

          <div className="comment-actions">
            <span className="comment-time">
              {new Date(comment.created_at).toLocaleString()}
            </span>
            {comment.author_username && (
              <button
                type="button"
                className="comment-action-link"
                onClick={() => startReply(comment.author_username, comment.id)}
              >
                Reply
              </button>
            )}
            <button
              type="button"
              className="comment-action-link comment-action-delete"
              onClick={handleDeleteComment}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function DocumentsPage({
  documents,
  selectedFile,
  setSelectedFile,
  isUploadingDocument,
  uploadDocument,
  updateDocumentContextPages,
  deleteDocument,
}: {
  documents: UploadedDocument[];
  selectedFile: File | null;
  setSelectedFile: React.Dispatch<React.SetStateAction<File | null>>;
  isUploadingDocument: boolean;
  uploadDocument: (event: React.FormEvent<HTMLFormElement>) => void;
  updateDocumentContextPages: (
    documentId: string,
    contextPages: string
  ) => Promise<void>;
  deleteDocument: (documentId: string) => Promise<void>;
}) {
  const atDocumentCap = documents.length >= MAX_DOCUMENTS;
  return (
    <>
      <section className="card">
        <form className="form" onSubmit={uploadDocument}>
          <div>
            <input
              id="documentFile"
              type="file"
              accept=".pdf"
              disabled={atDocumentCap}
              onChange={(event) =>
                setSelectedFile(event.target.files?.[0] ?? null)
              }
            />
          </div>

          {selectedFile && !atDocumentCap && (
            <p className="mode-help">
              Selected: <strong>{selectedFile.name}</strong>
            </p>
          )}

          {atDocumentCap && (
            <p className="field-help" style={{ color: "#e66a58" }}>
              You&rsquo;ve reached the maximum of {MAX_DOCUMENTS} documents.
              Delete a document to make room for a new one.
            </p>
          )}

          <button
            type="submit"
            disabled={isUploadingDocument || atDocumentCap}
          >
            {isUploadingDocument ? "Uploading..." : "Upload Document"}
          </button>
        </form>
      </section>

      <h2 className="feed-title">Uploaded Documents ({documents.length}/
          {MAX_DOCUMENTS})</h2>

      {documents.length === 0 ? (
        <p className="empty">No documents uploaded yet.</p>
      ) : (
        documents.map((document) => (
          <DocumentCard
            key={document.id}
            document={document}
            updateDocumentContextPages={updateDocumentContextPages}
            deleteDocument={deleteDocument}
          />
        ))
      )}
    </>
  );
}

function DocumentCard({
  document,
  updateDocumentContextPages,
  deleteDocument,
}: {
  document: UploadedDocument;
  updateDocumentContextPages: (
    documentId: string,
    contextPages: string
  ) => Promise<void>;
  deleteDocument: (documentId: string) => Promise<void>;
}) {
  const initialMode =
    document.context_pages.trim().toLowerCase() === "all" ? "all" : "custom";

  const [contextMode, setContextMode] = useState<"all" | "custom">(
    initialMode
  );

  const [ranges, setRanges] = useState<PageRange[]>(
    parseContextPagesToRanges(document.context_pages)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${document.filename}"? Any posts that use this document must ` +
        `be deleted first, or this will be blocked.`
    );

    if (!confirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteDocument(document.id);
    } finally {
      setIsDeleting(false);
    }
  }

  function updateRange(
    rangeId: string,
    field: "start" | "end",
    value: string
  ) {
    const numbersOnly = value.replace(/[^\d]/g, "");

    setRanges((currentRanges) =>
      currentRanges.map((range) =>
        range.id === rangeId ? { ...range, [field]: numbersOnly } : range
      )
    );
  }

  function addRange() {
    setRanges((currentRanges) => [
      ...currentRanges,
      {
        id: createRangeId(),
        start: "",
        end: "",
      },
    ]);

    setContextMode("custom");
  }

  function removeRange(rangeId: string) {
    setRanges((currentRanges) => {
      const updatedRanges = currentRanges.filter(
        (range) => range.id !== rangeId
      );

      if (updatedRanges.length === 0) {
        return [{ id: createRangeId(), start: "1", end: "1" }];
      }

      return updatedRanges;
    });
  }

  async function saveContextPages() {
    setIsSaving(true);

    const contextPages =
      contextMode === "all" ? "all" : rangesToContextPages(ranges);

    try {
      await updateDocumentContextPages(document.id, contextPages);
    } finally {
      setIsSaving(false);
    }
  }

  const preview =
    contextMode === "all" ? "all" : rangesToContextPages(ranges);

  return (
    <article className="card">
      <div className="meta">
        <span className="badge">{document.file_type}</span>
        <span>{new Date(document.created_at).toLocaleString()}</span>
      </div>

      <p className="post-body">
        <strong>{document.filename}</strong>
      </p>

      <div className="context-panel">
        <h3 className="context-title">Context Selection</h3>

        <label className="radio-row">
          <input
            type="radio"
            name={`context-mode-${document.id}`}
            checked={contextMode === "all"}
            onChange={() => setContextMode("all")}
          />
          <span>Use all pages</span>
        </label>

        <label className="radio-row">
          <input
            type="radio"
            name={`context-mode-${document.id}`}
            checked={contextMode === "custom"}
            onChange={() => setContextMode("custom")}
          />
          <span>Use selected page ranges</span>
        </label>

        {contextMode === "custom" && (
          <div className="range-list">
            {ranges.map((range, index) => {
              const warning = getRangeWarning(range);

              return (
                <div key={range.id} className="range-block">
                  <div className="range-row">
                    <span className="range-label">Range {index + 1}</span>

                    <input
                      className="range-input"
                      value={range.start}
                      onChange={(event) =>
                        updateRange(range.id, "start", event.target.value)
                      }
                      placeholder="1"
                      inputMode="numeric"
                    />

                    <span className="range-to">to</span>

                    <input
                      className="range-input"
                      value={range.end}
                      onChange={(event) =>
                        updateRange(range.id, "end", event.target.value)
                      }
                      placeholder="5"
                      inputMode="numeric"
                    />

                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => removeRange(range.id)}
                    >
                      Remove
                    </button>
                  </div>

                  {warning && <p className="range-warning">{warning}</p>}
                </div>
              );
            })}

            <button type="button" className="secondary-button" onClick={addRange}>
              + Add Range
            </button>
          </div>
        )}

        <p className="context-preview">
          Will save as: <strong>{preview}</strong>
        </p>

        <button type="button" onClick={saveContextPages} disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Context Selection"}
        </button>
      </div>

      <p className="document-path">{document.saved_path}</p>

      <div className="document-actions">
        <button
          type="button"
          className="secondary-button danger-button"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete document"}
        </button>
        <p className="document-delete-note">
          Posts generated from this document must be deleted first.
        </p>
      </div>
    </article>
  );
}

const AGENT_CATEGORY_OPTIONS: { value: AgentCategory; label: string }[] = [
  {
    value: "companionship_reflection",
    label: "Companionship & Reflection",
  },
  {
    value: "fun_imagination",
    label: "Fun & Imagination",
  },
  {
    value: "life_interests",
    label: "Life & Interests",
  },
  {
    value: "study_research",
    label: "Study & Research",
  },
  {
    value: "work_productivity",
    label: "Work & Productivity",
  },
];

function formatAgentCategoryLabel(
  category: AgentStorageCategory | string | undefined
): string {
  switch (category) {
    case "companionship_reflection":
      return "Companionship & Reflection";
    case "fun_imagination":
      return "Fun & Imagination";
    case "life_interests":
      return "Life & Interests";
    case "study_research":
      return "Study & Research";
    case "work_productivity":
      return "Work & Productivity";
    case "custom":
      return "Custom";
    default:
      return "Default";
  }
}

function isAgentCategory(value: AgentStorageCategory): value is AgentCategory {
  return value !== "custom";
}

function AgentsPage({
  agents,
  documents,
  agentName,
  setAgentName,
  agentUsername,
  setAgentUsername,
  agentRoleTag,
  setAgentRoleTag,
  agentPersonality,
  setAgentPersonality,
  agentGender,
  setAgentGender,
  agentDisposition,
  setAgentDisposition,
  agentAvatarFile,
  setAgentAvatarFile,
  isCreatingAgent,
  createAgent,
  deleteAgent,
  toggleAgentEnabled,
  createAgentPost,
  postActionsLocked,
  atPostCap,
}: {
  agents: Agent[];
  documents: UploadedDocument[];
  agentName: string;
  setAgentName: React.Dispatch<React.SetStateAction<string>>;
  agentUsername: string;
  setAgentUsername: React.Dispatch<React.SetStateAction<string>>;
  agentRoleTag: string;
  setAgentRoleTag: React.Dispatch<React.SetStateAction<string>>;
  agentPersonality: string;
  setAgentPersonality: React.Dispatch<React.SetStateAction<string>>;
  agentGender: AgentGender;
  setAgentGender: React.Dispatch<React.SetStateAction<AgentGender>>;
  agentDisposition: AgentDisposition;
  setAgentDisposition: React.Dispatch<React.SetStateAction<AgentDisposition>>;
  agentAvatarFile: File | null;
  setAgentAvatarFile: React.Dispatch<React.SetStateAction<File | null>>;
  isCreatingAgent: boolean;
  createAgent: (event: React.FormEvent<HTMLFormElement>) => void;
  deleteAgent: (agentId: string) => Promise<void>;
  toggleAgentEnabled: (agentId: string, enabled: boolean) => Promise<void>;
  createAgentPost: (
    agentId: string,
    documentId: string,
    postLength: PostLength
  ) => Promise<void>;
  postActionsLocked: boolean;
  atPostCap: boolean;
}) {
  const userCreatedCount = agents.filter((agent) => !agent.is_default).length;
  const atAgentCap = userCreatedCount >= MAX_USER_CREATED_AGENTS;

  const [selectedDefaultCategories, setSelectedDefaultCategories] = useState<
    AgentCategory[]
  >([]);

  function toggleDefaultCategoryFilter(category: AgentCategoryFilter) {
    if (category === "all") {
      setSelectedDefaultCategories([]);
      return;
    }

    setSelectedDefaultCategories((current) => {
      if (current.includes(category)) {
        return current.filter((item) => item !== category);
      }

      return [...current, category];
    });
  }

  return (
    <>
      <section className="card">
        <form className="form agent-create-form" onSubmit={createAgent}>
          <div className="acf-head">
            <AgentAvatarPicker
              presets={DEFAULT_AVATAR_PRESETS}
              value={agentAvatarFile}
              removable={Boolean(agentAvatarFile)}
              onSelect={(file) => setAgentAvatarFile(file)}
              onRemove={() => setAgentAvatarFile(null)}
            />
            <div className="acf-pair">
              <div className="acf-field">
                <label htmlFor="agentName">Name</label>
                <input
                  id="agentName"
                  value={agentName}
                  onChange={(event) => setAgentName(event.target.value)}
                  placeholder="Maya Hart"
                  maxLength={MAX_AGENT_NAME_CHARS}
                />
              </div>
              <div className="acf-field">
                <label htmlFor="agentUsername">Username</label>
                <input
                  id="agentUsername"
                  value={agentUsername}
                  onChange={(event) => {
                    const value = event.target.value;
                    const blockedCharactersRemoved = value.replace(
                      /[^a-z0-9_]/g,
                      ""
                    );
                    setAgentUsername(blockedCharactersRemoved);
                  }}
                  placeholder="maya_hart"
                  maxLength={MAX_AGENT_USERNAME_CHARS}
                />
                {agentUsername && getUsernameError(agentUsername) && (
                  <p className="field-warning">
                    {getUsernameError(agentUsername)}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="acf-field">
            <label htmlFor="agentRoleTag">Role/Tags</label>
            <RoleTagInput value={agentRoleTag} onChange={setAgentRoleTag} />
          </div>

          <div className="acf-field">
            <label htmlFor="agentPersonality">Personality</label>
            <textarea
              id="agentPersonality"
              value={agentPersonality}
              onChange={(event) => setAgentPersonality(event.target.value)}
              placeholder="Sharp, honest, skeptical, and focused on finding weak points."
              maxLength={MAX_AGENT_PERSONALITY_CHARS}
            />
            <p className="field-help">
              {agentPersonality.length}/{MAX_AGENT_PERSONALITY_CHARS} characters
            </p>
          </div>

          <div className="acf-pair">
            <div className="acf-field">
              <label htmlFor="agentGender">Gender</label>
              <select
                id="agentGender"
                value={agentGender}
                onChange={(event) =>
                  setAgentGender(event.target.value as AgentGender)
                }
              >
                <option value="neutral">Neutral</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="acf-field">
              <label htmlFor="agentDisposition">Disposition</label>
              <select
                id="agentDisposition"
                value={agentDisposition}
                onChange={(event) =>
                  setAgentDisposition(event.target.value as AgentDisposition)
                }
              >
                <option value="neutral">Neutral — balanced</option>
                <option value="skeptical">
                  Skeptical — challenges and corrects weak claims
                </option>
                <option value="agreeable">Agreeable — warm and supportive</option>
              </select>
            </div>
          </div>

          {atAgentCap && (
            <p className="field-help" style={{ color: "#e66a58" }}>
              You&rsquo;ve reached the maximum of {MAX_USER_CREATED_AGENTS} agents
              you can create ({userCreatedCount}/{MAX_USER_CREATED_AGENTS}). Delete
              one to add another.
            </p>
          )}

          <button type="submit" disabled={isCreatingAgent || atAgentCap}>
            {isCreatingAgent ? "Creating..." : "Create Agent"}
          </button>
        </form>
      </section>

      {atPostCap && (
        <p className="empty" style={{ color: "#e66a58" }}>
          Post limit reached ({MAX_POSTS}/{MAX_POSTS}). Delete a post before an
          agent can make a new one.
        </p>
      )}

      {(() => {
        const starterAgents = agents.filter((agent) => agent.is_default);
        const visibleStarterAgents =
          selectedDefaultCategories.length === 0
            ? starterAgents
            : starterAgents.filter(
                (agent) =>
                  isAgentCategory(agent.category) &&
                  selectedDefaultCategories.includes(agent.category)
              );
        const yourAgents = agents.filter((agent) => !agent.is_default);
        // At the floor, an enabled agent can't be disabled or deleted (doing so
        // would drop the feed below MIN_ENABLED_AGENTS). Mirrors the backend.
        const enabledCount = agents.filter((agent) => agent.enabled).length;
        const atEnabledFloor = enabledCount <= MIN_ENABLED_AGENTS;

        return (
          <>

            <section className="agents-section">
              <div className="agents-section-head">
                <h2 className="feed-title">Your agents</h2>
              </div>
              {yourAgents.length === 0 ? (
                <p className="empty">
                  You haven&rsquo;t created any agents yet. Use the form above to
                  add one.
                </p>
              ) : (
                yourAgents.map((agent, index) => (
                  <AgentCard
                    key={agent.id}
                    agent={agent}
                    documents={documents}
                    deleteAgent={deleteAgent}
                    toggleAgentEnabled={toggleAgentEnabled}
                    createAgentPost={createAgentPost}
                    postActionsLocked={postActionsLocked}
                    atEnabledFloor={atEnabledFloor}
                    defaultExpanded={index === 0}
                  />
                ))
              )}
            </section>

            {starterAgents.length > 0 && (
              <section className="agents-section">
                <div className="agents-section-head">
                  <div>
                    <h2 className="feed-title">Default agents</h2>
                  </div>
                </div>

                <div className="category-chip-row" aria-label="Filter default agents by category">
                  <button
                    type="button"
                    className={
                      selectedDefaultCategories.length === 0
                        ? "category-chip active"
                        : "category-chip"
                    }
                    onClick={() => toggleDefaultCategoryFilter("all")}
                  >
                    All categories
                  </button>

                  {AGENT_CATEGORY_OPTIONS.map((category) => (
                    <button
                      key={category.value}
                      type="button"
                      data-category={category.value}
                      className={
                        selectedDefaultCategories.includes(category.value)
                          ? "category-chip active"
                          : "category-chip"
                      }
                      onClick={() => toggleDefaultCategoryFilter(category.value)}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                {visibleStarterAgents.length === 0 ? (
                  <p className="empty">
                    No default agents match the selected category filters.
                  </p>
                ) : (
                  visibleStarterAgents.map((agent, index) => (
                    <AgentCard
                      key={agent.id}
                      agent={agent}
                      documents={documents}
                      deleteAgent={deleteAgent}
                      toggleAgentEnabled={toggleAgentEnabled}
                      createAgentPost={createAgentPost}
                      postActionsLocked={postActionsLocked}
                      atEnabledFloor={atEnabledFloor}
                      defaultExpanded={index === 0}
                    />
                  ))
                )}
              </section>
            )}
          </>
        );
      })()}
    </>
  );
}

function AgentCard({
  agent,
  documents,
  deleteAgent,
  toggleAgentEnabled,
  createAgentPost,
  postActionsLocked,
  atEnabledFloor,
  defaultExpanded,
}: {
  agent: Agent;
  documents: UploadedDocument[];
  deleteAgent: (agentId: string) => Promise<void>;
  toggleAgentEnabled: (agentId: string, enabled: boolean) => Promise<void>;
  createAgentPost: (
    agentId: string,
    documentId: string,
    postLength: PostLength
  ) => Promise<void>;
  postActionsLocked: boolean;
  atEnabledFloor: boolean;
  defaultExpanded?: boolean;
}) {
  // An enabled agent can't be turned off or deleted while we're at the floor of
  // enabled agents — that's the last few voices keeping the feed alive.
  const lockedByFloor = agent.enabled && atEnabledFloor;
  // Starter agents can't be deleted at all, so their hint only mentions disabling.
  const floorHint = agent.is_default
    ? `At least ${MIN_ENABLED_AGENTS} agents must stay enabled. Enable another agent before disabling this one.`
    : `At least ${MIN_ENABLED_AGENTS} agents must stay enabled. Enable another agent before disabling or deleting this one.`;
  const [selectedDocumentId, setSelectedDocumentId] = useState(
    documents[0]?.id ?? ""
  );
  const [isMakingPost, setIsMakingPost] = useState(false);
  const [postLength, setPostLength] = useState<PostLength>("short");
  const [expanded, setExpanded] = useState(Boolean(defaultExpanded));
  const resolvedAvatarUrl = resolveAgentAvatarUrl(agent);

  async function handleMakePost() {
    setIsMakingPost(true);

    try {
      await createAgentPost(agent.id, selectedDocumentId, postLength);
    } finally {
      setIsMakingPost(false);
    }
  }

  return (
    <article
      className={`card agent-card${agent.is_default ? " is-starter" : ""}${
        agent.enabled ? "" : " is-disabled"
      }`}
      data-category={agent.category}
    >
      <div className="agent-card-head">
        {resolvedAvatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="avatar avatar-lg avatar-img"
            src={resolvedAvatarUrl}
            alt={`${agent.name} profile picture`}
          />
        ) : (
          <span className="avatar avatar-lg" aria-hidden="true">
            {(agent.name || "?").trim().charAt(0).toUpperCase()}
          </span>
        )}
        <div className="agent-card-identity">
          <p className="agent-card-name">
            <strong>{agent.name}</strong>{" "}
            <span className="username">@{agent.username}</span>
            {lockedByFloor && (
              <span
                className="floor-hint"
                role="img"
                tabIndex={0}
                aria-label={floorHint}
                title={floorHint}
              >
                i
              </span>
            )}
          </p>
          <span className="agent-card-date">
            {new Date(agent.created_at).toLocaleString()}
          </span>
        </div>
        <div className="agent-card-topright">
          <label className="agent-toggle">
            <input
              type="checkbox"
              checked={agent.enabled}
              disabled={lockedByFloor}
              onChange={(event) =>
                toggleAgentEnabled(agent.id, event.target.checked)
              }
            />
            <span>{agent.enabled ? "Enabled" : "Disabled"}</span>
          </label>
          <button
            type="button"
            className={`agent-card-toggle${expanded ? " open" : ""}`}
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-label={expanded ? "Hide agent details" : "Show agent details"}
            title={expanded ? "Hide details" : "Show details"}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="agent-badges">
        {agent.is_default && (
          <span className="badge starter-badge">
            {formatAgentCategoryLabel(agent.category)}
          </span>
        )}
        {parseRoleTags(agent.role_tag).map((tag, index) => (
          <span key={`${tag}-${index}`} className="badge">
            {tag}
          </span>
        ))}
        <span className="badge">{agent.gender}</span>
        {agent.disposition !== "neutral" && (
          <span className="badge">{agent.disposition}</span>
        )}
        {!agent.enabled && <span className="badge off-badge">Off</span>}
      </div>

      {expanded && (
        <>
      <p className="agent-personality">{agent.personality}</p>

      {!agent.is_default && (
        <div className="agent-controls">
          <button
            type="button"
            className="danger-button"
            onClick={() => deleteAgent(agent.id)}
            disabled={lockedByFloor}
          >
            Delete Agent
          </button>
        </div>
      )}

      {agent.enabled ? (
        <div className="agent-action-panel">
          <h3 className="context-title">Make Agent Post</h3>

          {documents.length === 0 ? (
            <p className="mode-help">
              Upload a PDF document first before asking this agent to make a post.
            </p>
          ) : (
            <>
              <div className="row">
                <label htmlFor={`agent-doc-${agent.id}`}>Document</label>
                <select
                  id={`agent-doc-${agent.id}`}
                  value={selectedDocumentId}
                  onChange={(event) => setSelectedDocumentId(event.target.value)}
                >
                  {documents.map((document) => (
                    <option key={document.id} value={document.id}>
                      {document.filename} — pages {document.context_pages}
                    </option>
                  ))}
                </select>
              </div>

              <div className="row">
                <label htmlFor={`agent-post-length-${agent.id}`}>Post Type</label>
                <select
                  id={`agent-post-length-${agent.id}`}
                  value={postLength}
                  onChange={(event) =>
                    setPostLength(event.target.value as PostLength)
                  }
                >
                  <option value="short">Short post — 60–100 words</option>
                  <option value="long">Long post — 120–200 words</option>
                  <option value="detailed">Detailed post — 220–350 words</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleMakePost}
                disabled={
                  isMakingPost || !selectedDocumentId || postActionsLocked
                }
                title={
                  postActionsLocked && !isMakingPost
                    ? "Please wait — a post or comments are being generated."
                    : undefined
                }
              >
                {isMakingPost ? "Making Post..." : "Make Post"}
              </button>
            </>
          )}
        </div>
      ) : (
        <p className="mode-help">
          This agent is off. It won&rsquo;t post or comment until you enable it.
        </p>
      )}
        </>
      )}
    </article>
  );
}

function getModelOptionKey(model: ModelOption): string {
  return `${model.mode}:${model.provider}:${model.value}`;
}

function localTier(value: string): { label: string; ctx: number } {
  const m = value.match(/(\d+)x(\d+)b/i) || value.match(/(\d+)b/i);
  let billions = 0;
  if (m) {
    billions = m[2] ? Number(m[1]) * Number(m[2]) : Number(m[1]);
  }
  if (billions <= 4) return { label: "Light", ctx: 4096 };
  if (billions <= 14) return { label: "Medium", ctx: 8192 };
  if (billions <= 34) return { label: "Heavy", ctx: 8192 };
  return { label: "Very heavy", ctx: 8192 };
}

function providerKeyName(provider: Provider): string {
  switch (provider) {
    case "openai":
      return "OpenAI";
    case "anthropic":
      return "Anthropic (Claude)";
    case "google":
      return "Google (Gemini)";
    case "deepseek":
      return "DeepSeek";
    case "ollama":
      return "Ollama";
    case "ollama_cloud":
      return "Ollama API";
    default:
      return "your AI provider";
  }
}

function getApiKeyFieldConfig(provider: Provider): {
  id: string;
  label: string;
  settingName: ApiKeySettingName;
  placeholder: string;
  help: string;
} | null {
  switch (provider) {
    case "ollama_cloud":
      return {
        id: "ollamaApiKey",
        label: "Ollama API key",
        settingName: "ollama_api_key",
        placeholder: "Paste your Ollama API key",
        help: "Required for Ollama API models. Local Ollama models do not use this key.",
      };

    case "openai":
      return {
        id: "openaiApiKey",
        label: "OpenAI key",
        settingName: "openai_api_key",
        placeholder: "Paste your OpenAI key",
        help: "Required for OpenAI models.",
      };

    case "anthropic":
      return {
        id: "anthropicApiKey",
        label: "Anthropic (Claude) key",
        settingName: "anthropic_api_key",
        placeholder: "Paste your Anthropic key",
        help: "Required for Claude models.",
      };

    case "google":
      return {
        id: "googleApiKey",
        label: "Google (Gemini) key",
        settingName: "google_api_key",
        placeholder: "Paste your Google AI Studio key",
        help: "Required for Gemini models.",
      };

    case "deepseek":
      return {
        id: "deepseekApiKey",
        label: "DeepSeek key",
        settingName: "deepseek_api_key",
        placeholder: "Paste your DeepSeek key",
        help: "Required for DeepSeek models.",
      };

    case "ollama":
    default:
      return null;
  }
}

const AGENT_CATEGORIES: {
  value: AgentCategory;
  title: string;
  description: string;
}[] = [
  {
    value: "companionship_reflection",
    title: "Companionship & Reflection",
    description: "For thoughtful conversations, emotional support, journaling, and feeling less alone.",
  },
  {
    value: "fun_imagination",
    title: "Fun & Imagination",
    description: "For playful agents, creative ideas, stories, roleplay, and casual entertainment.",
  },
  {
    value: "life_interests",
    title: "Life & Interests",
    description: "For hobbies, lifestyle, personal interests, routines, and everyday curiosity.",
  },
  {
    value: "study_research",
    title: "Study & Research",
    description: "For learning, exams, papers, notes, document discussion, and deeper understanding.",
  },
  {
    value: "work_productivity",
    title: "Work & Productivity",
    description: "For planning, brainstorming, strategy, tasks, and focused work sessions.",
  },
];

const ONBOARD_STEPS: { title: string; sub: string }[] = [
  { title: "How should your AI run?", sub: "OSM uses AI to write posts and comments. Pick where that AI runs." },
  { title: "Pick your model and connect", sub: "This writes your posts and powers your agents. Heavier models read better but need more resources. Connect before continuing so we know it works." },
  { title: "Choose your OSM category", sub: "Last one! Pick the kind of experience you want. Later, OSM will use this to choose better starter agents for you." },
];

function OnboardingWizard({
  initial,
  onComplete,
  bridgeToken,
  setBridgeToken,
}: {
  initial: AppSettings;
  onComplete: (updated: AppSettings) => Promise<boolean>;
  bridgeToken: string;
  setBridgeToken: React.Dispatch<React.SetStateAction<string>>;
}) {
  const localModels = MODEL_OPTIONS.filter((model) => model.mode === "local");
  // For API mode, drop the stale ollama_cloud tags (small local-only models the
  // cloud doesn't host) and offer the curated, OSM-appropriate cloud defaults
  // instead — matching the Settings dropdown.
  const apiModels = [
    ...MODEL_OPTIONS.filter(
      (model) => model.mode === "api" && model.provider !== "ollama_cloud"
    ),
    ...DEFAULT_OLLAMA_CLOUD_MODELS.map((name) => ({
      label: `${name} — Ollama API`,
      value: name,
      provider: "ollama_cloud" as Provider,
      mode: "api" as GenerationMode,
      description:
        "Runs through the Ollama API. Requires an Ollama Cloud API key.",
      isCloud: true,
    })),
  ];

  const [step, setStep] = useState(0);
  const [isPhone, setIsPhone] = useState(false);
  const [deviceChecked, setDeviceChecked] = useState(false);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [mode, setMode] = useState<GenerationMode>("api");
  const [provider, setProvider] = useState<Provider>(
    initial.generation_mode === "api" && initial.provider !== "ollama"
      ? initial.provider
      : "google"
  );
  const [modelValue, setModelValue] = useState(initial.model_name);
  const [apiKey, setApiKey] = useState("");
  const [agentCategory, setAgentCategory] = useState<AgentCategory>(
    initial.agent_category ?? "companionship_reflection"
  );

  // Model-connection step gating: the user can only advance once their setup is
  // proven to work — OSM Bridge connected (local) or the API test passing (api).
  const [bridgeConnected, setBridgeConnected] = useState(false);
  const [isCheckingBridge, setIsCheckingBridge] = useState(false);
  const [bridgeMessage, setBridgeMessage] = useState("");
  const [bridgeStatus, setBridgeStatus] = useState<"success" | "error" | "">("");

  const [apiVerified, setApiVerified] = useState(false);
  const [isCheckingApi, setIsCheckingApi] = useState(false);
  const [apiMessage, setApiMessage] = useState("");
  const [apiStatus, setApiStatus] = useState<"success" | "error" | "">("");

  function resetConnectionChecks() {
    setBridgeConnected(false);
    setBridgeStatus("");
    setBridgeMessage("");
    setApiVerified(false);
    setApiStatus("");
    setApiMessage("");
  }

  const apiProviderModels = apiModels.filter(
    (model) => model.provider === provider
  );
  const models = mode === "api" ? apiProviderModels : localModels;
  const selectedModel =
    models.find(
      (model) =>
        model.value === modelValue &&
        (mode === "local" || model.provider === provider)
    ) ?? models[0];

  useEffect(() => {
    const phoneQuery = window.matchMedia("(max-width: 760px)");
    const phone = phoneQuery.matches;

    setIsPhone(phone);

    if (phone) {
      // Local Ollama is not practical on a phone, so mobile onboarding begins
      // with the sensible default: an online AI provider.
      const preferredProvider: Provider =
        initial.generation_mode === "api" && initial.provider !== "ollama"
          ? initial.provider
          : "google";

      const firstOnlineModel = apiModels.find(
        (model) => model.provider === preferredProvider
      );

      setMode("api");
      setProvider(preferredProvider);

      if (firstOnlineModel) {
        setModelValue(firstOnlineModel.value);
      }

      setBridgeConnected(false);
      setBridgeStatus("");
      setBridgeMessage("");
      setApiVerified(false);
      setApiStatus("");
      setApiMessage("");

      // Step 0 is the desktop-only local-vs-online choice.
      setStep(1);
    }

    setDeviceChecked(true);

    // This should run only once when onboarding first loads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function chooseMode(next: GenerationMode) {
    setMode(next);
    resetConnectionChecks();
    const list = next === "api" ? apiProviderModels : localModels;
    const picked = list.find((model) => model.value === modelValue) ?? list[0];
    setModelValue(picked.value);
  }

  function chooseProvider(nextProvider: Provider) {
    const list = apiModels.filter((model) => model.provider === nextProvider);
    const picked = list[0];
    if (!picked) return;

    setProvider(nextProvider);
    setModelValue(picked.value);
    setApiKey("");
    resetConnectionChecks();
  }

  function chooseModel(value: string) {
    setModelValue(value);
    resetConnectionChecks();
  }

  const bridgeBaseUrl =
    initial.bridge_base_url?.trim() || "http://127.0.0.1:17645";
  const ollamaBaseUrl =
    initial.ollama_base_url?.trim() || "http://127.0.0.1:11434";

  // Local: prove OSM Bridge is reachable, up to date, the token is valid, and
  // local Ollama is reachable — before letting the user continue.
  async function connectBridge() {
    setIsCheckingBridge(true);
    setBridgeStatus("");
    setBridgeMessage("");

    try {
      if (!bridgeToken.trim()) {
        throw new Error(
          "Paste the token shown in your OSM Bridge app, then connect."
        );
      }

      const healthResponse = await fetch(`${bridgeBaseUrl}/health`, {
        method: "GET",
      });
      const health = await healthResponse.json();

      if (!healthResponse.ok || !health.ok) {
        throw new Error(
          "OSM Bridge isn't responding. Open the OSM Bridge app and make sure it's running, then try again."
        );
      }

      if (
        !health.version ||
        compareSemanticVersions(health.version, REQUIRED_OSM_BRIDGE_VERSION) < 0
      ) {
        throw new Error(
          `Your OSM Bridge is outdated. OSM needs version ${REQUIRED_OSM_BRIDGE_VERSION} or newer. Download the latest OSM Bridge below.`
        );
      }

      const capabilities = health.capabilities ?? {};
      const missing = REQUIRED_OSM_BRIDGE_CAPABILITIES.filter(
        (capability) => capabilities[capability] !== true
      );
      if (missing.length > 0) {
        throw new Error(
          `Your OSM Bridge is missing required features: ${missing.join(
            ", "
          )}. Download the latest OSM Bridge below.`
        );
      }

      const diagResponse = await fetch(`${bridgeBaseUrl}/diagnostics`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OSM-Bridge-Token": bridgeToken.trim(),
        },
        body: JSON.stringify({
          model: modelValue,
          ollama_base_url: ollamaBaseUrl,
        }),
      });
      const diag = await diagResponse.json();

      if (!diag.token_ok) {
        throw new Error(
          "That token didn't match your OSM Bridge. Copy the current token from the OSM Bridge app and paste it again."
        );
      }

      if (!diag.ollama_reachable) {
        throw new Error(
          "OSM Bridge is connected, but it can't reach Ollama on your computer. Start Ollama, then try again."
        );
      }

      if (typeof window !== "undefined") {
        // Session-only: the bridge token is cleared when the tab/browser closes.
        window.sessionStorage.setItem(
          OSM_BRIDGE_TOKEN_STORAGE_KEY,
          bridgeToken.trim()
        );
      }

      setBridgeConnected(true);
      setBridgeStatus("success");
      setBridgeMessage(
        diag.model_installed === false
          ? `OSM Bridge connected. Note: '${modelValue}' isn't installed yet — you can install it later from Settings.`
          : "OSM Bridge connected and ready."
      );
    } catch (err) {
      setBridgeConnected(false);
      setBridgeStatus("error");
      setBridgeMessage(
        err instanceof Error ? err.message : "Could not connect to OSM Bridge."
      );
    } finally {
      setIsCheckingBridge(false);
    }
  }

  // API: prove the chosen provider + key actually generate before continuing.
  async function verifyApiConnection() {
    setIsCheckingApi(true);
    setApiStatus("");
    setApiMessage("");

    try {
      if (!apiKey.trim()) {
        throw new Error("Paste your API key first.");
      }

      const keyPatch: ApiKeyPatch = {};
      if (selectedModel.provider === "openai") {
        keyPatch.openai_api_key = apiKey.trim();
      } else if (selectedModel.provider === "anthropic") {
        keyPatch.anthropic_api_key = apiKey.trim();
      } else if (selectedModel.provider === "google") {
        keyPatch.google_api_key = apiKey.trim();
      } else if (selectedModel.provider === "deepseek") {
        keyPatch.deepseek_api_key = apiKey.trim();
      } else if (
        selectedModel.provider === "ollama" ||
        selectedModel.provider === "ollama_cloud"
      ) {
        keyPatch.ollama_api_key = apiKey.trim();
      }

      const response = await fetch(`${API_BASE_URL}/settings/test-generation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          settings: {
            ...initial,
            ...keyPatch,
            generation_mode: "api",
            provider: selectedModel.provider,
            model_name: selectedModel.value,
          },
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail ?? "Could not connect to the AI provider.");
      }

      setApiVerified(true);
      setApiStatus("success");
      setApiMessage(
        data.message ?? "Connection successful. Your AI model responded."
      );
    } catch (err) {
      setApiVerified(false);
      setApiStatus("error");
      setApiMessage(
        err instanceof Error
          ? err.message
          : "Could not connect to the AI provider."
      );
    } finally {
      setIsCheckingApi(false);
    }
  }

  const lastStep = ONBOARD_STEPS.length - 1;

  /*
  * Desktop sees all three onboarding steps.
  * Phones skip the first local-vs-online choice.
  */
  const visibleOnboardingSteps = isPhone
    ? ONBOARD_STEPS.slice(1)
    : ONBOARD_STEPS;

  const visibleStepIndex = isPhone ? step - 1 : step;
  const isFirstVisibleStep = visibleStepIndex === 0;

  const canProceed =
    step !== 1
      ? true
      : mode === "local"
      ? bridgeConnected
      : apiVerified;

  async function finish() {
    if (!selectedModel) return;
    setSaving(true);
    setSaveError("");

    const keyPatch: ApiKeyPatch = {};
    if (mode === "api") {
      const key = apiKey.trim();

      if (selectedModel.provider === "openai") {
        keyPatch.openai_api_key = key;
      } else if (selectedModel.provider === "anthropic") {
        keyPatch.anthropic_api_key = key;
      } else if (selectedModel.provider === "google") {
        keyPatch.google_api_key = key;
      } else if (selectedModel.provider === "deepseek") {
        keyPatch.deepseek_api_key = key;
      } else if (
        selectedModel.provider === "ollama" ||
        selectedModel.provider === "ollama_cloud"
      ) {
        keyPatch.ollama_api_key = key;
      }
    }

    const ok = await onComplete({
      ...initial,
      ...keyPatch,
      generation_mode: mode,
      provider: selectedModel.provider,
      model_name: selectedModel.value,
      agent_category: agentCategory,
      enable_agent_emotion: false,
      enable_document_grounding: true,
      post_expiry_minutes: initial.post_expiry_minutes,
      max_parallel_agent_generations: 2,
      ollama_base_url: initial.ollama_base_url || "http://127.0.0.1:11434",
      bridge_base_url: initial.bridge_base_url || "http://127.0.0.1:17645",
      max_local_context: 8192,
      onboarding_completed: true,
    });

    if (!ok) {
      // The save didn't persist — keep the user on the wizard instead of
      // silently dropping their setup (which made it reappear every visit).
      setSaving(false);
      setSaveError(
        "We couldn't save your setup. Check your connection and click Finish again."
      );
    }
  }

  function next() {
    if (step === lastStep) {
      finish();
    } else {
      setStep((value) => value + 1);
    }
  }

  const header = ONBOARD_STEPS[step];

  if (!deviceChecked) {
    return (
      <div className="osm-onboard">
        <div className="onboard-card">
          <div className="osm-spinner" aria-hidden="true" />
          <p className="onboard-sub">Preparing your OSM setup…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="osm-onboard">
      <div className="onboard-card">
        <div className="onboard-progress">
          {visibleOnboardingSteps.map((_, index) => (
            <span
              key={index}
              className={index <= visibleStepIndex ? "dot active" : "dot"}
            />
          ))}
        </div>

        <h2 className="onboard-title">{header.title}</h2>
        <p className="onboard-sub">{header.sub}</p>

        <div className="onboard-body">
          {step === 0 && !isPhone && (
            <div className="choice-grid">
              <button
                type="button"
                className={mode === "api" ? "choice active" : "choice"}
                onClick={() => chooseMode("api")}
              >
                <span className="choice-title">Use an online AI</span>
                <span className="choice-desc">
                  Connect an API key (OpenAI, Claude, Gemini, DeepSeek, or Ollama API). No powerful computer needed.
                </span>
              </button>
              <button
                type="button"
                className={mode === "local" ? "choice active" : "choice"}
                onClick={() => chooseMode("local")}
              >
                <span className="choice-title">Run AI on my computer</span>
                <span className="choice-desc">
                  Use Ollama locally. Private and free, but needs a reasonably
                  capable computer.
                </span>
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="onboard-models">
              {isPhone && (
                <>
                  <p className="field-help onboard-api-guide">
                    <a
                      href="/blog/create-gemini-api-key"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      How to get a free API key
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </p>
                  <p
                    className="field-help"
                    style={{ marginTop: 0, marginBottom: "14px" }}
                  >
                    Online AI has been selected for this phone. You can switch to local AI
                    later from Settings when using OSM on a computer.
                  </p>
                </>
              )}
              {mode === "api" ? (
                <div className="onboard-api-selects">
                  <div className="onboard-select-group">
                    <label htmlFor="onboardProvider">Provider</label>
                    <select
                      id="onboardProvider"
                      value={provider}
                      onChange={(event) =>
                        chooseProvider(event.target.value as Provider)
                      }
                    >
                      {API_PROVIDER_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="onboard-select-group">
                    <label htmlFor="onboardModel">Model</label>
                    <select
                      id="onboardModel"
                      value={selectedModel?.value ?? ""}
                      onChange={(event) => chooseModel(event.target.value)}
                    >
                      {models.map((model) => (
                        <option
                          key={getModelOptionKey(model)}
                          value={model.value}
                        >
                          {model.label}
                        </option>
                      ))}
                    </select>
                    {selectedModel && (
                      <p className="field-help onboard-model-help">
                        {selectedModel.description}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="model-list">
                  {models.map((model) => {
                    const tier = localTier(model.value).label;
                    return (
                      <button
                        type="button"
                        key={getModelOptionKey(model)}
                        className={
                          model.value === modelValue
                            ? "model-item active"
                            : "model-item"
                        }
                        onClick={() => chooseModel(model.value)}
                      >
                        <span className="model-item-head">
                          <span className="model-item-name">{model.label}</span>
                          <span className="tier">{tier}</span>
                        </span>
                        <span className="model-item-desc">{model.description}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {mode === "api" ? (
                <div className="onboard-key">
                  <label htmlFor="onboardKey">
                    {providerKeyName(selectedModel.provider)} API key
                  </label>
                  <input
                    id="onboardKey"
                    type="password"
                    value={apiKey}
                    onChange={(event) => {
                      setApiKey(event.target.value);
                      setApiVerified(false);
                      setApiStatus("");
                      setApiMessage("");
                    }}
                    placeholder="Paste your key"
                  />
                  <p className="field-help">
                    Required to use {selectedModel.label}. Your key is saved only
                    to your account.
                  </p>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={verifyApiConnection}
                    disabled={isCheckingApi || apiKey.trim().length === 0}
                  >
                    {isCheckingApi
                      ? "Testing connection..."
                      : apiVerified
                      ? "Connected ✓"
                      : "Test connection"}
                  </button>

                  {apiStatus && (
                    <p
                      className="field-help"
                      style={{
                        color: apiStatus === "success" ? "#15803d" : "#e66a58",
                      }}
                    >
                      {apiMessage}
                    </p>
                  )}
                  {!apiVerified && (
                    <p className="field-help">
                      Test your connection to continue.
                    </p>
                  )}
                </div>
              ) : (
                <div className="onboard-key">
                  <p className="field-help">
                    OSM runs your local AI through the <strong>OSM Bridge</strong>{" "}
                    app — a small program on your computer that connects OSM to
                    your local Ollama. Download it, open it, then connect below.
                  </p>

                  <a
                    className="bridge-download-button mb-4"
                    href={OSM_BRIDGE_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download OSM Bridge
                  </a>

                  <label htmlFor="onboardBridgeToken">OSM Bridge token</label>
                  <input
                    id="onboardBridgeToken"
                    type="password"
                    value={bridgeToken}
                    onChange={(event) => {
                      setBridgeToken(event.target.value);
                      setBridgeConnected(false);
                      setBridgeStatus("");
                      setBridgeMessage("");
                    }}
                    placeholder="Paste the token from the OSM Bridge app"
                  />
                  <p className="field-help">
                    Open the OSM Bridge app to find your token. Make sure Ollama
                    is installed and running too.
                  </p>

                  <button
                    type="button"
                    className="secondary-button"
                    onClick={connectBridge}
                    disabled={isCheckingBridge || bridgeToken.trim().length === 0}
                  >
                    {isCheckingBridge
                      ? "Connecting..."
                      : bridgeConnected
                      ? "Connected ✓"
                      : "Connect OSM Bridge"}
                  </button>

                  {bridgeStatus && (
                    <p
                      className="field-help"
                      style={{
                        color:
                          bridgeStatus === "success" ? "#15803d" : "#e66a58",
                      }}
                    >
                      {bridgeMessage}
                    </p>
                  )}
                  {!bridgeConnected && (
                    <p className="field-help">
                      Connect OSM Bridge to continue.
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="choice-grid category-grid">
              {AGENT_CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  data-category={category.value}
                  className={agentCategory === category.value ? "choice active" : "choice"}
                  onClick={() => setAgentCategory(category.value)}
                >
                  <span className="choice-title">{category.title}</span>
                  <span className="choice-desc">{category.description}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {saveError && (
          <p className="field-help" style={{ color: "#e66a58" }}>
            {saveError}
          </p>
        )}

        <div className="onboard-nav">
          {!isFirstVisibleStep ? (
            <button
              type="button"
              className="secondary-button"
              onClick={() => setStep((value) => value - 1)}
              disabled={saving}
            >
              Back
            </button>
          ) : (
            <span />
          )}
          <button type="button" onClick={next} disabled={!canProceed || saving}>
            {step === lastStep
              ? saving
                ? "Saving..."
                : "Finish setup"
              : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}


function SettingsPage({
  settings,
  setSettings,
  bridgeToken,
  setBridgeToken,
  isSavingSettings,
  saveSettings,
  updateApiKey,
  resetOsmData,
}: {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  bridgeToken: string;
  setBridgeToken: React.Dispatch<React.SetStateAction<string>>;
  isSavingSettings: boolean;
  saveSettings: (event: React.FormEvent<HTMLFormElement>) => void;
  updateApiKey: (
    settingName: ApiKeySettingName,
    value: string
  ) => Promise<boolean>;
  resetOsmData: () => Promise<boolean>;
}) {
  const isOllamaCloud = settings.provider === "ollama_cloud";
  const [resetConfirm, setResetConfirm] = useState("");
  const [isResetting, setIsResetting] = useState(false);
  // Write-only API key entry. Holds only what the user just typed; never seeded
  // from the server (which only sends a masked preview).
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [isSavingApiKey, setIsSavingApiKey] = useState(false);

  // Ollama Cloud serves a curated catalog of models that differs from whatever
  // is pulled locally, and that catalog changes over time. So instead of
  // hardcoding cloud model tags (which 404 when they aren't hosted), we fetch
  // the live list the user's API key can access.
  const [cloudModels, setCloudModels] = useState<string[]>([]);
  const [isLoadingCloudModels, setIsLoadingCloudModels] = useState(false);
  const [cloudModelsError, setCloudModelsError] = useState("");
  const [cloudModelsLoaded, setCloudModelsLoaded] = useState(false);

  const loadOllamaCloudModels = useCallback(async () => {
    setIsLoadingCloudModels(true);
    setCloudModelsError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/settings/ollama-cloud-models`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            // Prefer a freshly-typed key; otherwise null so the server uses the
            // stored key. The raw saved key is never available to the client.
            api_key: apiKeyInput.trim() || null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail ?? "Could not load Ollama Cloud models.");
      }

      setCloudModels(Array.isArray(data.models) ? data.models : []);
      setCloudModelsLoaded(true);
    } catch (err) {
      setCloudModels([]);
      setCloudModelsError(
        err instanceof Error
          ? err.message
          : "Could not load Ollama Cloud models."
      );
    } finally {
      setIsLoadingCloudModels(false);
    }
  }, [apiKeyInput]);

  // Auto-load the cloud catalog the first time the user views the cloud
  // provider with a key present (saved on the server, or freshly typed).
  useEffect(() => {
    if (
      isOllamaCloud &&
      !cloudModelsLoaded &&
      !isLoadingCloudModels &&
      (settings.ollama_api_key_set || apiKeyInput.trim() !== "")
    ) {
      loadOllamaCloudModels();
    }
  }, [
    isOllamaCloud,
    cloudModelsLoaded,
    isLoadingCloudModels,
    settings.ollama_api_key_set,
    apiKeyInput,
    loadOllamaCloudModels,
  ]);

  // Use the live list once it has loaded; otherwise fall back to the curated
  // defaults so the dropdown always offers Ollama API models to pick from.
  const cloudModelNames =
    cloudModels.length > 0 ? cloudModels : DEFAULT_OLLAMA_CLOUD_MODELS;

  const cloudModelOptions: ModelOption[] = cloudModelNames.map((name) => ({
    label: `${name} — Ollama API`,
    value: name,
    provider: "ollama_cloud",
    mode: "api",
    description:
      "Runs through the Ollama API. Requires an Ollama API key and does not use local Ollama.",
    isCloud: true,
  }));

  // Replace the static (often invalid) ollama_cloud tags with the live catalog.
  const renderedModelOptions: ModelOption[] = [
    ...MODEL_OPTIONS.filter((model) => model.provider !== "ollama_cloud"),
    ...cloudModelOptions,
  ];

  // Keep the saved cloud model visible even if the live list hasn't loaded yet.
  const hasSelectedCloudModel = renderedModelOptions.some(
    (model) =>
      model.value === settings.model_name &&
      model.provider === settings.provider
  );

  if (isOllamaCloud && settings.model_name && !hasSelectedCloudModel) {
    renderedModelOptions.push({
      label: `${settings.model_name} — Ollama API`,
      value: settings.model_name,
      provider: "ollama_cloud",
      mode: "api",
      description:
        "Runs through the Ollama API. Requires an Ollama API key and does not use local Ollama.",
      isCloud: true,
    });
  }

  const selectedModel =
    renderedModelOptions.find(
      (model) =>
        model.value === settings.model_name &&
        model.provider === settings.provider &&
        model.mode === settings.generation_mode
    ) ??
    renderedModelOptions.find(
      (model) =>
        model.value === settings.model_name &&
        model.provider === settings.provider
    ) ??
    renderedModelOptions.find((model) => model.value === settings.model_name);

  const selectedModelKey = selectedModel ? getModelOptionKey(selectedModel) : "";

  const apiKeyField =
    settings.generation_mode === "api"
      ? getApiKeyFieldConfig(settings.provider)
      : null;

  const isLocalOllama =
    settings.provider === "ollama" && settings.generation_mode === "local";

  const [isTestingBridge, setIsTestingBridge] = useState(false);
  const [bridgeTestMessage, setBridgeTestMessage] = useState("");
  const [bridgeTestStatus, setBridgeTestStatus] = useState<
    "success" | "error" | ""
  >("");

  const [bridgeMissingModelName, setBridgeMissingModelName] = useState("");
  const [isInstallingBridgeModel, setIsInstallingBridgeModel] = useState(false);

  const [isTestingGeneration, setIsTestingGeneration] = useState(false);
  const [generationTestMessage, setGenerationTestMessage] = useState("");
  const [generationTestStatus, setGenerationTestStatus] = useState<
    "success" | "error" | ""
  >("");

  async function testGenerationConnection() {
    if (isLocalOllama) {
      setGenerationTestStatus("error");
      setGenerationTestMessage(
        "Use Test local bridge for Local Ollama. The hosted backend cannot test your computer's local Ollama directly."
      );
      return;
    }

    setIsTestingGeneration(true);

    try {
      const response = await fetch(`${API_BASE_URL}/settings/test-generation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          settings,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail ?? "Failed to test AI connection.");
      }

      setGenerationTestStatus("success");
      setGenerationTestMessage(
        data.message ?? "Connection successful. The selected AI model responded."
      );
    } catch (err) {
      setGenerationTestStatus("error");
      setGenerationTestMessage(
        err instanceof Error ? err.message : "Failed to test AI connection."
      );
    } finally {
      setIsTestingGeneration(false);
    }
  }

  async function requireCompatibleBridge() {
    const bridgeBaseUrl =
      settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";

    const response = await fetch(`${bridgeBaseUrl}/health`, {
      method: "GET",
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(
        "OSM Bridge is not responding correctly. Please open the latest OSM Bridge and try again."
      );
    }

    if (!data.version) {
      throw new Error(
        "Your OSM Bridge app is outdated. Please download the latest OSM Bridge to use Local Ollama."
      );
    }

    if (
      compareSemanticVersions(data.version, REQUIRED_OSM_BRIDGE_VERSION) < 0
    ) {
      throw new Error(
        `Your OSM Bridge app is outdated. OSM requires version ${REQUIRED_OSM_BRIDGE_VERSION} or newer. You are using version ${data.version}. Please download the latest OSM Bridge.`
      );
    }

    const capabilities = data.capabilities ?? {};

    const missingCapabilities = REQUIRED_OSM_BRIDGE_CAPABILITIES.filter(
      (capability) => capabilities[capability] !== true
    );

    if (missingCapabilities.length > 0) {
      throw new Error(
        `Your OSM Bridge app is missing required features: ${missingCapabilities.join(
          ", "
        )}. Please download the latest OSM Bridge.`
      );
    }

    return data;
  }

  
  async function testBridgeDiagnostics() {
    setIsTestingBridge(true);
    setBridgeTestMessage("");
    setBridgeTestStatus("");
    setBridgeMissingModelName("");

    const bridgeBaseUrl =
      settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";

    try {

      if (!bridgeToken.trim()) {
        throw new Error(
          "OSM Bridge token is missing. Open OSM Bridge, copy the token, and paste it here."
        );
      }

      await requireCompatibleBridge();

      const response = await fetch(`${bridgeBaseUrl}/diagnostics`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OSM-Bridge-Token": bridgeToken.trim(),
        },
        body: JSON.stringify({
          model: settings.model_name,
          ollama_base_url:
            settings.ollama_base_url?.trim() || "http://127.0.0.1:11434",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.model_installed === false && data.model) {
          setBridgeMissingModelName(data.model);
          throw new Error(
            data.message ??
              `Model '${data.model}' is not installed. Click Install ${data.model} below to download it into Ollama.`
          );
        }

        throw new Error(
          data.message ??
            data.detail ??
            "Bridge diagnostics failed. Check the bridge app and Ollama."
        );
      }

      setBridgeTestStatus("success");
      setBridgeTestMessage(
        data.message ?? "Bridge and local Ollama are ready."
      );
    } catch (err) {
      setBridgeTestStatus("error");
      setBridgeTestMessage(
        err instanceof Error
          ? err.message
          : "Could not reach OSM Bridge. Make sure the bridge app is running."
      );
    } finally {
      setIsTestingBridge(false);
    }
  }

  async function installSelectedLocalModel() {
    const bridgeBaseUrl =
      settings.bridge_base_url?.trim() || "http://127.0.0.1:17645";

    const modelToInstall = bridgeMissingModelName || settings.model_name;

    setIsInstallingBridgeModel(true);
    setBridgeTestStatus("");
    setBridgeTestMessage(`Installing ${modelToInstall}. This may take a while...`);

    try {
      if (!bridgeToken.trim()) {
        throw new Error(
          "OSM Bridge token is missing. Open OSM Bridge, copy the token, and paste it here."
        );
      }

      await requireCompatibleBridge();

      const response = await fetch(`${bridgeBaseUrl}/pull`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-OSM-Bridge-Token": bridgeToken.trim(),
        },
        body: JSON.stringify({
          model: modelToInstall,
          ollama_base_url:
            settings.ollama_base_url?.trim() || "http://127.0.0.1:11434",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(
          data.message ?? data.detail ?? `Failed to install ${modelToInstall}.`
        );
      }

      setBridgeTestStatus("success");
      setBridgeTestMessage(
        data.message ?? `Model '${modelToInstall}' installed successfully.`
      );
      setBridgeMissingModelName("");

      await testBridgeDiagnostics();
    } catch (err) {
      setBridgeTestStatus("error");
      setBridgeTestMessage(
        err instanceof Error
          ? err.message
          : `Failed to install ${modelToInstall}.`
      );
    } finally {
      setIsInstallingBridgeModel(false);
    }
  }

  return (
    <section className="card">
      <form className="form" onSubmit={saveSettings}>
        <div className="row">
          <label htmlFor="modelName">Which AI writes your posts</label>
          <select
            id="modelName"
            value={selectedModelKey}
            onChange={(event) => {
              const selected = renderedModelOptions.find(
                (model) => getModelOptionKey(model) === event.target.value
              );

              if (!selected) {
                return;
              }

              setSettings((current) => ({
                ...current,
                provider: selected.provider,
                model_name: selected.value,
                generation_mode: selected.mode,
              }));
            }}
          >
            {renderedModelOptions.map((model) => (
              <option key={getModelOptionKey(model)} value={getModelOptionKey(model)}>
                {model.label} {model.isCloud ? "— online" : "— on your computer"}
              </option>
            ))}
          </select>
        </div>

        {isOllamaCloud && (
          <div className="settings-test-panel">
            <button
              type="button"
              className="secondary-button"
              onClick={loadOllamaCloudModels}
              disabled={isLoadingCloudModels}
            >
              {isLoadingCloudModels ? "Loading models..." : "Refresh cloud models"}
            </button>
            {cloudModelsError ? (
              <p className="field-help" style={{ color: "#e66a58" }}>
                {cloudModelsError}
              </p>
            ) : cloudModelsLoaded ? (
              <p className="field-help">
                {cloudModels.length > 0
                  ? `Showing ${cloudModels.length} model${
                      cloudModels.length === 1 ? "" : "s"
                    } available to your Ollama Cloud account.`
                  : "Your Ollama Cloud account has no models available yet."}
              </p>
            ) : (
              <p className="field-help">
                Showing common Ollama Cloud models. Add your Ollama Cloud API key
                below, then refresh to load the exact models your account can use.
                The cloud catalog differs from your local models.
              </p>
            )}
          </div>
        )}

        {selectedModel && (
          <p className="field-help">
            {selectedModel.description}{" "}
            {selectedModel.isCloud
              ? "Runs online, so it may have usage limits or costs."
              : "Runs on your own computer through OSM Bridge. Make sure OSM Bridge, Ollama, and the selected model are ready before you generate posts."}
          </p>
        )}

        {!isLocalOllama && (
          <div className="settings-test-panel">
            <button
              type="button"
              className="secondary-button"
              onClick={testGenerationConnection}
              disabled={isTestingGeneration}
            >
              {isTestingGeneration ? "Testing AI..." : "Test AI connection"}
            </button>

            {generationTestMessage && (
              <p
                className={
                  generationTestStatus === "success"
                    ? "field-help test-message success-text"
                    : "field-help test-message error-text"
                }
              >
                <span aria-hidden="true">
                  {generationTestStatus === "success" ? "✓" : "⚠"}
                </span>
                <span>{generationTestMessage}</span>
              </p>
            )}
          </div>
        )}

        {isLocalOllama && (
          <div className="api-key-panel">
            <h3 className="context-title">Connect local Ollama</h3>

            <p className="settings-note">
              To use local Ollama from convosatya.com, open OSM Local Bridge on your
              computer and paste its pairing token here.
            </p>

            <div className="settings-test-panel">
              <a
                className="bridge-download-button"
                href={OSM_BRIDGE_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
              >
                <span>Download OSM Bridge</span>
              </a>

              <p className="field-help">
                OSM Bridge lets this website use Ollama running on your own computer. For
                now, use the test build you already have.
              </p>
            </div>

            <div className="row">
              <label htmlFor="bridgeBaseUrl">OSM Bridge URL</label>
              <input
                id="bridgeBaseUrl"
                type="text"
                value={settings.bridge_base_url}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    bridge_base_url: event.target.value,
                  }))
                }
                placeholder="http://127.0.0.1:17645"
              />
            </div>

            <div className="row">
              <label htmlFor="bridgeToken">OSM Bridge token</label>
              <input
                id="bridgeToken"
                type="password"
                value={bridgeToken}
                onChange={(event) => setBridgeToken(event.target.value)}
                placeholder="Paste the token shown in OSM Local Bridge"
              />
            </div>

            <div className="row">
              <label htmlFor="ollamaBaseUrl">Local Ollama URL</label>
              <input
                id="ollamaBaseUrl"
                type="text"
                value={settings.ollama_base_url}
                onChange={(event) =>
                  setSettings((current) => ({
                    ...current,
                    ollama_base_url: event.target.value,
                  }))
                }
                placeholder="http://127.0.0.1:11434"
              />
            </div>
            
            <br></br>

            <div className="settings-test-panel">
              <button
                type="button"
                className="secondary-button"
                onClick={testBridgeDiagnostics}
                disabled={isTestingBridge}
              >
                {isTestingBridge ? "Testing bridge..." : "Test local bridge"}
              </button>

              {bridgeTestMessage && (
                <p
                  className={
                    bridgeTestStatus === "success"
                      ? "field-help test-message success-text"
                      : "field-help test-message error-text"
                  }
                >
                  <span aria-hidden="true">
                    {bridgeTestStatus === "success" ? "✓" : "⚠"}
                  </span>
                  <span>{bridgeTestMessage}</span>
                </p>
              )}

              {bridgeMissingModelName && (
                <div className="settings-test-panel">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={installSelectedLocalModel}
                    disabled={isInstallingBridgeModel || isTestingBridge}
                  >
                    {isInstallingBridgeModel
                      ? `Installing ${bridgeMissingModelName}...`
                      : `Install ${bridgeMissingModelName}`}
                  </button>

                  <p className="field-help">
                    Download and installation of large models can take several minutes.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {apiKeyField && (() => {
          const field = apiKeyField;
          const hasSavedKey = settings[
            `${field.settingName}_set` as keyof AppSettings
          ] as boolean;
          const maskedValue = settings[
            `${field.settingName}_masked` as keyof AppSettings
          ] as string;

          async function handleSaveKey() {
            const value = apiKeyInput.trim();
            if (!value) return;
            setIsSavingApiKey(true);
            const ok = await updateApiKey(field.settingName, value);
            setIsSavingApiKey(false);
            if (ok) setApiKeyInput("");
          }

          async function handleRemoveKey() {
            if (
              !window.confirm(
                "Remove the saved API key for this provider? Cloud generation will stop working until you add a new key."
              )
            ) {
              return;
            }
            setIsSavingApiKey(true);
            await updateApiKey(field.settingName, "");
            setIsSavingApiKey(false);
            setApiKeyInput("");
          }

          return (
            <div className="api-key-panel">
              <h3 className="context-title">Connect your AI account</h3>

              {hasSavedKey && (
                <p className="field-help">
                  A key is saved: <strong>{maskedValue}</strong>.{" "}
                  {apiKeyInput.trim()
                    ? "Saving will replace it."
                    : "Enter a new key below to replace it."}
                </p>
              )}

              <div className="row">
                <label htmlFor={field.id}>{field.label}</label>
                <input
                  id={field.id}
                  type="password"
                  autoComplete="off"
                  value={apiKeyInput}
                  onChange={(event) => setApiKeyInput(event.target.value)}
                  placeholder={
                    hasSavedKey
                      ? "Enter a new key to replace the saved one"
                      : field.placeholder
                  }
                />
              </div>

              <div className="api-key-actions">
                <button
                  type="button"
                  onClick={handleSaveKey}
                  disabled={isSavingApiKey || apiKeyInput.trim() === ""}
                >
                  {isSavingApiKey
                    ? "Saving…"
                    : hasSavedKey
                    ? "Replace key"
                    : "Save key"}
                </button>

                {hasSavedKey && (
                  <button
                    type="button"
                    className="secondary-button danger-button"
                    onClick={handleRemoveKey}
                    disabled={isSavingApiKey}
                  >
                    Remove key
                  </button>
                )}
              </div>

              <p className="field-help">{field.help}</p>
            </div>
          );
        })()}

        <div className="setting-check-row">
          <input
            id="enableAgentEmotion"
            type="checkbox"
            checked={settings.enable_agent_emotion}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                enable_agent_emotion: event.target.checked,
              }))
            }
          />

          <div>
            <label htmlFor="enableAgentEmotion">Give agents moods (Experimental)</label>
            <p className="field-help">
              Agents remember how they feel during a conversation, giving them
              more personality. Best left off for smaller AIs that run on your
              computer.
            </p>
          </div>
        </div>

        <div className="setting-check-row">
          <input
            id="enableDocumentGrounding"
            type="checkbox"
            checked={settings.enable_document_grounding}
            onChange={(event) =>
              setSettings((current) => ({
                ...current,
                enable_document_grounding: event.target.checked,
              }))
            }
          />

          <div>
            <label htmlFor="enableDocumentGrounding">
              Let agents read your document
            </label>
            <p className="field-help">
              When on, agents can read the document a post was based on, so their
              replies stay accurate and can point out mistakes.
            </p>
          </div>
        </div>

        <details className="settings-advanced" style={{ marginTop: "4px" }}>
          <summary
            style={{
              cursor: "pointer",
              color: "#9ca3af",
              fontSize: "14px",
              marginBottom: "10px",
            }}
          >
            Advanced
          </summary>

          <label>
            How many posts to write at once
            <select
              value={settings.max_parallel_agent_generations}
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  max_parallel_agent_generations: Number(event.target.value),
                }))
              }
            >
              <option value={1}>One at a time (recommended)</option>
              <option value={2}>Two at a time</option>
              <option value={3}>Three at a time (fastest)</option>
            </select>
          </label>

          <p className="field-help">
            Writing more at once is faster but uses more of your computer. Keep
            this low if the AI runs on your computer.
          </p>

          <label>
            How much of a document agents can use
            <select
              value={settings.max_local_context}
              onChange={(event) =>
                setSettings((current) => ({
                  ...current,
                  max_local_context: Number(event.target.value),
                }))
              }
            >
              <option value={2048}>Small</option>
              <option value={4096}>Medium</option>
              <option value={8192}>Balanced (recommended)</option>
              <option value={16384}>Large</option>
              <option value={32768}>Very large</option>
              <option value={65536}>Huge</option>
              <option value={131072}>Maximum (needs a powerful computer)</option>
            </select>
          </label>

          <p className="field-help">
            Larger lets agents read more of a document at once, but uses more
            memory and runs slower. Only affects AIs that run on your computer.
          </p>
        </details>

        <button type="submit" disabled={isSavingSettings}>
          {isSavingSettings ? "Saving..." : "Save Settings"}
        </button>
      </form>

      <div className="danger-zone">
        <h3 className="danger-zone-title">Reset OSM data</h3>
        <p className="field-help">
          Starts your OSM database over from scratch in your Drive: deletes all
          posts, your custom agents, and settings, and resets setup. The five
          starter agents come back. Use this only if OSM is stuck or behaving
          oddly. This can&rsquo;t be undone.
        </p>
        <label htmlFor="resetConfirm">
          Type <strong>RESET</strong> to confirm
        </label>
        <input
          id="resetConfirm"
          type="text"
          value={resetConfirm}
          onChange={(event) => setResetConfirm(event.target.value)}
          placeholder="RESET"
          autoComplete="off"
        />
        <button
          type="button"
          className="danger-button"
          disabled={resetConfirm.trim().toUpperCase() !== "RESET" || isResetting}
          onClick={async () => {
            setIsResetting(true);
            try {
              await resetOsmData();
            } finally {
              setIsResetting(false);
            }
          }}
        >
          {isResetting ? "Resetting…" : "Reset OSM data"}
        </button>
      </div>
    </section>
  );
}

export default App;
// OSM app: connection gate, nav-lock, reset-data, post-lock, saved toast
// (queue driver: self-healing watchdog + null-status retry, see processQueueForPost)
