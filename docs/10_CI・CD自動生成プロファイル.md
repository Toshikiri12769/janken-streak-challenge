# CI・CD自動生成プロファイル

この文書は、CI/CDワークフロー雛形を自動生成するための入力仕様です。
値を確定した後、`02.リポジトリ運用標準/templates/` のテンプレートへ反映します。

## 記入ルール

- 値は曖昧語を使わず、コマンド・ファイルパス・環境名を明示する。
- シークレットは名前のみを記載し、値は記載しない。
- `該当なし` は空欄にせず明記する。

## 入力（YAML）

```yaml
service:
  name: ""
  repository: ""
  default_branch: "main"

runtime:
  primary: "node" # node | python | dotnet | static
  version: ""
  package_manager: "npm" # npm | pnpm | pip | poetry | dotnet

commands:
  install: ""
  typecheck: "" # 該当なしなら "none"
  lint: ""
  test: ""
  build: ""
  secret_scan: ""
  dependency_scan: ""

artifact:
  type: "container" # container | static | package
  id_format: ""
  output_path: ""
  registry_or_store: ""

environments:
  - name: "dev"
    deploy: "auto" # auto | manual | none
    approval_required: false
  - name: "stg"
    deploy: "manual"
    approval_required: true
  - name: "prod"
    deploy: "manual"
    approval_required: true

promotion:
  rebuild_allowed: false
  method: "same-artifact" # same-artifact 固定推奨

deploy_target:
  platform: "azure-container-apps" # azure-container-apps | app-service | static-web-apps
  resource_naming: ""
  healthcheck_path: ""

secrets:
  required_names:
    - ""

required_checks:
  - ci-install
  - ci-typecheck
  - ci-lint
  - ci-test
  - ci-build
  - ci-overwrite-guard
  - ci-secret-scan
  - ci-dependency-scan
  - ci-artifact-integrity
  - ci-promotion-consistency

approval_policy:
  require_domain_approvals: true
  critical_change_requires_manual_gate: true
```

## 自動生成対象

- `.github/workflows/ci.yml`
- `.github/workflows/cd-deploy.yml`
- `.github/workflows/cd-promote.yml`
- `.github/overwrite-guard-ignore`
- `.github/CODEOWNERS`（必要時）

## 完了条件

- 上記YAMLが全項目記入済み
- required checks が branch protection と一致
- `promotion.rebuild_allowed=false` を満たす
- シークレット値が文書に含まれていない
