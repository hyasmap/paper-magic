function requireEnv(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `環境変数 ${name} が未設定です。.env.example を参考に .env.local を作成してください。`,
    );
  }
  return value;
}

// NEXT_PUBLIC_* はビルド時にインライン置換されるため、process.env[name] ではなく
// 各変数を直接参照する必要がある。
export function getSupabaseEnv() {
  return {
    url: requireEnv("NEXT_PUBLIC_SUPABASE_URL", process.env.NEXT_PUBLIC_SUPABASE_URL),
    publishableKey: requireEnv(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}
