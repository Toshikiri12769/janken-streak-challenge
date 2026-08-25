# AI Agent Instructions

このファイルは、AIコーディングエージェント（GitHub Copilot, Claude等）がこのプロジェクトで作業する際の指示書です。

## プロジェクト概要

- サービス名: janken-streak-challenge
- フレームワーク: HTML + CSS + JavaScript（静的Web）
- パッケージマネージャ: なし

## フォルダ構成

- `src/app/` — ルーティング、ページ、APIエンドポイント
- `src/components/` — 複数画面で使うUI部品
- `src/features/` — 業務機能ごとの実装
- `src/contexts/` — React Context 等の横断状態
- `src/hooks/` — カスタムフック
- `src/lib/` — UI非依存の業務ロジック
- `src/data/` — seed、モック、固定マスタ
- `src/types/` — 型定義
- `tests/` — E2E/統合テスト
- `data-store/` — PoC用ランタイムデータ（本番不可）

## コーディング規約

- JavaScriptは可読性を優先し、関数を小さく保つ。
- 勝敗判定ロジックは `app/public/game.js` に分離する。
- UI文言は日本語で固定してよい（PoC）。

## 禁止事項

- `node_modules/` や `.next/` を編集しない。
- `.env.local` に秘密情報を書く場合、コミットしない。
- `data-store/` のJSONを手動で書き換えない（APIまたはseedから生成する）。

## テスト

- 手動テストを基本とする。
- 勝ち、負け、引き分け、リセットの4ケースを確認する。

## 開発コマンド

```bash
python -m http.server 8080  # app/publicでローカルサーバー起動
```
