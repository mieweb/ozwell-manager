export type Identity = {
  id: string;
  external_user_id?: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
};

export type MeResponse = {
  identity: Identity;
  status: string;
  is_admin: boolean;
  has_parent_key: boolean;
  parent_key_id?: string;
  parent_key_hint?: string;
  provisioned: boolean;
};

export type AgentListItem = {
  id: string;
  key_hint?: string;
  name?: string;
  provider?: string;
  model?: string;
  default_model?: ModelRef | null;
  model_policy_updated_at?: number | string | null;
  model_policy_source?: 'db' | 'legacy_yaml' | 'none';
  tools?: unknown;
  behavior?: unknown;
  created_at?: number;
};

export type AgentDetail = {
  agent_id: string;
  key_hint?: string;
  created_at?: number;
  yaml: string;
  name?: string;
  instructions?: string;
  provider?: string;
  model?: string;
  default_model?: ModelRef | null;
  model_policy_updated_at?: number | string | null;
  model_policy_source?: 'db' | 'legacy_yaml' | 'none';
  temperature?: number;
  tools?: unknown;
  behavior?: unknown;
  secret_names?: string[];
};

// Values are write-only; null deletes a stored secret, omitted names are kept.
export type SecretsUpdate = Record<string, string | null>;

export type McpToolInfo = { name: string; description?: string };

export type KeyResponse = {
  agent_id: string;
  agent_key: string;
  key_hint?: string;
  rotated_at?: number;
};

export type ParentKeyResponse = {
  parent_key?: string;
  key?: string;
  parent_key_id?: string;
  parent_key_hint?: string;
  key_hint?: string;
};

export type ModelListItem = {
  id: string;
  provider?: string;
  model?: string;
  label?: string;
  source?: string;
  enabled?: boolean;
  last_discovered_at?: number | string | null;
};

export type ModelRef = {
  provider: string;
  model?: string | null;
};

export type ModelRestrictionsResponse = {
  parent_key_id: string;
  allowed_models: ModelRef[];
  effective_models: ModelListItem[];
};

// discovered_models is the unfiltered registry. The server-wide policy narrows every other model
// list, including listModels(), so the picker must choose from this instead — otherwise a model
// excluded by the current policy could never be re-enabled.
export type ServerModelRestrictionsResponse = {
  allowed_models: ModelRef[];
  discovered_models: ModelListItem[];
  effective_models: ModelListItem[];
};

// The model used when a request names none. Null means nothing is stored and the server falls back
// to its own environment. effective_models is what a picker may offer: a fallback the server-wide
// allow-list blocks is rejected on save.
export type ServerDefaultModelResponse = {
  default_model: ModelRef | null;
  // What the server falls back to with nothing stored. There is always one, so the picker shows it
  // rather than an empty control, which would read as "no fallback at all".
  // Optional: an API deployed before this field shipped returns a response without it.
  environment_model?: { provider: string; model: string };
  effective_models: ModelListItem[];
};

export type AgentModelPolicyResponse = {
  agent_id: string;
  default_model: ModelRef | null;
  allowed_models: ModelRef[];
  source: 'db' | 'legacy_yaml' | 'none';
  model_policy_updated_at?: number | string | null;
  effective_models: ModelListItem[];
};

export type ManagerNotification = {
  id: string;
  type?: string;
  message?: string;
  metadata?: unknown;
  created_at?: number | string | null;
  read_at?: number | string | null;
};

export type NotificationsResponse = {
  object?: string;
  unread_count: number;
  data: ManagerNotification[];
};

export type UsageMetrics = {
  request_count?: number;
  error_count?: number;
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  last_used_at?: number | string | null;
};

export type AdminSummary = {
  users_total?: number;
  users_active?: number;
  admins_total?: number;
  parent_keys_total?: number;
  parent_keys_active?: number;
  parent_keys_revoked?: number;
  agents_total?: number;
  usage?: UsageMetrics;
};

export type AdminParentKey = {
  id: string;
  name?: string;
  key_hint?: string;
  status?: string;
  source?: string;
  revoked_at?: number | string | null;
  revoked_reason?: string | null;
  agent_count?: number;
  metrics?: UsageMetrics;
};

