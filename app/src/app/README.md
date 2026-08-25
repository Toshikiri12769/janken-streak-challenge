# src/app

画面ルートとAPIルートを置きます。Next.js App Router の場合、`page.tsx` は画面、`layout.tsx` はレイアウト、`route.ts` はAPIエンドポイントです。

## 推奨

- URL構造に対応するフォルダ名にする。
- 画面専用部品は同じルート配下の `_components/` に置く。
- 画面専用ロジックは `_lib/` に置くか、再利用が見込まれる場合は `features/` に移す。
- 認証後画面などUI構造が異なる領域は `(main)` のような route group で分ける。
