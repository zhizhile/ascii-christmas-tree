# 🎄 红蝴蝶结 ASCII 圣诞树

**今年圣诞，送你一棵代码长出来的树。**

先是一枚红蝴蝶结，系在小小的树尖上。等一会儿，斜杠长成松针，金色的 `o` 绕成灯串，红色的 `@` 藏进枝叶里。树转过半圈，雪从眼前飘过，最后才轮到你想说的那句话。

**[打开圣诞树，等它亮起来 ↗](https://zhizhile.github.io/ascii-christmas-tree/)** · [让 Agent 做一棵](#让-agent-做一棵) · [下载源码 ZIP](https://github.com/zhizhile/ascii-christmas-tree/archive/refs/heads/main.zip)

<p align="center">
  <a href="https://zhizhile.github.io/ascii-christmas-tree/">
    <img src="docs/demo/christmas-tree.gif" width="330" alt="网页实录：树尖从开场就系着红蝴蝶结。字符松枝长高并旋转，灯串亮起，雪落在礼物旁；下半屏同步滚动绘图代码。">
  </a>
</p>

上半屏看树，下半屏看画出它的 JavaScript。点动图可以打开完整版，按「重播」就能从第一片雪重新看起。一个循环约 17 秒，静音，手机也能看。

## 把最后一句留给谁？

<p align="center"><img src="docs/demo/greetings.png" width="728" alt="同一棵树的两种实机效果：红蝴蝶结配「今年圣诞，想和你一起过。」，冰蓝蝴蝶结配「第一场雪，送给你。」"></p>

左边把圣诞树变成一封邀约，右边换了冰蓝色蝴蝶结，把初雪送给一个人。两张都是用这份代码实际画出来的。

打开 [christmas-tree.js](christmas-tree.js)，在顶部的 `settings` 里改这两行，刷新就能看到你的版本：

```js
greeting: '今年圣诞，想和你一起过。',
ribbon: '#ff414f',
```

想用右边的冰蓝色，就把 `ribbon` 换成 `'#9ecfff'`。`spinSeconds` 是转一圈用的秒数，取正数，调大转得更慢。`snowCount` 控制雪量。

## 让 Agent 做一棵

把下面这段复制给能读取 GitHub、操作本地文件的编程 Agent。引号里的话换成你自己的就好。

> 请读取 https://github.com/zhizhile/ascii-christmas-tree ，把项目复制到一个新的本地目录并运行。保留从第一帧出现的红蝴蝶结、立体旋转、飘雪和代码分屏。把树下最后出现的祝福改成「今年圣诞，想和你一起过。」完成后给我一个能打开的预览。

## 在自己电脑上打开

[下载 ZIP](https://github.com/zhizhile/ascii-christmas-tree/archive/refs/heads/main.zip)，解压后双击 `index.html`。`index.html` 和 `christmas-tree.js` 放在一起，断网也能看。

习惯用终端的话：

```sh
git clone https://github.com/zhizhile/ascii-christmas-tree.git
cd ascii-christmas-tree
python -m http.server 8000 --bind 127.0.0.1
```

然后打开 [localhost:8000](http://localhost:8000)。
