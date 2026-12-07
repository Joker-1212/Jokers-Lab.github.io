# Joker's Lab

数学与算法学习计划、公开笔记和矩阵乘法加速项目的个人主页。页面使用 Jekyll 与 Minima。

## 本地预览

安装 Ruby 和 Bundler 后，在仓库根目录运行以下命令。Windows 上使用带 Devkit 的 RubyInstaller，以便编译依赖。

```sh
bundle install
bundle exec jekyll serve
```

打开 <http://localhost:4000/Jokers-Lab.github.io/>。执行 `bundle exec jekyll build` 可生成静态站点。

## 发布

将站点文件连同作者修改过的 `math-algorithm-study-plan.html` 一起提交到 `main`。在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中选择 **Deploy from a branch → main → /(root)** 并保存。构建完成后，以 Pages 设置显示的地址为准。按当前仓库名，默认地址预计为 <https://joker-1212.github.io/Jokers-Lab.github.io/>。

原来在本地文件里记录过进度的读者，可先在原页面导出 JSON，再在上线后的学习计划里导入。浏览器会按站点分别保存进度。

## 日常维护

- 新增笔记：在 `_notes/` 新建带标题、日期、主题的 Markdown 文件。格式见 [AGENTS.md](AGENTS.md)。
- 接入矩阵乘法仓库：在 [项目配置](_data/matmul.yml) 填写公开仓库名，项目页会显示代码入口和最近提交。公开实验笔记可在 YAML 头部添加 `project: matmul`，项目页会自动列出这些笔记。
- 调整主题与导航：编辑 [_config.yml](_config.yml)。项目通用开发约定见 [AGENT.md](AGENT.md)。