export type AdminAgent = {
  id: string;
  name?: string;
  key_hint?: string;
  parent_key_id?: string;
  parent_key_hint?: string;
  model?: string;
  metrics?: UsageMetrics;
};

export type AdminUser = {
  id: string;
  external_user_id?: string;
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  status?: string;
  is_admin?: boolean;
  created_at?: number | string | null;
  last_seen_at?: number | string | null;
  parent_key_count?: number;
  active_parent_key_count?: number;
  agent_count?: number;
  request_count?: number;
  total_tokens?: number;
  last_used_at?: number | string | null;
  current_parent_key?: AdminParentKey | null;
  metrics?: UsageMetrics;
};

export type AdminUserDetail = {
  user: AdminUser;
  parent_keys?: AdminParentKey[];
  agents?: AdminAgent[];
  unattributed_usage?: UsageMetrics;
};

export type TokenQuotaStatus = 'active' | 'disabled';
export type TokenQuotaPeriod = 'hourly' | 'daily' | 'monthly';

export type TokenQuotaWindow = {
  period: TokenQuotaPeriod;
  limit: number;
  used_tokens: number;
  remaining_tokens: number;
  requested_tokens: number;
  window_start: string;
  window_end: string;
  allowed: boolean;
};

export type TokenQuota = {
  scope_type: 'user' | 'agent';
  scope_id: string;
  status: TokenQuotaStatus;
  hourly_token_limit?: number | null;
  daily_token_limit?: number | null;
  monthly_token_limit: number | null;
  warning_threshold?: number | null;
  used_tokens: number;
  remaining_tokens: number | null;
  requested_tokens: number;
  window_start: string;
  window_end: string;
  windows?: TokenQuotaWindow[];
  allowed: boolean;
};

export type TokenQuotaUpdate = {
  status: TokenQuotaStatus;
  hourly_token_limit?: number | null;
  daily_token_limit?: number | null;
  monthly_token_limit?: number | null;
  warning_threshold?: number | null;
};

export type AdminAgentTransferResponse = {
  agent_id: string;
  source_user_id?: string | null;
  source_parent_key_id?: string | null;
  destination_user_id: string;
  destination_parent_key_id: string;
  transferred_at: string;
};

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const configuredBaseUrl = import.meta.env.VITE_OZWELL_API_BASE_URL || '';
export const apiBaseUrl = configuredBaseUrl.replace(/\/+$/, '');
const requestTimeoutMs = Number(import.meta.env.VITE_OZWELL_API_TIMEOUT_MS) || 20000;

async function parseResponse(response: Response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function errorMessage(payload: unknown, fallback: string) {
  if (payload && typeof payload === 'object' && 'error' in payload) {
    const error = (payload as { error?: { code?: string; message?: string } }).error;
    if (error?.code === 'quota_exceeded') return error.message || 'Token quota exceeded.';
    if (error?.code === 'destination_user_not_found') return 'Destination user no longer exists.';
    if (error?.code === 'destination_parent_key_not_found') return 'Destination user has no active Ozwell key.';
    if (error?.code === 'agent_already_owned_by_destination') return 'Agent is already owned by that user.';
    if (error?.code === 'agent_not_found') return 'Agent is missing or inaccessible.';
    if (error?.code === 'mcp_discovery_failed') {
      return `MCP tool discovery failed: ${error.message || 'server unreachable'}. Check that the URL is reachable from the Ozwell server and the credential is valid.`;
    }
    if (error?.code === 'missing_secrets') return `${error.message || 'Missing MCP server credentials.'} Enter the credential and save again.`;
    if (error?.message) return error.message;
  }
  return fallback;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const controller = init.signal ? null : new AbortController();
  const timeout = controller
    ? globalThis.setTimeout(() => controller.abort(), requestTimeoutMs)
    : null;
  let response: Response;

  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      signal: init.signal || controller?.signal,
      headers: {
        Accept: 'application/json',
        ...init.headers,
      },
    });
  } catch (err) {
    if (controller?.signal.aborted) {
      throw new ApiError('Request timed out. Try refreshing and retrying the action.', 0, 'request_timeout');
    }
    throw err;
  } finally {
    if (timeout) globalThis.clearTimeout(timeout);
  }

  const payload = await parseResponse(response);

  if (!response.ok) {
    const code =
      payload && typeof payload === 'object' && 'error' in payload
        ? (payload as { error?: { code?: string } }).error?.code
        : undefined;
    throw new ApiError(errorMessage(payload, `Request failed with ${response.status}`), response.status, code);
  }

  return payload as T;
}

