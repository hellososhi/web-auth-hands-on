import type { Metadata } from "next";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "ユーザー登録 | みんなのメモ",
};

export default function RegisterPage() {
  return (
    <main className="auth-shell">
      <header className="page-header">
        <p className="eyebrow">みんなのメモ</p>
        <h1>ユーザー登録</h1>
        <p className="page-description">ログインに使うユーザー名とパスワードを決めてください。</p>
      </header>

      <RegisterForm />
    </main>
  );
}
