# Webプログラミング レポート課題（アニメ・ゲーム・映画管理システム）
このリポジトリには授業の演習ファイルも含まれます．
レポートの対象は，下の一覧のファイルです．
起動は `webpro_06` フォルダで行います．

## 1. 起動方法とURL
```bash
npm install
node report.js
```

- アニメ管理システム: http://localhost:8080/anime
- ゲーム管理システム: http://localhost:8080/game
- 映画管理システム: http://localhost:8080/movie

## 2. 仕様書一覧
- [利用者向け説明書（アニメ）](spec_user.md)
- [管理者向け仕様書](spec_admin.md)
- [開発者向け仕様書（アニメ）](spec.md)
- [開発者向け仕様書（ゲーム）](spec_game.md)
- [開発者向け仕様書（映画）](spec_movie.md)

## 3. 作成したプログラム・ファイル一覧

### サーバプログラム
- [report.js](report.js) : 3システム共通のExpressサーバ処理

### アニメ管理システム
- [views/anime.ejs](views/anime.ejs) : 一覧画面
- [views/anime_detail.ejs](views/anime_detail.ejs) : 詳細画面
- [views/anime_edit.ejs](views/anime_edit.ejs) : 編集画面
- [public/anime_new.html](public/anime_new.html) : 追加画面
- [public/images/sample1.svg](public/images/sample1.svg) : サンプル画像1
- [public/images/sample2.svg](public/images/sample2.svg) : サンプル画像2

### ゲーム管理システム
- [views/game.ejs](views/game.ejs) : 一覧画面
- [views/game_detail.ejs](views/game_detail.ejs) : 詳細画面
- [views/game_edit.ejs](views/game_edit.ejs) : 編集画面
- [public/game_new.html](public/game_new.html) : 追加画面

### 映画管理システム
- [views/movie.ejs](views/movie.ejs) : 一覧画面
- [views/movie_detail.ejs](views/movie_detail.ejs) : 詳細画面
- [views/movie_edit.ejs](views/movie_edit.ejs) : 編集画面
- [public/movie_new.html](public/movie_new.html) : 追加画面

### 共通スタイルシート
- [public/style.css](public/style.css) : 3システム共通のCSS
