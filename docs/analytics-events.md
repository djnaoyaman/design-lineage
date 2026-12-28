# MINA 共通GA4
2026-12-28。G-H8FLV1B8H1 / GTM-5C8NB8QH。site_id=design_lineage、site_category=art_design、content_group=design_reference。
公開サイトマップの正規URLだけを許可し、明示同意後だけ1表示1 page_view。旧拒否設定は保持し、旧タグと旧送信は除去。広告利用なし。制作・自動検証・ネットワーク遮断環境・同意前・拒否・404は送信しない。
| イベント | 条件 | 許可パラメータ |
|---|---|---|
| select_content | 公開記事リンクの選択 | content_type=design_entry, item_id=公開slug |
| select_filter | 既定分類の変更 | filter_name, filter_value（固定公開カタログの値のみ） |
| compare_content | 異なる2記事の比較またはクレーの2作品比較ダイアログを実際に開く | content_type, compared_content_id, comparison_content_id, item_count=2 |
| share | 公開URLのコピー成功 | method=copy_link, content_type=design_page |

個人情報、検索語、自由入力、コピー文字列、URLクエリ、フラグメント、参照元を送らない。操作は計測失敗時も維持し、同じ表示で二重PVを発行しない。
追記事・通常更新でサイトマップを更新した後、`python scripts/mina_analytics.py` と `python scripts/mina_analytics.py --check` を実行する。生成元 `scripts/render-entries.py` は共通関数を使う。許可リストへの追加前は送信対象外。既存のサイトQAと隔離計測検証を通す。公開確認と一般読者実受信は別工程。
