const KEY_MODEL_ENDPOINT = 'dataprism-model-endpoint';
const KEY_OAUTH_TOKEN = 'dataprism-oauth-token';
const KEY_OAUTH_CLIENT_ID = 'dataprism-oauth-client-id';
const KEY_OAUTH_TOKEN_URL = 'dataprism-oauth-token-url';
const KEY_DB_HOST = 'dataprism-databricks-host';
const KEY_DB_TOKEN = 'dataprism-databricks-token';
const KEY_DB_WAREHOUSE = 'dataprism-databricks-warehouse';
const KEY_AWS_ACCESS = 'dataprism-aws-access-key';
const KEY_AWS_SECRET = 'dataprism-aws-secret-key';
const KEY_AWS_REGION = 'dataprism-aws-region';

// ── Getters ──

export function getModelEndpoint(): string {
  return localStorage.getItem(KEY_MODEL_ENDPOINT) || '';
}

export function getOAuthToken(): string {
  return localStorage.getItem(KEY_OAUTH_TOKEN) || '';
}

export function getOAuthClientId(): string {
  return localStorage.getItem(KEY_OAUTH_CLIENT_ID) || '';
}

export function getOAuthTokenUrl(): string {
  return localStorage.getItem(KEY_OAUTH_TOKEN_URL) || '';
}

export function getDatabricksConfig() {
  return {
    host: localStorage.getItem(KEY_DB_HOST) || '',
    token: localStorage.getItem(KEY_DB_TOKEN) || '',
    warehouseId: localStorage.getItem(KEY_DB_WAREHOUSE) || '',
  };
}

export function getAWSConfig() {
  return {
    accessKeyId: localStorage.getItem(KEY_AWS_ACCESS) || '',
    secretAccessKey: localStorage.getItem(KEY_AWS_SECRET) || '',
    region: localStorage.getItem(KEY_AWS_REGION) || 'us-east-1',
  };
}

// ── Setters ──

export function setModelEndpoint(endpoint: string) {
  if (endpoint) localStorage.setItem(KEY_MODEL_ENDPOINT, endpoint);
  else localStorage.removeItem(KEY_MODEL_ENDPOINT);
}

export function setOAuthToken(token: string) {
  if (token) localStorage.setItem(KEY_OAUTH_TOKEN, token);
  else localStorage.removeItem(KEY_OAUTH_TOKEN);
}

export function setOAuthClientId(clientId: string) {
  if (clientId) localStorage.setItem(KEY_OAUTH_CLIENT_ID, clientId);
  else localStorage.removeItem(KEY_OAUTH_CLIENT_ID);
}

export function setOAuthTokenUrl(tokenUrl: string) {
  if (tokenUrl) localStorage.setItem(KEY_OAUTH_TOKEN_URL, tokenUrl);
  else localStorage.removeItem(KEY_OAUTH_TOKEN_URL);
}

export function setDatabricksConfig(host: string, token: string, warehouseId: string) {
  if (host) localStorage.setItem(KEY_DB_HOST, host);
  else localStorage.removeItem(KEY_DB_HOST);
  if (token) localStorage.setItem(KEY_DB_TOKEN, token);
  else localStorage.removeItem(KEY_DB_TOKEN);
  if (warehouseId) localStorage.setItem(KEY_DB_WAREHOUSE, warehouseId);
  else localStorage.removeItem(KEY_DB_WAREHOUSE);
}

export function setAWSConfig(accessKeyId: string, secretAccessKey: string, region: string) {
  if (accessKeyId) localStorage.setItem(KEY_AWS_ACCESS, accessKeyId);
  else localStorage.removeItem(KEY_AWS_ACCESS);
  if (secretAccessKey) localStorage.setItem(KEY_AWS_SECRET, secretAccessKey);
  else localStorage.removeItem(KEY_AWS_SECRET);
  if (region) localStorage.setItem(KEY_AWS_REGION, region);
  else localStorage.removeItem(KEY_AWS_REGION);
}

// ── Build headers for API calls ──

export function getCredentialHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};

  const modelEndpoint = getModelEndpoint();
  if (modelEndpoint) headers['x-model-endpoint'] = modelEndpoint;

  const oauthToken = getOAuthToken();
  if (oauthToken) headers['Authorization'] = `Bearer ${oauthToken}`;

  const db = getDatabricksConfig();
  if (db.host) headers['x-databricks-host'] = db.host;
  if (db.token) headers['x-databricks-token'] = db.token;
  if (db.warehouseId) headers['x-databricks-warehouse'] = db.warehouseId;

  const aws = getAWSConfig();
  if (aws.accessKeyId) headers['x-aws-access-key'] = aws.accessKeyId;
  if (aws.secretAccessKey) headers['x-aws-secret-key'] = aws.secretAccessKey;
  if (aws.region) headers['x-aws-region'] = aws.region;

  return headers;
}
