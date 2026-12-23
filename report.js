"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 登録済みの id の最大値 + 1 を返す（3システム共通）
function nextId( list ) {
  let max = 0;
  for( let item of list ) {
    if( item.id > max ) max = item.id;
  }
  return max + 1;
}

// id が一致する要素の位置を返す。なければ -1
function findIndexById( list, id ) {
  for( let i = 0; i < list.length; i++ ) {
    if( list[i].id === id ) return i;
  }
  return -1;
}

// ========== アニメ ==========
let anime = [
  { id: 1, title: "サンプルアニメ1", studio: "サンプル制作会社",
    genre: "ファンタジー", year: 2026, season: "秋",
    services: "サンプル配信A，サンプル配信B" },
  { id: 2, title: "サンプルアニメ2", studio: "サンプル制作会社",
    genre: "日常", year: 2026, season: "夏",
    services: "サンプル配信A" },
  { id: 3, title: "サンプルアニメ3", studio: "サンプル制作会社",
    genre: "SF", year: 2026, season: "春",
    services: "" },
  { id: 4, title: "サンプルアニメ4", studio: "サンプル制作会社",
    genre: "コメディ", year: 2025, season: "冬",
    services: "サンプル配信B" }
];

const animeImages = {
  "サンプルアニメ1": "sample1.svg",
  "サンプルアニメ2": "sample2.svg"
};

const seasonOrder = { "春": 0, "夏": 1, "秋": 2, "冬": 3 };

function findAnimeIndex( id ) {
  return findIndexById( anime, id );
}

// 放送年 → 春夏秋冬 → id の順（小さい順）
function sortAnime() {
  anime.sort( (a, b) => {
    if( a.year !== b.year ) return a.year - b.year;
    if( a.season !== b.season ) {
      return seasonOrder[ a.season ] - seasonOrder[ b.season ];
    }
    return a.id - b.id;
  });
}
sortAnime();

function isValidAnime( title, year, season ) {
  return title !== ''
    && Number.isInteger( year ) && year >= 1900 && year <= 2100
    && typeof seasonOrder[ season ] === 'number';
}

// フォームの入力を1件分のデータにまとめる
function readAnime( body ) {
  return {
    title: (body.title || '').trim(),
    studio: body.studio || '',
    genre: body.genre || '',
    year: Number( body.year ),
    season: body.season || '',
    services: body.services || ''
  };
}

const animeNotFound = 'そのアニメは見つかりません';
const animeBadInput =
  'アニメの名前、放送年、放送の期を正しく入力してください';

app.get("/anime", (req, res) => {
  res.render('anime', { data: anime });
});

app.get("/anime/create", (req, res) => {
  res.redirect('/public/anime_new.html');
});

app.post("/anime", (req, res) => {
  const input = readAnime( req.body );
  if( !isValidAnime( input.title, input.year, input.season ) ) {
    return res.status(400).send( animeBadInput );
  }
  input.id = nextId( anime );
  anime.push( input );
  sortAnime();
  res.redirect('/anime');
});

app.get("/anime/:id", (req, res) => {
  const i = findAnimeIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( animeNotFound );
  const data = anime[i];
  let image = '';
  if( typeof animeImages[ data.title ] === 'string' ) {
    image = animeImages[ data.title ];
  }
  res.render('anime_detail', { data: data, image: image });
});

app.get("/anime/delete/:id", (req, res) => {
  const i = findAnimeIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( animeNotFound );
  anime.splice( i, 1 );
  res.redirect('/anime');
});

app.get("/anime/edit/:id", (req, res) => {
  const i = findAnimeIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( animeNotFound );
  res.render('anime_edit', { data: anime[i] });
});

app.post("/anime/update/:id", (req, res) => {
  const i = findAnimeIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( animeNotFound );
  const input = readAnime( req.body );
  if( !isValidAnime( input.title, input.year, input.season ) ) {
    return res.status(400).send( animeBadInput );
  }
  input.id = anime[i].id;
  anime[i] = input;
  sortAnime();
  res.redirect('/anime');
});

// ========== ゲーム ==========
let game = [
  { id: 1, title: "サンプルゲーム1", platform: "サンプル機種A",
    genre: "アクション", hours: 120 },
  { id: 2, title: "サンプルゲーム2", platform: "サンプル機種A",
    genre: "シューティング", hours: 35.5 },
  { id: 3, title: "サンプルゲーム3", platform: "サンプル機種B",
    genre: "ロールプレイング", hours: 80 }
];

function findGameIndex( id ) {
  return findIndexById( game, id );
}

