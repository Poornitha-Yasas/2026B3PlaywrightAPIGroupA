export function getConfig(key: string, defaultValue?: string): string {
  const value = process.env[key]?.trim();
  if (value) return value;
  if (defaultValue !== undefined) return defaultValue;
  throw new Error(`Missing environment variable: ${key}`);
}

export const uiConfig = {
  baseUrl: () => getConfig('APP_BASE_URL', 'https://test.ineedtofindsomeonefor.com'),
  loginPath: () => getConfig('LOGIN_PATH', '/signin'),
  profilePath: () => getConfig('PROFILE_PATH', '/profile'),
  email: () => getConfig('PROFILE_EMAIL', getConfig('EMAIL', '')),
  password: () => getConfig('PROFILE_PASSWORD', getConfig('PASSWORD', '')),
};
