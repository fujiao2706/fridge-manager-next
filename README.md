# FridgeManager

冷蔵庫の食材とレシピをユーザーごとに管理する Web アプリです。食材の数量を記録し、レシピの材料から調理すると在庫を減らせます。

## 機能

- ユーザー登録とログイン（JWT、有効期限 7 日）
- 食材の追加、一覧、数量の増減、削除
- 同じ食材名が既にある場合は、追加時に数量を合算
- レシピの作成、一覧、詳細、削除
- レシピの材料で調理し、対応する食材の在庫を減らす

## 技術スタック

- Next.js 16（App Router）
- React 19
- TypeScript
- Tailwind CSS 4
- MongoDB / Mongoose
- 認証: bcrypt + JSON Web Token

## 必要環境

- Node.js 20 以上
- MongoDB（Atlas またはローカル）

## セットアップ

```bash
npm install
cp .env.example .env.local
```

`.env.local` を編集します。

| 変数          | 説明                                                         |
| ------------- | ------------------------------------------------------------ |
| `MONGODB_URI` | MongoDB の接続文字列。データベース名の例は `fridge-manager`  |
| `JWT_SECRET`  | JWT の署名に使う秘密鍵。本番では推測されない長い文字列にする |

開発サーバーを起動します。

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開きます。データベース接続は http://localhost:3000/api/health で確認できます。接続できていれば `{ "status": "ok", "db": "connected" }` が返ります。

## スクリプト

| コマンド        | 説明         |
| --------------- | ------------ |
| `npm run dev`   | 開発サーバー |
| `npm run build` | 本番ビルド   |
| `npm run start` | 本番サーバー |
| `npm run lint`  | ESLint       |

## 画面

| パス            | 内容                               |
| --------------- | ---------------------------------- |
| `/`             | トップ。ログインと新規登録への案内 |
| `/register`     | 新規登録                           |
| `/login`        | ログイン                           |
| `/foods`        | 食材一覧                           |
| `/foods/add`    | 食材の追加                         |
| `/recipes`      | レシピ一覧                         |
| `/recipes/add`  | レシピの追加                       |
| `/recipes/[id]` | レシピ詳細と調理                   |

`/foods` と `/recipes` 以下はログインが必要です。未ログイン、またはトークンが無効な場合は `/login` へ移動します。トークンはブラウザの `localStorage`（キー名 `token`）に保存し、API 呼び出し時に `Authorization: Bearer <token>` を付けます。

## API

認証が必要なエンドポイントは、上記の Bearer トークンがないと `401` を返します。食材とレシピは、トークンの `userId` に紐づくデータだけを返します。

| メソッド | パス                 | 認証 | 説明                                               |
| -------- | -------------------- | ---- | -------------------------------------------------- |
| `GET`    | `/api/health`        | 不要 | アプリとデータベースの接続確認                     |
| `POST`   | `/api/auth/register` | 不要 | ユーザー登録。`username`、`email`、`password`      |
| `POST`   | `/api/auth/login`    | 不要 | ログイン。`email`、`password`                      |
| `GET`    | `/api/foods`         | 必要 | 自分の食材一覧                                     |
| `POST`   | `/api/foods`         | 必要 | 食材の作成。`name`、`quantity`（1 以上）           |
| `PUT`    | `/api/foods/[id]`    | 必要 | 食材の名前または数量を更新                         |
| `DELETE` | `/api/foods/[id]`    | 必要 | 食材の削除                                         |
| `GET`    | `/api/recipes`       | 必要 | 自分のレシピ一覧                                   |
| `POST`   | `/api/recipes`       | 必要 | レシピの作成。`recipeName` と `ingredients`        |
| `GET`    | `/api/recipes/[id]`  | 必要 | レシピ 1 件                                        |
| `DELETE` | `/api/recipes/[id]`  | 必要 | レシピの削除                                       |
| `POST`   | `/api/cook`          | 必要 | 調理。`ingredients` の名前と一致する食材を減算する |

`ingredients` は `{ name: string, quantity: number }` の空でない配列です。`quantity` は 0 より大きい数値です。

登録とログインの成功時は、次の形でトークンとユーザーを返します。

```json
{
  "token": "<jwt>",
  "user": {
    "id": "<userId>",
    "username": "example",
    "email": "example@example.com"
  }
}
```

## ディレクトリ

```text
app/
  (auth)/            ログイン・新規登録
  (protected)/       認証が必要な画面
  api/               Route Handlers
components/          画面用のコンポーネント
hooks/               食材・レシピ・認証の取得
lib/
  auth/              JWT と withAuth
  db/                MongoDB 接続と Mongoose モデル
  api/client.ts      トークン付き fetch
types/               共有の型
```