function isValidGame( title, hours ) {
  return title !== ''
    && Number.isFinite( hours ) && hours >= 0 && hours <= 100000;
}

function readGame( body ) {
  return {
    title: (body.title || '').trim(),
    platform: body.platform || '',
    genre: body.genre || '',
    hours: Number( body.hours )
  };
}

const gameNotFound = 'そのゲームは見つかりません';
const gameBadInput =
  'ゲームの名前と、遊んだ時間(0以上の数)を正しく入力してください';

app.get("/game", (req, res) => {
  res.render('game', { data: game });
});

app.get("/game/create", (req, res) => {
  res.redirect('/public/game_new.html');
});

app.post("/game", (req, res) => {
  const input = readGame( req.body );
  if( !isValidGame( input.title, input.hours ) ) {
    return res.status(400).send( gameBadInput );
  }
  input.id = nextId( game );
  game.push( input );
  res.redirect('/game');
});

app.get("/game/:id", (req, res) => {
  const i = findGameIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( gameNotFound );
  res.render('game_detail', { data: game[i] });
});

app.get("/game/delete/:id", (req, res) => {
  const i = findGameIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( gameNotFound );
  game.splice( i, 1 );
  res.redirect('/game');
});

app.get("/game/edit/:id", (req, res) => {
  const i = findGameIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( gameNotFound );
  res.render('game_edit', { data: game[i] });
});

app.post("/game/update/:id", (req, res) => {
  const i = findGameIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( gameNotFound );
  const input = readGame( req.body );
  if( !isValidGame( input.title, input.hours ) ) {
    return res.status(400).send( gameBadInput );
  }
  input.id = game[i].id;
  game[i] = input;
  res.redirect('/game');
});

// ========== 映画 ==========
let movie = [
  { id: 1, title: "サンプル映画1", director: "サンプル監督A",
    year: 2010, minutes: 125, genre: "SF" },
  { id: 2, title: "サンプル映画2", director: "サンプル監督B",
    year: 1999, minutes: 98, genre: "ドラマ" },
  { id: 3, title: "サンプル映画3", director: "サンプル監督A",
    year: 2018, minutes: 142, genre: "アニメ" }
];

// 公開年の古い順 → 同じ年は id の順
function sortMovie() {
  movie.sort( (a, b) => {
    if( a.year !== b.year ) return a.year - b.year;
    return a.id - b.id;
  });
}
sortMovie();

function findMovieIndex( id ) {
  return findIndexById( movie, id );
}

function isValidMovie( title, year, minutes ) {
  return title !== ''
    && Number.isInteger( year ) && year >= 1880 && year <= 2100
    && Number.isInteger( minutes )
    && minutes >= 1 && minutes <= 1000;
}

function readMovie( body ) {
  return {
    title: (body.title || '').trim(),
    director: body.director || '',
    year: Number( body.year ),
    minutes: Number( body.minutes ),
    genre: body.genre || ''
  };
}

const movieNotFound = 'その映画は見つかりません';
const movieBadInput =
  '映画のタイトル、公開年、上映時間(分)を正しく入力してください';

app.get("/movie", (req, res) => {
  res.render('movie', { data: movie });
});

app.get("/movie/create", (req, res) => {
  res.redirect('/public/movie_new.html');
});

app.post("/movie", (req, res) => {
  const input = readMovie( req.body );
  if( !isValidMovie( input.title, input.year, input.minutes ) ) {
    return res.status(400).send( movieBadInput );
  }
  input.id = nextId( movie );
  movie.push( input );
  sortMovie();
  res.redirect('/movie');
});

app.get("/movie/:id", (req, res) => {
  const i = findMovieIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( movieNotFound );
  res.render('movie_detail', { data: movie[i] });
});

app.get("/movie/delete/:id", (req, res) => {
  const i = findMovieIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( movieNotFound );
  movie.splice( i, 1 );
  res.redirect('/movie');
});

app.get("/movie/edit/:id", (req, res) => {
  const i = findMovieIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( movieNotFound );
  res.render('movie_edit', { data: movie[i] });
});

app.post("/movie/update/:id", (req, res) => {
  const i = findMovieIndex( Number( req.params.id ) );
  if( i === -1 ) return res.status(404).send( movieNotFound );
  const input = readMovie( req.body );
  if( !isValidMovie( input.title, input.year, input.minutes ) ) {
    return res.status(400).send( movieBadInput );
  }
  input.id = movie[i].id;
  movie[i] = input;
  sortMovie();
  res.redirect('/movie');
});

app.listen(8080, () =>
  console.log("Example app listening on port 8080!"));