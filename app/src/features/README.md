# src/features

業務機能ごとの実装を置きます。画面、API、状態管理から再利用される単位をまとめる場所です。

## 例

```text
features/
└── approvals/
    ├── components/
    ├── hooks/
    ├── lib/
    ├── types.ts
    └── index.ts
```

## 方針

- 1機能内に閉じるコードは feature 配下に置く。
- 複数機能で使うようになったものだけ `components/`, `lib/`, `types/` へ昇格する。
