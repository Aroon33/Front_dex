/**
 * =====================================================
 * Environment Variables Wrapper
 * -----------------------------------------------------
 * process.env を直接触らせないための薄いラッパー
 * =====================================================
 */

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(\`Missing env: \${key}\`);
  }
  return value;
}

export const ENV = {
  RPC_URL: requireEnv("RPC_URL"),
  CHAIN_ID: Number(requireEnv("CHAIN_ID")),

  /**
   * developer / admin 用
   * 開発中のみ使用想定
   */
  ADMIN_PRIVATE_KEY: process.env.ADMIN_PRIVATE_KEY,
};
