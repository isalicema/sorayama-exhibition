# 空山基｜金属有欲望吗？

同一位画家，为什么会画出性感机器人，又参与设计让人牵挂的索尼机器犬？这场独立中文线上展览从上海街头的一尊雕塑出发，沿着一道反光，回到空山基的画纸、广告与工作室。

**[进入展览](https://isalicema.github.io/sorayama-exhibition/)**　·　[文字导览与图版索引](GUIDE.md)　·　[策展人手记](https://isalicema.github.io/sorayama-exhibition/#note)　·　[来源与许可](CREDITS.md)

展览含成人艺术题材。可以静音入场，也可以戴上耳机，听一首随浏览循环的八分钟器乐曲。

[![空山基线上展览封面，深圳街头的银色雕塑与朱红圆盘](public/share.png)](https://isalicema.github.io/sorayama-exhibition/)

封面选取空山基《时空旅行者走姿》的局部。摄影 GAFLWING 218 lNANGM，CC0。[摄影原页与使用说明](CREDITS.md#站内摄影)

## 从哪里开始

| 想了解什么 | 建议路线 |
| --- | --- |
| 他怎么画出金属的光泽？ | 在[第三厅](https://isalicema.github.io/sorayama-exhibition/#surface)切换磨砂、塑料和镜面，移动光源，再看画里的白线。 |
| 机器怎样成了伙伴？ | 从[三得利广告](https://isalicema.github.io/sorayama-exhibition/#work/suntory)走到[第五厅](https://isalicema.github.io/sorayama-exhibition/#aibo)，对照 AIBO 的草绘、结构和关节。 |
| 一张插画能变得多大？ | 读[Dior 东京秀场](https://isalicema.github.io/sorayama-exhibition/#work/dior)，在[第六厅](https://isalicema.github.io/sorayama-exhibition/#scale)按出版、展览与设计筛选年表。 |
| 谁在凝视谁？ | 在[第七厅](https://isalicema.github.io/sorayama-exhibition/#gaze)切换艺术家、评论者与策展人的视角，再读[手记](https://isalicema.github.io/sorayama-exhibition/#note)。 |

七个展厅共 24 篇作品细读。展厅中的照片可放大，触屏可双指缩放。按左右方向键切换条目，按 Esc 返回。目录可以复制当前展厅链接，细读底部可以复制单件作品链接。分享链接仍会先显示入场提示。

24 篇细读都有配图，共 12 张站内照片和 34 张原站图版。打开作品即可看图，点缩略图或在手机上横滑换图。试试在[《Just Push Play》](https://isalicema.github.io/sorayama-exhibition/#work/just-push-play)里来回翻看唱片封面与原画，找找裙摆翻向了哪一边。

图下的署名链接到出处。标有「对照图」的画面用来比较姿态、年代和材质。各篇还保留了 56 条看图线索，方便查阅原作、其他版本和角度，其中部分与展内图版对应。展末的[声音档案](https://isalicema.github.io/sorayama-exhibition/#colophon)附访谈来源与原片时间。

## 在自己的电脑上运行

使用 Node.js 24 和 npm。克隆后在项目根目录执行以下命令。

```sh
npm ci
npm run build
npm run preview
```

打开 [本机预览](http://127.0.0.1:4192/)。开发时运行 `npm run dev`。字体、站内照片与配乐随项目提供。

只有打开对应细读时，浏览器才会向原站或其图片服务请求该篇的外部图版。请求不附带浏览页面地址，原站会收到 IP 地址。若图片加载失败，可在展内重试或点「原出处看图」。图版文件留在原站，使用范围见[逐图署名](CREDITS.md#原站图版)。

## 研究代码

- [展厅](src/rooms.ts)、[作品与年表](src/works.ts)、[参考资料](src/references.ts)记录策展内容。[站内摄影](src/images.ts)、[细读中的原站图版](src/previews.ts)和[看图线索](src/atlas.ts)分别管理。
- [导览主程序](src/main.tsx)以 URL 片段定位各厅并管理阅读位置。[图版阅读器](src/Viewer.tsx)处理缩放、手势与出处，[光学实验](src/Model.tsx)使用 Three.js。
- [播放器](src/audio.ts)使用 Web Audio API 在相邻片段间交叠声音。音乐时钟独立于展厅。页面切到后台时暂停，回来后延续进度。
- [配乐脚本](scripts/chrome.py)展示器乐编排与效果处理，[编码脚本](scripts/encode.py)生成带首尾余量的分片。运行网站不需要制作音乐。自行实验需要 NumPy、SciPy、SoundFile、FFmpeg 及 [FreePats FSBS Clean Electric Guitar](https://freepats.zenvoid.org/ElectricGuitar/clean-electric-guitar.html) 的 bridge small SFZ/FLAC 音色包。将音色包解压到 `.local/` 下，保持原目录名。修改配乐请在独立副本中进行，编码会改写站内分片。

## 修改、验证与 Pages

修改图文数据后，运行 `npm run guide` 同步文字导览与署名。新增标题汉字时，安装 Python 的 fonttools 和 brotli 后运行 `python3 scripts/fonts.py` 更新中文字体子集。替换媒体前，请先核实传播许可并更新来源、署名和 [SHA-256 清单](scripts/media-sha256.json)。

`npm run build` 先校验类型，再生成并检查 `dist/`。已有构建可用 `npm test` 复核资源完整性、图文对应、站内路径、结构化数据和阅读手册。主分支保存源码，GitHub Pages 从 `gh-pages` 分支根目录提供构建结果。部署时只发布经检查的 `dist/` 内容，保留 `.nojekyll`。

在自己的仓库复用时，请修改 `package.json` 的主页与仓库地址、页面分享元数据、站内 GitHub 链接和说明文档，重新生成导览。静态资源采用相对路径。

## 使用范围

本项目独立编写的程序代码采用 [MIT 许可](LICENSE)。展览文字、手记、音乐、摄影、字体、所涉作品及品牌另有使用范围，详见[署名与许可说明](CREDITS.md)。本展与艺术家、品牌及展出机构无隶属关系。
