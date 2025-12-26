# Evolution History - Review Recipe

## [2025-12-26] Phase 1 & 1.5 完了

### [P] Planning

- Google マップの口コミ作成を支援する PWA「Review Recipe」の MVP 開発。
- 静的フレーズ選択から開始し、Gemini API による自然な文章生成を統合。
- ユーザーからのフィードバックに基づき、アスタリスク除去や店名除外のガードレールを実装。

### [D] Design/Decision

- **UI**: キッチン・レシピ帳をイメージした、暖かいオレンジ（#F97316）とクリーム色（#FFF8F0）の配色。
- **Tech Stack**: Vite + React + TypeScript + Tailwind CSS v4 + Lucide React。
- **Logic**: Gemini API (gemini-2.0-flash-lite) をフロントエンドから直接呼び出す構成。
- **Prompt**: 「機械らしくない」出力を徹底するため、マークダウン装飾禁止と店名除外を明示。

### [C] Challenge/Constraint

- **Tailwind CSS v4**: PostCSS プラグインの変更（@tailwindcss/postcss）や @theme ディレクティブの仕様変更に直面し、インラインスタイルと併用して解決。
- **Output Quality**: Gemini がアスタリスクを出力し続ける問題に対し、プロンプト強化とクライアント側での `replace` 処理の二段構えで対応。

### [A] Action/Achievement

- Phase 1 (静的 MVP) の構築完了。
- Phase 1.5 (Gemini API 連携) の実装とプロンプト調整完了。
- ラーメン（スープ別）、カフェ（目的・気分別）などの豊富なフレーズデータを追加。
- ユーザーによる「合格」を確認。

---