export function getMe() {
  return request<MeResponse>('/v1/manager/me', { cache: 'no-store' });
}

export async function listAgents() {
  const payload = await request<{ data?: AgentListItem[] }>('/v1/manager/agents', { cache: 'no-store' });
  return payload.data || [];
}

export function getAgent(agentId: string) {
  return request<AgentDetail>(`/v1/manager/agents/${encodeURIComponent(agentId)}`, { cache: 'no-store' });
}

function agentBody(yaml: string, secrets?: SecretsUpdate): RequestInit {
  if (secrets && Object.keys(secrets).length) {
    return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ yaml, secrets }) };
  }
  return { headers: { 'Content-Type': 'application/yaml' }, body: yaml };
}

export function createAgent(yaml: string, secrets?: SecretsUpdate) {
  return request<KeyResponse>('/v1/manager/agents', { method: 'POST', ...agentBody(yaml, secrets) });
}

export function updateAgent(agentId: string, yaml: string, secrets?: SecretsUpdate) {
  return request<AgentDetail & { updated: true }>(`/v1/manager/agents/${encodeURIComponent(agentId)}`, {
    method: 'PUT',
    ...agentBody(yaml, secrets),
  });
}

export async function discoverMcpTools(server: unknown, secrets: SecretsUpdate, agentId?: string) {
  const payload = await request<{ data?: McpToolInfo[] }>('/v1/manager/mcp/discover', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ server, secrets, ...(agentId ? { agent_id: agentId } : {}) }),
  });
  return payload.data || [];
}

export function getAgentModelPolicy(agentId: string) {
  return request<AgentModelPolicyResponse>(`/v1/manager/agents/${encodeURIComponent(agentId)}/model-policy`, {
    cache: 'no-store',
  });
}

export function updateAgentModelPolicy(agentId: string, defaultModel: ModelRef | null, allowedModels: ModelRef[]) {
  return request<AgentModelPolicyResponse>(`/v1/manager/agents/${encodeURIComponent(agentId)}/model-policy`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ default_model: defaultModel, allowed_models: allowedModels }),
  });
}

export function revealAgentKey(agentId: string) {
  return request<KeyResponse>(`/v1/manager/agents/${encodeURIComponent(agentId)}/reveal-key`, {
    method: 'POST',
  });
}

export function rotateAgentKey(agentId: string) {
  return request<KeyResponse>(`/v1/manager/agents/${encodeURIComponent(agentId)}/rotate-key`, {
    method: 'POST',
  });
}

export function deleteAgent(agentId: string) {
  return request<{ id: string; deleted: true }>(`/v1/manager/agents/${encodeURIComponent(agentId)}`, {
    method: 'DELETE',
  });
}

export async function listModels() {
  const payload = await request<{ data?: ModelListItem[] }>('/v1/manager/models', { cache: 'no-store' });
  return payload.data || [];
}

export async function listEffectiveModels(parentKey: string) {
  const payload = await request<{ data?: ModelListItem[] }>('/v1/models/effective', {
    cache: 'no-store',
    headers: { Authorization: `Bearer ${parentKey}` },
  });
  return payload.data || [];
}

export function revealParentKey() {
  return request<ParentKeyResponse>('/v1/manager/parent-key/reveal', {
    method: 'POST',
  });
}

export function claimParentKey(parentKey: string) {
  return request<MeResponse>('/v1/manager/claim-key', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ parent_key: parentKey }),
  });
}

export function getAdminSummary() {
  return request<AdminSummary>('/v1/manager/admin/summary', { cache: 'no-store' });
}

