# 用 Android 手機＋免費 Gemini 做 App：聚餐分帳、接珍珠小遊戲

> Two small web apps built entirely by prompting the free Gemini app (Canvas) on Android. Includes every prompt, real screenshots, the failures, and an automated test.

不用電腦、不用會寫程式。在 Gemini App 的 Canvas 打一段話，就能做出自己的小 App。這裡放成品、8 段提示詞、截圖和測試結果。

**直接打開來用（手機、電腦都可以）：<https://emilyduet.github.io/android-gemini-canvas-apps/>**

| 聚餐分帳 | 接珍珠 |
|---|---|
| ![聚餐分帳 App](screenshots/04-fixed-overflow.jpg) | ![接珍珠小遊戲](screenshots/11-game.jpg) |
| 勾選誰有吃，自動算每個人付多少，含一成服務費 | 手指左右拖，接珍珠加分、接到冰塊扣命 |
| [打開](https://emilyduet.github.io/android-gemini-canvas-apps/split-bill.html) | [開始玩](https://emilyduet.github.io/android-gemini-canvas-apps/catch-boba.html) |

兩個都是單一 HTML 檔，不連外部網址，資料只存在你自己的瀏覽器裡。

## 3 步驟自己做一個

1. 打開 Gemini App，點「＋」→「Canvas」。
2. 貼上 [PROMPTS.md](PROMPTS.md) 裡的提示詞，改成你要的功能，送出。
3. 做好按「開啟」，**真的用一遍**。哪裡怪就直接說，它會改。

| 選 Canvas | 貼提示詞 | 第一版 |
|---|---|---|
| ![選 Canvas](screenshots/01-canvas-menu.jpg) | ![貼提示詞](screenshots/02-prompt.jpg) | ![第一版](screenshots/03-first-version.jpg) |

想存成檔案：右上角「⋯」→「匯出」→「下載程式碼」。

## 我們的測試結果

測試日期 2026-12-22，Android 15 模擬器，Gemini App 1.0.411，免費帳號，模型選「自動」。每段提示詞只跑一次，你跑出來的樣子會不一樣。

| 項目 | 結果 |
|---|---|
| 提示詞 | 分帳 6 段、遊戲 2 段，共 8 段 |
| 每次生成 | 15～50 秒 |
| 免費額度 | 第 6 段之後，5 小時額度顯示 46%；8 段做完顯示 78%，每週額度 5% |
| 隨機分帳 200 次 | 每個人加起來都等於總金額 |
| 有一道菜沒人勾選，200 次 | 修正前 200 次全錯，修正後 0 次錯 |
| 斷網、360 寬手機 | 都能用，沒有超出畫面 |

額度頁是整個帳號的數字，開始前沒有先記錄，所以只能當參考。最後兩段要求輸出完整檔案，用量明顯比較多。

測試程式在 [tests/test_apps.js](tests/test_apps.js)，輸出在 [tests/result.txt](tests/result.txt)。

## 踩到的坑

1. **輸入框超出畫面。** 第一版的「金額」欄被切掉。截圖看到什麼就照實說，一次修好。
2. **鍵盤一跳出來，就看不到自己打的字。** 只看預覽不會發現，要真的打字。
3. **Gemini 說「功能完全不變」，結果整個 App 只剩一個開關。** 它省略了沒改的程式碼，留下 `existing code` 佔位文字。解法：「⋯」→「復原」回上一版，再要求「輸出完整的 HTML 檔，不要省略」。壞掉的版本留在 [versions/split-bill-broken.html](versions/split-bill-broken.html)。
4. **算錢有 bug。** 一道菜沒人勾選時，總金額 2,024，三個人加起來只有 707。Gemini 一開始說「絕對等於總金額」，所以跟錢有關的一定要自己驗算。
5. **下載的檔案不要用「HTML 檢視器」開。** 畫面會出來，但按鈕沒反應。請選瀏覽器。
6. **離線版換版之後，之前加的菜不見了。** 重要資料不要只放在這裡。

| 只剩一個開關 | 用「復原」救回來 | 加總不對 | 修好了 |
|---|---|---|---|
| ![壞掉](screenshots/07-broken.jpg) | ![復原](screenshots/08-undo.jpg) | ![加總不對](screenshots/09-sum-bug.jpg) | ![修好](screenshots/10-sum-fixed.jpg) |

## 影片

- 完整教學（5 分鐘，2026-12-24 15:00 公開）：<https://youtu.be/IWZBKyWO7CI>
- 40 秒版（2026-12-24 17:00 公開）：<https://youtube.com/shorts/oXv6sAH70CA>
- EmilyDuet 頻道：<https://www.youtube.com/channel/UC3T-DiCgDp4_JdcTGE6ZIFQ>

## 授權

[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hant)：可以分享和修改，請標示 EmilyDuet 並附上本專案連結，不可以商業使用。

程式碼由 Gemini 產生，我們測試並要求修正。公開版多加了 EmilyDuet 署名，沒加署名的原檔在 [versions](versions)。Gemini、Android 是 Google 的商標，本專案與 Google 無關。
