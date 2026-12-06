
# ゴルフスコア管理アプリ

## 概要
ゴルフのスコアを入力し、合計打数を計算するWebアプリです。
C言語とWebAssemblyを使用してスコアの集計を行います。

## 使用技術
- HTML
- CSS
- JavaScript
- C言語
- WebAssembly
- Emscripten
- Git / GitHub

## ファイル構成
- index.html：画面の構造
- style.css：画面のデザイン
- main.js：画面操作とWebAssemblyとの連携
- score.c：スコアの計算処理
- score.mjs：WebAssemblyの読み込みと初期化
- score.wasm：コンパイルされた計算処理

## 必要な環境
- Emscripten（再コンパイルする場合）
- Python 3
- Webブラウザ

## コンパイル方法

Emscriptenを有効化する。

```bash
source "$HOME/emsdk/emsdk_env.sh"
```

C言語をWebAssemblyに変換する。

```bash
emcc score.c -O2 --no-entry -o score.mjs -sMODULARIZE -sEXPORT_ES6 -sEXPORTED_FUNCTIONS='["_sum_scores","_malloc","_free"]' -sEXPORTED_RUNTIME_METHODS='["HEAP32"]'
```

## 起動方法

プロジェクトのフォルダで以下を実行する。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

ブラウザで以下のURLにアクセスする。

http://localhost:8000

## 開発状況
現在開発中です。

## 動作確認環境
- OS：macOS
- ブラウザ：Google Chrome
- Emscripten：7.0.1

## 動作確認結果
確認日：2026年12月6日

| テスト内容 | 期待する結果 | 結果 |
|---|---|---|
| 18ホールの入力欄 | 18個表示 | OK |
| 全ホール4打 | 合計72打 | OK |
| 1番ホールのみ5打 | 合計73打 | OK |
| 0打を入力 | エラー表示 | OK |

Linux環境での動作確認は今後実施予定です。

## HTTPサーバーが必要な理由

このアプリではESモジュールとWebAssemblyを使用しています。
HTMLを直接開くとfile://形式になり、ブラウザの
セキュリティ制限によってファイルの読み込みに
失敗する場合があります。

そのため、HTTPサーバーを起動して実行します。

