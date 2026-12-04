# にくねこ公式サイト｜アクセス解析の見方

1. [Cloudflare ダッシュボード](https://dash.cloudflare.com/)から **Web Analytics → nikuneko.com** を開く。完了した7日間を選び、直前の7日間と同じ基準時刻で比較する。日時の基準と告知・更新を記録する。
2. **Path** で `/`（トップ）、`/games/`（ゲーム一覧）、`/games/oniku-quiz/`（一般おにくクイズ）、`/blog/`、`/anime/`、`/gallery/`、`/shop/` を見る。ゲーム人気は個別のゲームパスの Page views を比べる。これはページが開かれた回数で、プレイ開始・完走ではない。
3. **Referer** で外部流入元を見る。判別できない流入を X や YouTube に割り当てない。YouTube紹介・ショップの Page views は、動画再生・外部リンクのクリック・購入ではない。
4. 新たに計測したページにはさかのぼったデータがない。すでに計測していたページと比較期間を混ぜず、告知・更新内容を添える。

| 期間 | Path / 流入元 | Page views | 前の7日 | 告知・更新メモ |
| --- | --- | ---: | ---: | --- |
| | /games/ | | | |
| | /games/oniku-quiz/ | | | |
| | /blog/ | | | |
| | /anime/ | | | |
| | /shop/ | | | |

## 計測の管理

- 同一サイト設定の既存 Web Analytics ビーコンを1ページにつき1つ。自動挿入へ切り替える際は手動タグとの重複を確認する。
- パズル広場はこのリポジトリで配信元ファイルを確認できず対象外。非公開試遊版、規約ページ、終了した応募ページも対象外。
- 通常の Web Analytics では UTM の内訳やゲーム開始・クリアなどの個別イベントは取れない。ページビュー同士の割り算を内部リンクの遷移率として使わない。
- 追加ページでは公開 HTML 内のタグ数、ブラウザでの読み込み、ダッシュボード反映を順に確認する。

[Cloudflare Web Analytics: フィルター項目](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/) · [よくある質問](https://developers.cloudflare.com/web-analytics/faq/)
