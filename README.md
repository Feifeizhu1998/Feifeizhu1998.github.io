# Feifei Zhu — Personal Academic Homepage

中英双语个人学术主页（研究方向：**无人机检测与识别 · 电磁频谱感知与射频指纹识别**）。

- **远程 GitHub 仓库**：https://github.com/Feifeizhu1998/feifeiZhu.github.io
- **纯静态零构建架构**：无需安装 Node.js 或 Jekyll，直接双击 `index.html` 即可在本地浏览器预览，推送至 GitHub 后由 GitHub Pages 自动上线。

## 如何替换您的真实照片与履历

1. **更换人物照片**：将您的个人证件照/学术生活照命名为 **`profile.jpg`**，直接放入 [`assets/`](./assets/) 文件夹即可自动显示（建议正方形比例，如 `600x600` 像素）。
2. **更新全部文字与链接**：打开根目录下的 **[`data.js`](./data.js)**，直接修改以下字段（或在 Antigravity 对话框中直接把简历和照片发给助手自动替换）：
   - `profile`：中英文姓名、职称/在读学位、学校学院、个人简介、邮箱、Google Scholar / ORCID / GitHub / CV 链接
   - `advisor`：导师姓名、头衔、实验室名称、导师个人主页与课题组链接
   - `education`：本硕博学历背景时间轴
   - `researchAreas`：核心研究方向与关键词标签
   - `publications`：代表性论文、引用次数、DOI 链接、Google Scholar 引用链接、PDF、开源代码及一键复制的 `BibTeX`
   - `datasets` & `codeRepos`：开源电磁频谱数据集与 GitHub 代码仓库卡片
   - `achievements`：荣誉奖项、发明专利/软著、参与科研项目与审稿服务
3. **隐藏顶部示例提示条**：填完真实信息后，将 `data.js` 第 11 行的 `showTemplateBanner: true` 改为 `false`。

## 发布到 GitHub Pages

```powershell
cd E:\feifeiZhu.github.io
git add .
git commit -m "Update academic homepage"
git push -u origin main
```

推送后，进入 GitHub 仓库页面 **Settings → Pages**：
- 在 **Build and deployment → Source** 选择 `Deploy from a branch`，分支选 `main` / `/ (root)` 并保存。
- **访问地址小贴士**：
  - 当前仓库名为 `feifeiZhu.github.io`（账号名为 `Feifeizhu1998`），上线网址为：`https://feifeizhu1998.github.io/feifeiZhu.github.io/`
  - 如果您希望直接使用一级根域名 **`https://feifeizhu1998.github.io/`**，只需在 GitHub 仓库 **Settings → General → Repository name** 中把仓库名改为与用户名完全一致的 `Feifeizhu1998.github.io` 即可！本网页全部采用相对路径，两种域名下均可完美运行。
