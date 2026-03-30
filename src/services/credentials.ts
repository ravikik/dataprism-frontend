const KEY_API_KEY = 'dataprism-anthropic-key';
const KEY_DB_HOST = 'dataprism-databricks-host';
const KEY_DB_TOKEN = 'dataprism-databricks-token';
const KEY_DB_WAREHOUSE = 'dataprism-databricks-warehouse';
const KEY_AWS_ACCESS = 'dataprism-aws-access-key';
const KEY_AWS_SECRET = 'dataprism-aws-secret-key';
const KEY_AWS_REGION = 'dataprism-aws-region';

// ── Getters ──

export function getAnthropicKey(): string {
  return localStorage.getItem(KEY_API_KEY) || '';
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

export function setAnthropicKey(key: string) {
  if (key) localStorage.setItem(KEY_API_KEY, key);
  else localStorage.removeItem(KEY_API_KEY);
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

  const apiKey = getAnthropicKey();
  if (apiKey) headers['x-anthropic-api-key'] = apiKey;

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
