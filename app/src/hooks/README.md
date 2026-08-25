# src/hooks

複数画面や複数コンポーネントで使う React カスタムフックを置きます。

## 方針

- UIの状態管理、ブラウザAPI、データ取得の再利用処理を置く。
- 業務ルールそのものは `lib/` に置き、hook はUIとの接続を担当する。
- 1機能だけで使うhookは `features/<feature>/hooks/` に置く。
