# COMM 沟通训练场

五个真实沟通场景的选句游戏：说服上下位 / 拒绝不伤面子 / 饭局避坑 / 电梯闲聊 / 送礼说话。每题 17 秒，3 选 1，判据来源与证据等级（A/B/D）随反馈显示。

- **零依赖单文件**：`game.html`（65KB，内联 CSS + 背景图），双击即玩，存档在 localStorage。
- **落地页**：`index.html`（GitHub Pages 直出），`#play` 内嵌游戏本体，可作可玩广告 CTA 落点。

## 权利链（provenance）
- 游戏引擎/宿主接线/渠道适配结构 **100% 复刻** [nexu-io/opengame](https://github.com/nexu-io/opengame) `daily-meme-quiz`（Apache-2.0, © OpenDesign）——见 `game.html` 内注释与本地 `skills/books/沟通训练场/provenance.json`（逐文件 origin/license/sha256）。
- 内容层（五场景 15 题 × 选项 × 判据）原创；判据来源壳标注证据等级，D 级已声明局限。

## 可玩广告包
本地 `publish/build.js` 一条命令出 11 网络包（规格抄 opengame PLAYABLE_NETWORK_SPECS）：
`LANDING_URL=https://kenxue2012-max.github.io/comm-arena/ node publish/build.js`
