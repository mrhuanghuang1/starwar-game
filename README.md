# 地球护卫队

[进入近地轨道](https://starwar.mrhuanghuang.top/) · 浏览器 WebGL 2 · 桌面键鼠 / 手机横屏触控

地球与弥罗星谈判破裂。驾驶应龙号驰援昆仑号，穿越敌阵，摧毁三处护盾节点，再攻击断环号。舰体耐久降至 10% 后，集中攻击反应堆。

两端都需要手动瞄准。主炮沿准星方向射击，蓄力技能以松开时的瞄准位置为准。自动突进只负责航行。敌机标记、主炮和电弧预警仍然有效。

双端默认应用「暗金 39」调色。首页背景、序章、实战和座舱共用 `Source/grade.js` 中的变换，字幕、仪表和触控按钮保留原色。序章结束后释放媒体画面的全尺寸缓冲，实战直接在原渲染步骤内完成调色。

## 操作

| 动作 | 桌面 | 手机 |
|---|---|---|
| 飞行 / 转向 | WASD / 鼠标 | 左摇杆 / 右侧滑动 |
| 加速 / 侧推 | Shift 配合方向键 | 摇杆推至外圈 |
| 手动瞄准射击 | 鼠标瞄准，按住左键连射 | 按住开火，滑动微调 |
| 闪跃 / 舰技 | 空格 / R 蓄力松开 | 按住对应技能，松开发动 |
| 升降 / 翻滚 | X C / Q E | 在升降键上竖滑 / 横滑 |
| 接近 / 返航 / 掉头 | T / B / V | 对应按钮 |
| 换舰 / 地图 | G / Tab | 换舰 / 点雷达 |
| 视角 | F / Z | 轻点或长按取景框 |
| 暂停 | Esc 或 P | 右上角暂停 |

## 全球竞速榜

- 首页和结算页自动展示前 30 名，滚动或滑动查看。通关玩家按最快用时排序，同分先达成者优先。用时不含序章、暂停和胜利动画。未通关玩家排在其后，按最远阶段、击破的节点数和敌舰受损程度排序。
- 首次出击可自定义昵称，留空使用随机代号。支持 1–12 位汉字、字母、数字、下划线或短横线。可重名。点榜单底部铅笔改名。昵称、用时或进度、记录时间、来源以及标记本人的短标识会公开，请勿填写个人信息。
- 身份保存在当前浏览器，无需登录。换设备或清除站点数据会产生新身份。沿用旧版浏览器标识，只读旧版存档。已上榜的旧成绩保留原时间。若本机有更快的旧成绩，可在昵称框勾选关联。每个身份可补录一次，显示补录时间。当前浏览器禁用存储时无法跨会话保存。
- `Leaderboard/` 单独构建为 `dist/ranks.js`，只监听战斗节点及菜单状态。战斗不会等待网络，服务失败时优先保存本机最佳成绩。调试回放不提交。静态文件由 Workers Assets 优先提供。
- `GET /api/ranks` 通过 `top_runs` 索引取前 30 名，边缘缓存 60 秒。`/profile` 处理个人记录、改名和旧成绩关联。`/start` 和 `/split` 签发分段凭证，首次进入战斗时异步记录参战。退出或战败后通过 `/progress` 更新最远进度，直接关闭浏览器时可能来不及上传。`/finish` 核对分段计时、节点与命中数据并保留最快成绩。客户端数据及补录采用基础校验，无法完全防伪。
- `0002_standings.sql` 从原 `records` 表复制已上榜成绩到 `standings`，保留原表不变。后续写入只使用新表。
- 生产库绑定为 `RECORDS`，签名密钥只在 Cloudflare 的 Worker Secret `RANK_KEY` 中配置。重新部署同一 Worker 时保留密钥。轮换会使进行中的签名失效。数据库变更用 `wrangler d1 migrations apply starwar-records --remote`，不在日常构建时重复执行。
- 本地可用 `node --test Tools/records.test.mjs` 检查存储与校验规则。另用 `wrangler d1 migrations apply starwar-records --local` 初始化模拟库，在忽略提交的 `.dev.vars` 中设置单独的随机 `RANK_KEY`（至少 32 字符），运行 `wrangler dev --local --port 8788` 和 `python Tools/ranks_browser.py`。仅回环地址使用模拟通关，设置公网 `SITE` 时仅读取榜单、检查界面并取消首次昵称输入。

## 构建和回归

- `dist/` 为公开静态目录。原有设备判断按需加载其中一个客户端。`Tools/v17.json` 保留初始校验值，`Tools/verify.mjs` 单独固定暗金版桌面包与页面校验值。调色前的双端版本见提交 `479dfd1`。
- `Mobile/` 只进入手机包。使用现有 `Source/` 的战斗、渲染、音效和关卡代码。构建时在手机包内接入独立触控和仪表，保留原准星、雷达、字幕和伤害特效。
- 运行 `npm ci`、`npm run build`。日常构建先校验发布文件，再构建手机包和独立排行榜。明确修改桌面端时另运行 `node Tools/desktop.mjs`，复核后固定桌面包的校验值。可用 `python -m http.server 8000 -d dist` 本地预览静态游戏。
- 运行 `python Tools/check.py` 需要 Chrome、Python Playwright 和 Pillow。可用 `SITE` 环境变量指定部署地址。若存在相邻目录 `../yinglong17/dist/`，还会单独关闭调色与桌面封存版做像素对比。测试仅跳转到短场景。
- 可用 `python Tools/check.py --direct` 在独立的测试浏览器里直连，不影响系统代理。桌面截图对比时先校验封面图片原始字节，再将两端图片完整交给浏览器解码，排除分块传输造成的色值舍入差异。
- Cloudflare Workers Builds 已连接 `mrhuanghuang1/starwar-game`。推送到 `main` 会执行 `npm run build` 和 `npx wrangler deploy`，仅发布 `dist/`。预览分支不自动部署。
- 发布前先在本机跑双端回归。线上回滚可在 Cloudflare 的 `starwar-game` 部署记录中恢复上一成功版本，再在 GitHub 撤销有问题的提交，防止下次构建重新引入。桌面 V17 原始发布文件另有离线归档。

地球、云层、夜景、星空及月球纹理源自 [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可转换格式并在游戏中实时着色。Three.js 许可见 `dist/index.html`。
