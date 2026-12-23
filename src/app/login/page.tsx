import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "ログイン | みんなのメモ",
};

export default function LoginPage() {
  return (
    <main className="auth-shell">
      <header className="page-header">
        <p className="eyebrow">みんなのメモ</p>
        <h1>ログイン</h1>
        <p className="page-description">登録したユーザー名とパスワードを入力してください。</p>
      </header>

      <LoginForm />
    </main>
  );
}
