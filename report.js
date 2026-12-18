"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== アニメ管理システム =====
let anime = [
  { id:1, title:"サンプルアニメ1", studio:"サンプル制作会社", genre:"ファンタジー", year:2026, season:"秋", services:"サンプル配信A，サンプル配信B" },
  { id:2, title:"サンプルアニメ2", studio:"サンプル制作会社", genre:"日常", year:2026, season:"夏", services:"サンプル配信A" },
  { id:3, title:"サンプルアニメ3", studio:"サンプル制作会社", genre:"SF", year:2026, season:"春", services:"" },
];

// アニメの名前と、画像ファイル(public/images の中)の対応表
// 対応表にない名前のアニメは、画像が「NO IMAGE」になる
const animeImages = {
  "サンプルアニメ1": "sample1.svg",
  "サンプルアニメ2": "sample2.svg",
};

// 一覧
app.get("/anime", (req, res) => {
  res.render('anime', { data: anime });
});

// 新規登録フォームの表示  ※ /anime/:number より先に書くこと
app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

// 新規登録の処理
app.post("/anime", (req, res) => {
  const title = req.body.title.trim();
  const year = Number( req.body.year );
  if( title === '' || Number.isNaN( year ) ) {
    res.status(400).send('アニメの名前と放送年を正しく入力してください');
    return;
  }
  // 登録済みのidの最大値 + 1 を新しいidとする(削除してもidが重複しない)
  let maxId = 0;
  for( const row of anime ) {
    if( row.id > maxId ) maxId = row.id;
  }
  anime.push( {
    id: maxId + 1,
    title: title,
    studio: req.body.studio,
    genre: req.body.genre,
    year: year,
    season: req.body.season,
    services: req.body.services
  } );
  res.redirect('/anime');
});

// 詳細表示
app.get("/anime/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !Number.isInteger( number ) || number < 0 || number >= anime.length ) {
    res.status(404).send('そのアニメは見つかりません');
    return;
  }
  const data = anime[ number ];
  // 対応表に、この名前の画像があれば、そのファイル名を使う(なければ空)
  let image = '';
  if( typeof animeImages[ data.title ] === 'string' ) {
    image = animeImages[ data.title ];
  }
  res.render('anime_detail', { id: number, data: data, image: image });
});

// 削除
app.get("/anime/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !Number.isInteger( number ) || number < 0 || number >= anime.length ) {
    res.status(404).send('そのアニメは見つかりません');
    return;
  }
  anime.splice( number, 1 );
  res.redirect('/anime');
});

// 編集フォームの表示
app.get("/anime/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !Number.isInteger( number ) || number < 0 || number >= anime.length ) {
    res.status(404).send('そのアニメは見つかりません');
    return;
  }
  res.render('anime_edit', { id: number, data: anime[ number ] });
});

// 更新の処理
app.post("/anime/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( !Number.isInteger( number ) || number < 0 || number >= anime.length ) {
    res.status(404).send('そのアニメは見つかりません');
    return;
  }
  const title = req.body.title.trim();
  const year = Number( req.body.year );
  if( title === '' || Number.isNaN( year ) ) {
    res.status(400).send('アニメの名前と放送年を正しく入力してください');
    return;
  }
  anime[ number ].title = title;
  anime[ number ].studio = req.body.studio;
  anime[ number ].genre = req.body.genre;
  anime[ number ].year = year;
  anime[ number ].season = req.body.season;
  anime[ number ].services = req.body.services;
  res.redirect('/anime');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));