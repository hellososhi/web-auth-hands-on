"use client";

import { useState, type FormEvent } from "react";

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setNotice("");
    setFormError(null);

    try {
      // TODO（第3章）: Hono RPCで POST /api/auth/login を呼び出す。
      //   - 送る値は、このコンポーネントの username と password。
      //   - RPCクライアントは src/lib/api-client.ts にある。
      //   - 呼び出し方は src/components/notes-app.tsx の saveNote が参考になる。

      // TODO（第3章）: 失敗の応答なら、APIが返したメッセージを画面に表示する。
      //   - このtryの中でErrorをthrowすると、下のcatchがフォームの下に表示する。

      // TODO（第3章）: 成功したら、setNoticeでログインできたことを表示する。
      //   - 入力されたパスワードを画面に残すべきかも考える。

      // 上の処理を実装したら、次の行を削除する。
      throw new Error("ログイン処理はまだ実装されていません。");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "ログインできませんでした。",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <p className="status-message" role="status" aria-live="polite">
        {notice}
      </p>

      <section className="editor-panel" aria-label="ログインフォーム">
        <form onSubmit={login}>
          <fieldset disabled={isSubmitting}>
            <div className="form-field">
              <label htmlFor="login-username">ユーザー名</label>
              <input
                id="login-username"
                name="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="login-password">パスワード</label>
              <input
                id="login-password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <div className="form-actions">
              <button className="button button-primary" type="submit">
                {isSubmitting ? "ログイン中…" : "ログイン"}
              </button>
            </div>
          </fieldset>
          {formError && <p className="error-message" role="alert">{formError}</p>}
        </form>
      </section>
    </>
  );
}
