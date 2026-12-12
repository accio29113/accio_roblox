# アクシオ Roblox制作ガイド（GitHub Pages版）

初期10件と追加18件、合計28件。講師用管理画面・認証・動画・アップロード・サーバーAPIを削除した静的サイトです。ChatGPTサーバーへの通信、外部フォントや外部JSライブラリの読込みはありません。画像も同梱。Roblox公式資料のリンクはクリックした時に開きます。

## VS Codeで確認

1. ZIPをすべて展開します。
2. VS Codeの「ファイル → フォルダーを開く」で、このREADMEとindex.htmlがあるフォルダーを開きます。
3. Live Server拡張機能を入れ、index.htmlを右クリック → Open with Live Server。
4. 検索、カテゴリー、難易度、お気に入り、詳細、コードコピーを確認します。

index.htmlの直接起動でも閲覧できます。自動コピーはブラウザの許可・安全な接続が必要なため、localhostのLive ServerまたはGitHub PagesのHTTPSで確認してください。コピー失敗時はコードを選択して手動コピーできます。

## GitHub Pagesで公開

1. GitHubで公開用の新しいリポジトリを作ります。
2. このフォルダーの「中身」をアップロードします。リポジトリ直下に index.html、app.js、guides.js、style.css、assets フォルダーがある状態にします。
3. Settings → Pages → Build and deployment → Sourceを Deploy from a branch にします。
4. Branchを main、フォルダーを /(root) にして Save。
5. Pagesに表示される公開URLを開きます。公開完了まで少し待つ場合があります。

ビルド、npm、APIキー、データベースは不要です。サブパス付きのプロジェクト用Pagesでも使える相対パスです。GitHub Freeで使う場合は公開リポジトリを選びます。公開した教材・コード・画像は誰でも閲覧できます。生徒名・パスワードなどの個人情報は登録しないでください。

## 教材の追加・修正

guides.js の window.ACCIO_CATALOG の guides 配列を編集します。各項目に固有の id、title、category、level、summary、tags、objects、placement、steps（文字列の配列）、code、explanation、test、troubleshoot、source を登録します。同じidを重複させないでください。文字列の改行は \n、文字列内の半角ダブルクォートは \" とします。JSONの構文を維持してください。

新しいカテゴリーを作る場合は categories に名前と説明を追加します。編集後はLive Serverで確認し、変更したファイルをGitHubにアップロードします。お気に入りは同じブラウザ内に保存されます。閲覧者の端末間の同期はありません。旧Sites版とは別の保存領域なので、過去のお気に入りは自動移行しません。

## 教材の前提と確認範囲

Roblox公式資料を2026年12月12日に参照して作成しています。Roblox Studioでのサンプル実行は未確認です。各ガイドの動作確認手順に沿って、授業で配布する前にStudioで試してください。Scriptはサーバー実行、LocalScriptは本人の画面・入力用として配置を記載しています。今回の追加教材ではModuleScriptは使いません。

ドローンはPCキーボード向けのローカル観察カメラです。衝突や遠距離ストリーミングの補完はありません。スロットは無料の絵合わせとして実装し、課金・景品・報酬はありません。巨大化・縮小は標準R15を前提にします。同じ能力を変える複数の仕掛けを重ねる際は、効果管理の統合が必要です。

元サイトのソースに含まれていた初期10件を引き継いでいます。管理画面で後から保存したデータ・動画は含みません。元のSites公開環境への変更・GitHubへの代理アップロードは行っていません。

## 公式資料

- https://create.roblox.com/docs/reference/engine/classes/BasePart
- https://create.roblox.com/docs/reference/engine/classes/TweenService
- https://create.roblox.com/docs/reference/engine/classes/Humanoid
- https://create.roblox.com/docs/reference/engine/classes/Model
- https://create.roblox.com/docs/reference/engine/classes/Camera
- https://create.roblox.com/docs/reference/engine/classes/RunService
- https://create.roblox.com/docs/reference/engine/classes/ContextActionService
- https://create.roblox.com/docs/reference/engine/classes/GuiButton
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Web画面の確認結果

プレビューのChromeで、28件の一覧、キーワード検索、詳細画面、コードコピー、お気に入り登録と更新後の保持を確認しました。JavaScriptの構文・必須データ・ID重複・ローカル参照先も確認しています。スマートフォン実機、GitHubへの実アップロード、Roblox Studio内のサンプル実行は未確認です。
