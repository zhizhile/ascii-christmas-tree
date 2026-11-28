# 红蝴蝶结 ASCII 圣诞树 🎄

[点开看动画](https://zhizhile.github.io/ascii-christmas-tree/)

一棵由字符画出来的立体圣诞树。红蝴蝶结从第一帧就系在树尖上，陪着树长高。灯串沿着树身亮起，雪花经过镜头，树下逐字出现祝福。下方展示正在运行的绘图函数。动画约 17 秒，自动循环，默认静音。

## 交给你的 Agent

复制下面这段到能读取 GitHub 并操作文件的编程 Agent：

> 请读取 https://github.com/zhizhile/ascii-christmas-tree ，把这个项目复制到新的本地目录。打开 index.html 预览动画，然后把结尾祝福改成「今年圣诞，想和你一起过。」保留第一帧的红蝴蝶结、树的立体旋转、飘雪和代码分屏。完成后给我能打开的预览。

## 自己运行

在 GitHub 选择 **Code → Download ZIP**，解压后双击 `index.html`。`christmas-tree.js` 需要与它放在同一目录。整个页面可以离线运行。

也可以用 Git：

```sh
git clone https://github.com/zhizhile/ascii-christmas-tree.git
cd ascii-christmas-tree
```

打开 `index.html`。若 Agent 需要一个本地预览地址，可以在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1`，再访问 `http://127.0.0.1:8000`。

## 改成你的版本

`christmas-tree.js` 顶部的 `settings` 控制祝福语（`greeting`）、蝴蝶结颜色（`ribbon`）、转一圈的秒数（`spinSeconds`，取正数）和雪量（`snowCount`）。编辑后刷新页面即可。网页使用 Canvas 实时绘制，所有字符、树枝和灯饰都由本仓库代码生成。
