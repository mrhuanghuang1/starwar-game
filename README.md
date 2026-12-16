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

## 构建和回归

- `dist/` 为公开静态目录。原有设备判断按需加载其中一个客户端。`Tools/v17.json` 保留初始校验值，`Tools/verify.mjs` 单独固定暗金版桌面包与页面校验值。调色前的双端版本见提交 `479dfd1`。
- `Mobile/` 只进入手机包。使用现有 `Source/` 的战斗、渲染、音效和关卡代码。构建时在手机包内接入独立触控和仪表，保留原准星、雷达、字幕和伤害特效。
- 运行 `npm ci`、`npm run build`。日常构建先校验发布文件，只写入手机专用路径。明确修改桌面端时另运行 `node Tools/desktop.mjs`，复核后固定桌面包的校验值。可用 `python -m http.server 8000 -d dist` 本地预览。
- 运行 `python Tools/check.py` 需要 Chrome、Python Playwright 和 Pillow。可用 `SITE` 环境变量指定部署地址。若存在相邻目录 `../yinglong17/dist/`，还会单独关闭调色与桌面封存版做像素对比。测试仅跳转到短场景。
- 可用 `python Tools/check.py --direct` 在独立的测试浏览器里直连，不影响系统代理。桌面截图对比时先校验封面图片原始字节，再将两端图片完整交给浏览器解码，排除分块传输造成的色值舍入差异。
- Cloudflare Workers Builds 已连接 `mrhuanghuang1/starwar-game`。推送到 `main` 会执行 `npm run build` 和 `npx wrangler deploy`，仅发布 `dist/`。预览分支不自动部署。
- 发布前先在本机跑双端回归。线上回滚可在 Cloudflare 的 `starwar-game` 部署记录中恢复上一成功版本，再在 GitHub 撤销有问题的提交，防止下次构建重新引入。桌面 V17 原始发布文件另有离线归档。

地球、云层、夜景、星空及月球纹理源自 [Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可转换格式并在游戏中实时着色。Three.js 许可见 `dist/index.html`。
