"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// 画面に表示するための情報。アクセスを許可する判断には使わない。
type CurrentUser = { id: string; username: string };

// 第4章で src/app/page.tsx に配置する。
export function UserMenu() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [menuError, setMenuError] = useState<string | null>(null);

  // 初回表示と再読み込みのたびに、現在の利用者をサーバーに問い合わせる。
  useEffect(() => {
    let active = true;

    async function loadCurrentUser() {
      try {
        // TODO（第4章）: Hono RPCで GET /api/auth/me を呼び出し、結果をsetUserで保存する。
        //   - 未認証の401は、ログインしていないときの正常な応答として扱う。
        //   - それ以外の失敗は、Errorをthrowすると下のcatchが表示する。
        //   - 画面を離れた後に更新しないよう、activeを確認してからsetUserを呼ぶ。
        //     src/components/notes-app.tsx の loadNotes が参考になる。
      } catch (error) {
        if (active) {
          setMenuError(
            error instanceof Error ? error.message : "利用者を確認できませんでした。",
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadCurrentUser();

    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setMenuError(null);

    try {
      // TODO（第6章）: Hono RPCで POST /api/auth/logout を呼び出す。
      //   - 失敗の応答なら、Errorをthrowすると下のcatchが表示する。
      //   - 成功の応答は204で、本文がない。

      // TODO（第6章）: 成功したら、表示用の利用者情報を消し、ログイン画面（/login）へ移動する。
      //   - 前の利用者のメモ一覧が画面に残らないことも確認する。

      // 上の処理を実装したら、次の行を削除する。
      throw new Error("ログアウト処理はまだ実装されていません。");
    } catch (error) {
      setMenuError(
        error instanceof Error ? error.message : "ログアウトできませんでした。",
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="user-menu">
      <div className="user-menu-row">
        {isLoading ? (
          <span className="user-menu-status" role="status">利用者を確認中…</span>
        ) : user ? (
          <>
            <span className="user-menu-name">{user.username}</span>
            <button
              className="button button-secondary"
              type="button"
              disabled={isLoggingOut}
              onClick={() => void logout()}
            >
              {isLoggingOut ? "ログアウト中…" : "ログアウト"}
            </button>
          </>
        ) : (
          <Link className="button button-secondary" href="/login">ログイン</Link>
        )}
      </div>
      {menuError && <p className="error-message" role="alert">{menuError}</p>}
    </div>
  );
}
