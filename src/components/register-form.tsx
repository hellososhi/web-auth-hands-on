"use client";

import { useState, type FormEvent } from "react";

export function RegisterForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  async function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setNotice("");
    setFormError(null);

    try {
      // TODO（第2章）: Hono RPCで POST /api/auth/register を呼び出す。
      //   - 送る値は、このコンポーネントの username と password。
      //   - RPCクライアントは src/lib/api-client.ts にある。
      //   - 呼び出し方は src/components/notes-app.tsx の saveNote が参考になる。

      // TODO（第2章）: 失敗の応答なら、APIが返したメッセージを画面に表示する。
      //   - ユーザー名が重複した場合（409）の表示も確認する。
      //   - このtryの中でErrorをthrowすると、下のcatchがフォームの下に表示する。

      // TODO（第2章）: 成功したら、setNoticeで登録が完了したことを表示する。
      //   - 入力されたパスワードを画面に残すべきかも考える。

      // TODO（第3章）: 登録に成功した利用者が、ログイン画面（/login）へ進めるようにする。

      // 第2章の処理を実装したら、次の行を削除する。
      throw new Error("登録処理はまだ実装されていません。");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "登録できませんでした。",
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

      <section className="editor-panel" aria-label="ユーザー登録フォーム">
        <form onSubmit={register}>
          <fieldset disabled={isSubmitting}>
            <div className="form-field">
              <label htmlFor="register-username">ユーザー名</label>
              <input
                id="register-username"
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
              <label htmlFor="register-password">パスワード</label>
              <input
                id="register-password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                required
              />
            </div>

            <div className="form-actions">
              <button className="button button-primary" type="submit">
                {isSubmitting ? "登録中…" : "登録"}
              </button>
            </div>
          </fieldset>
          {formError && <p className="error-message" role="alert">{formError}</p>}
        </form>
      </section>
    </>
  );
}