export async function listAdminUsers() {
  const payload = await request<{ data?: AdminUser[] }>('/v1/manager/admin/users', { cache: 'no-store' });
  return payload.data || [];
}

export function getAdminUser(userId: string) {
  return request<AdminUserDetail>(`/v1/manager/admin/users/${encodeURIComponent(userId)}`, { cache: 'no-store' });
}

export function getAdminUserQuota(userId: string) {
  return request<TokenQuota>(`/v1/manager/admin/quotas/users/${encodeURIComponent(userId)}`, { cache: 'no-store' });
}

export function updateAdminUserQuota(userId: string, update: TokenQuotaUpdate) {
  return request<TokenQuota>(`/v1/manager/admin/quotas/users/${encodeURIComponent(userId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update),
  });
}

export function getAdminAgentQuota(agentId: string) {
  return request<TokenQuota>(`/v1/manager/admin/quotas/agents/${encodeURIComponent(agentId)}`, { cache: 'no-store' });
}

export function updateAdminAgentQuota(agentId: string, update: TokenQuotaUpdate) {
  return request<TokenQuota>(`/v1/manager/admin/quotas/agents/${encodeURIComponent(agentId)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update),
  });
}

export function transferAdminAgent(agentId: string, destinationUserId: string, reason = '') {
  return request<AdminAgentTransferResponse>(`/v1/manager/admin/agents/${encodeURIComponent(agentId)}/transfer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      destination_user_id: destinationUserId,
      ...(reason.trim() ? { reason: reason.trim() } : {}),
    }),
  });
}

export function promoteAdminUser(userId: string) {
  return request<AdminUser>(`/v1/manager/admin/users/${encodeURIComponent(userId)}/promote`, {
    method: 'POST',
  });
}

export function demoteAdminUser(userId: string) {
  return request<AdminUser>(`/v1/manager/admin/users/${encodeURIComponent(userId)}/demote`, {
    method: 'POST',
  });
}

export function revokeAdminParentKey(keyId: string, reason = 'admin_revoked') {
  return request<{ id: string; status: string; revoked_at?: number | string | null; revoked_reason?: string | null }>(
    `/v1/manager/admin/parent-keys/${encodeURIComponent(keyId)}/revoke`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    },
  );
}

export function getServerModelRestrictions() {
  return request<ServerModelRestrictionsResponse>('/v1/manager/admin/model-restrictions', { cache: 'no-store' });
}

export function updateServerModelRestrictions(allowedModels: ModelRef[]) {
  return request<ServerModelRestrictionsResponse>('/v1/manager/admin/model-restrictions', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ allowed_models: allowedModels }),
  });
}

export function getServerDefaultModel() {
  return request<ServerDefaultModelResponse>('/v1/manager/admin/default-model', { cache: 'no-store' });
}

// Passing null clears the fallback, which drops the server back to its environment value.
export function updateServerDefaultModel(defaultModel: ModelRef | null) {
  return request<ServerDefaultModelResponse>('/v1/manager/admin/default-model', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ provider: defaultModel?.provider ?? null, model: defaultModel?.model ?? null }),
  });
}

export function getModelRestrictions(parentKeyId: string) {
  return request<ModelRestrictionsResponse>(
    `/v1/manager/admin/parent-keys/${encodeURIComponent(parentKeyId)}/model-restrictions`,
    { cache: 'no-store' },
  );
}

export function updateModelRestrictions(parentKeyId: string, allowedModels: ModelRef[]) {
  return request<ModelRestrictionsResponse>(
    `/v1/manager/admin/parent-keys/${encodeURIComponent(parentKeyId)}/model-restrictions`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ allowed_models: allowedModels }),
    },
  );
}

export function listNotifications() {
  return request<NotificationsResponse>('/v1/manager/notifications', { cache: 'no-store' });
}

export function markNotificationRead(notificationId: string) {
  return request<ManagerNotification>(`/v1/manager/notifications/${encodeURIComponent(notificationId)}/read`, {
    method: 'POST',
  });
}

export function markAllNotificationsRead() {
  return request<{ updated: number }>('/v1/manager/notifications/read-all', {
    method: 'POST',
  });
}
