# Circle M@ster Momoko

[プレイはこちらから](https://dobby233liu.github.io/Circle-Master-Momoko/)

![Screenshot](public/ScreenShot.png)

「トゲトゲなさんかくを、まあるくしてね。」

ブラウザで遊べる、きれいな円を描くミニゲームです。
桃子ちゃんのために、完璧な円を描いてプロデュース力を証明しましょう！

## 遊び方

- Open the [publicly hosted version](https://dobby233liu.github.io/Circle-Master-Momoko/).
- Or build the app:

    ```shell
    pnpm install
    pnpm build
    ```

- Host `dist/` with a HTTP server and visit the server with a browser.

Then:

1. マウスや指を使って、画面中央にできるだけきれいな円を描きます。
2. 描いた円の「真円度」が採点され、スコアに応じて桃子ちゃんから様々なコメントがもらえます。

## 技術スタック

- HTML5 / JavaScript (Canvas API)
- Tailwind CSS (~~CDN~~ Vite plugin)
- Font Awesome (CDN or local depending on environment)
- Claude (on Masaki Mori's side)
- i18next (CDN or local depending on environment)
- Vite

## 開発履歴

- 2026-01-18: プロジェクト作成、主要機能の実装
- 2026-01-20: Change page header (by Masaki Mori)
  - Up to this point a good chunk of the code (mainly the UI and drawing code)
    seems AI-generated
- 2026-01-29 to 01-30: Start fork; add i18n
  - Here DeepSeek was responsible for all the localized text, advice for setting
    up the localization keys for resultComment, and barely anything else (I think)
- 2026-01-30 to 02-01: Improved canvas drawing logic etc.
- 2026-02-22 to 23: Pointer support improvement; added favicon, Open Graph tags
    and manifest; started hosting this under my github.io domain
- 2026-02-24: Added building pipeline using Vite, modularize src
- 2026-03-07+15: Improve i18n system
- 2026-10: Upstream receives Mori Lab-related modifications, including SEO and an
  about dialog
- 2026-11-28+29: Manually merge sensible changes; rework `mlg-about`;
  update translations; change canonical URL
  - New localized strings were generated with DeepSeek and Google Translate (classic
    mode)
- 2026-12-11: Partially restyle about dialog, other cleanups

## ライセンス

[LICENSE](LICENSE) ファイルをご確認ください。

## 紹介ページ

- [制作物ページ（Mori Lab）](https://morilab-garage.com/projects/circle-master-momoko/)
- [開発ブログ記事（はてなブログ）](https://mementomori7272.hatenablog.com/entry/2026/01/19/175950)