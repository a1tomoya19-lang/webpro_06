# ページ遷移図(CRUD)

## 京葉線データベースアプリ(keiyo2)

```mermaid
flowchart TD
    start(( )) --> list
    list["一覧<br/>GET /keiyo2"]
    detail["詳細表示<br/>GET /keiyo2/番号"]
    new["新規登録フォーム<br/>GET /keiyo2/create<br/>(→ /public/keiyo2_new.html)"]
    create["新規登録処理<br/>POST /keiyo2"]
    edit["編集フォーム<br/>GET /keiyo2/edit/番号"]
    update["更新処理<br/>POST /keiyo2/update/番号"]
    delete["削除処理<br/>GET /keiyo2/delete/番号"]
    list -->|駅名をクリック| detail
    list -->|追加| new
    new -->|登録ボタン| create
    create -->|完了:リダイレクト| list
    detail -->|編集| edit
    edit -->|登録ボタン| update
    update -->|完了:リダイレクト| list
    detail -->|削除| delete
    delete -->|完了:リダイレクト| list
    detail -->|一覧に戻る| list
```
