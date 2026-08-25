# app

サービスの実装本体を置きます。Next.js の場合はこのディレクトリをプロジェクトルートとして使います。API専用サービスやバッチでも、`src/` 配下に実装コードを集約します。

## 推奨構成

```text
app/
├── src/
│   ├── app/           # ルーティング、ページ、APIエンドポイント
│   ├── components/    # 複数機能で使うUI部品
│   ├── features/      # 業務機能ごとの実装
│   ├── contexts/      # React Context など横断状態
│   ├── hooks/         # カスタムフック
│   ├── lib/           # 業務ロジック、ユーティリティ、権限判定
│   ├── data/          # seed、モック、固定マスタ
│   └── types/         # 型定義、API契約
├── public/            # 静的ファイル
├── tests/             # E2E/統合テスト
├── data-store/        # PoC/ローカル実行時データ
├── .env.example       # 環境変数例
└── package.json       # 実プロジェクトで作成
```

## 初期セットアップ例

Next.jsで開始する場合:

```powershell
npx create-next-app@latest app --typescript --eslint --src-dir --app
```

既に `app/` が存在する場合は、一時ディレクトリで作成して必要な設定ファイルを移してください。
