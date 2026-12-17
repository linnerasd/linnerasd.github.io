(function () {
  // ============ 配置区域 ============
  const profile = {
    name: 'Linnerasd',
    username: 'Linnerasd',
    eyebrow: "HELLO, I'M",
    bio: '全栈开发者 · 热爱开源 · 持续摆烂。专注 Java。',
    avatarUrl: 'img/frog.png',
    // 精选项目从 GitHub 动态获取；显示星标最多的前 featuredRepoCount 个公开仓库（排除 fork 和归档）
    githubUsername: 'Linnerasd',
    featuredRepoCount: 3,
    // 依次尝试的 GitHub API 地址（直连失败时自动走镜像代理）
    githubApiBases: [
      'https://api.github.com',
      'https://gh-proxy.com/https://api.github.com'
    ],
    social: {
      github: { url: 'https://github.com/linnerasd', handle: 'linnerasd' },
      email: { url: 'mailto:linner4082@gmail.com', handle: 'linner4082@gmail.com' }
    }
  };

  const skills = [
    'Java', 'Python', 'HTML/CSS', 'JavaScript', 'Docker', 'Git', 'Redis', 'MongoDB', 'PostgreSQL'
  ];

  const tools = [
    { name: 'IntelliJ IDEA', desc: 'Java 主力 IDE', icon: 'fas fa-code' },
    { name: 'VS Code', desc: '前端与脚本开发', icon: 'fas fa-code' },
    { name: 'Git', desc: '版本控制', icon: 'fab fa-git-alt' },
    { name: 'Docker', desc: '容器化部署', icon: 'fab fa-docker' },
    { name: 'Maven', desc: 'Java 项目构建', icon: 'fas fa-cubes' },
    { name: 'Postman', desc: '接口调试', icon: 'fas fa-paper-plane' },
    { name: 'MySQL', desc: '关系型数据库', icon: 'fas fa-database' },
    { name: 'Redis', desc: '缓存与数据存储', icon: 'fas fa-bolt' }
  ];

  // ============ 辅助 ============
  const LANG_COLORS = {
    'JavaScript': '#f1e05a',
    'TypeScript': '#3178c6',
    'Python': '#3572A5',
    'Java': '#b07219',
    'HTML': '#e34c26',
    'CSS': '#563d7c',
    'SCSS': '#c6538c',
    'Vue': '#41b883',
    'React': '#61dafb',
    'PHP': '#4F5D95',
    'Go': '#00ADD8',
    'Rust': '#dea584',
    'C': '#555555',
    'C++': '#f34b7d',
    'C#': '#178600',
    'Shell': '#89e051',
    'Kotlin': '#A97BFF',
    'Swift': '#F05138',
    'Dockerfile': '#384d54'
  };

  const colorFor = (lang) => LANG_COLORS[lang] || '#8b949e';

  const escapeHtml = (str) => String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  // ============ 渲染基础资料 ============
  document.getElementById('name').textContent = profile.name;
  document.getElementById('eyebrow').textContent = profile.eyebrow;
  document.getElementById('username').textContent = `@${profile.username}`;
  document.getElementById('bio').textContent = profile.bio;
  document.getElementById('footer-name').textContent = profile.name;

  const avatar = document.getElementById('avatar');
  avatar.src = profile.avatarUrl;
  avatar.alt = `${profile.name} 的头像`;

  const ghBtn = document.getElementById('github-link');
  ghBtn.href = profile.social.github.url;

  const mailBtn = document.getElementById('email-link');
  mailBtn.href = profile.social.email.url;

  const moreReposLink = document.getElementById('more-repos-link');
  moreReposLink.href = profile.social.github.url;
  moreReposLink.setAttribute('title', `查看 ${profile.githubUsername} 的全部 GitHub 仓库`);

  // ============ 渲染统计 ============
  const reposStatEl = document.getElementById('stat-repos');
  const starsStatEl = document.getElementById('stat-stars');
  const yearsStatEl = document.getElementById('stat-years');
  reposStatEl.textContent = '—';
  starsStatEl.textContent = '—';
  yearsStatEl.textContent = '—';
  document.getElementById('stat-skills').textContent = skills.length;

  // ============ 渲染技能 ============
  const skillsEl = document.getElementById('skills-list');
  skillsEl.innerHTML = skills
    .map(s => `<span class="skill">${s}</span>`)
    .join('');

  // ============ 渲染仓库 ============
  const reposEl = document.getElementById('repo-grid');
  const langStatsEl = document.getElementById('lang-stats');

  const renderLangStats = (repos) => {
    const counts = {};
    let total = 0;
    repos.forEach(r => {
      const lang = r.language;
      if (!lang) return;
      counts[lang] = (counts[lang] || 0) + 1;
      total += 1;
    });
    const entries = Object.entries(counts)
      .sort((a, b) => b[1] - a[1]);
    if (!entries.length) {
      langStatsEl.innerHTML = '<p class="repo-state">暂无可统计的语言数据。</p>';
      return;
    }

    const bar = entries.map(([lang, count]) => {
      const pct = (count / total) * 100;
      return `<span class="lang-bar-seg" style="width:${pct.toFixed(2)}%;background:${colorFor(lang)}" title="${escapeHtml(lang)} ${pct.toFixed(1)}%"></span>`;
    }).join('');

    const legend = entries.map(([lang, count]) => {
      const pct = (count / total) * 100;
      return `
        <div class="lang-item">
          <span class="lang-item-name">
            <i class="lang-dot" style="background:${colorFor(lang)}"></i>${escapeHtml(lang)}
          </span>
          <span class="lang-item-value">${count} 个仓库 · ${pct.toFixed(1)}%</span>
        </div>
      `;
    }).join('');

    langStatsEl.innerHTML = `
      <div class="lang-bar" role="img" aria-label="语言分布">${bar}</div>
      <div class="lang-legend">${legend}</div>
      <p class="lang-note">按公开仓库的主语言统计，共 ${total} 个仓库</p>
    `;
  };

  const renderRepos = (repos) => {
    if (!repos.length) {
      reposEl.innerHTML = '<p class="repo-state">暂时没有公开仓库。</p>';
      return;
    }
    reposEl.innerHTML = repos.map(repo => `
      <a class="repo" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
        <div class="repo-head">
          <i class="fas fa-book repo-icon"></i>
          <span class="repo-name">${escapeHtml(repo.name)}</span>
        </div>
        <p class="repo-desc">${escapeHtml(repo.description || '暂无描述')}</p>
        <div class="repo-meta">
          <span>
            <i class="lang-dot" style="background:${colorFor(repo.language)}"></i>
            ${escapeHtml(repo.language || 'Other')}
          </span>
          <span><i class="fas fa-star"></i>${repo.stargazers_count || 0}</span>
          <span><i class="fas fa-code-branch"></i>${repo.forks_count || 0}</span>
        </div>
      </a>
    `).join('');
  };

  const loadGitHubData = async () => {
    reposEl.innerHTML = '<p class="repo-state">正在从 GitHub 加载项目…</p>';
    const user = encodeURIComponent(profile.githubUsername);
    const headers = { Accept: 'application/vnd.github+json' };

    const fetchJson = async (url) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        const res = await fetch(url, { headers, signal: controller.signal });
        if (!res.ok) {
          throw new Error(`${url} 返回 HTTP ${res.status}`);
        }
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
    };

    let userInfo = null;
    let allRepos = null;
    let lastError = null;
    for (const base of profile.githubApiBases) {
      try {
        const [info, repos] = await Promise.all([
          fetchJson(`${base}/users/${user}`),
          fetchJson(`${base}/users/${user}/repos?per_page=100&sort=updated`)
        ]);
        if (!Array.isArray(repos)) {
          throw new Error(`${base} 返回的数据格式异常`);
        }
        userInfo = info;
        allRepos = repos;
        break;
      } catch (err) {
        lastError = err;
        console.warn(`GitHub API 源 ${base} 不可用：`, err);
      }
    }

    try {
      if (!allRepos) {
        throw lastError || new Error('所有 GitHub API 源均不可用');
      }

      // 按 GitHub 账号创建时间计算已注册的完整年数
      const createdAt = new Date(userInfo.created_at);
      if (!isNaN(createdAt)) {
        const now = new Date();
        let years = now.getFullYear() - createdAt.getFullYear();
        const beforeAnniversary =
          now.getMonth() < createdAt.getMonth() ||
          (now.getMonth() === createdAt.getMonth() && now.getDate() < createdAt.getDate());
        if (beforeAnniversary) years -= 1;
        yearsStatEl.textContent = Math.max(0, years);
      }

      const repos = allRepos
        .filter(r => !r.fork && !r.archived)
        .sort((a, b) => {
          const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
          if (starDiff !== 0) return starDiff;
          return new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0);
        })
        .slice(0, profile.featuredRepoCount);

      reposStatEl.textContent = allRepos.length;
      starsStatEl.textContent = allRepos.reduce(
        (sum, r) => sum + (r.stargazers_count || 0), 0
      );
      renderLangStats(allRepos);
      renderRepos(repos);
    } catch (err) {
      console.error('加载 GitHub 数据失败：', err);
      langStatsEl.innerHTML = '<p class="repo-state">语言数据加载失败，请稍后刷新重试。</p>';
      reposEl.innerHTML =
        '<p class="repo-state">项目加载失败，请稍后刷新重试。' +
        `<span class="repo-error">（${escapeHtml(err.message || '网络异常')}）</span>` +
        `<a href="${escapeHtml(profile.social.github.url)}" target="_blank" rel="noopener noreferrer">前往 GitHub 查看</a></p>`;
    }
  };

  loadGitHubData();

  // ============ 本地时间 ============
  const clockTimeEl = document.getElementById('clock-time');
  const clockDateEl = document.getElementById('clock-date');
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const updateClock = () => {
    const now = new Date();
    clockTimeEl.textContent = now.toLocaleTimeString('zh-CN', { hour12: false });
    clockDateEl.textContent =
      `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 ${weekdays[now.getDay()]}`;
  };
  updateClock();
  setInterval(updateClock, 1000);

  // ============ 渲染常用工具 ============
  const toolsEl = document.getElementById('tools-list');
  toolsEl.innerHTML = tools.map(tool => `
    <div class="tool">
      <i class="${tool.icon} tool-icon"></i>
      <div class="tool-text">
        <span class="tool-name">${escapeHtml(tool.name)}</span>
        <span class="tool-desc">${escapeHtml(tool.desc)}</span>
      </div>
    </div>
  `).join('');

  // ============ 主题切换 ============
  const themeToggle = document.getElementById('theme-toggle');
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    themeToggle.setAttribute('title', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
  };
  applyTheme(document.documentElement.dataset.theme || 'light');
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* 忽略隐私模式下的存储错误 */ }
  });

  // ============ 渲染社交 ============
  const socialIcons = {
    github: 'fab fa-github',
    twitter: 'fab fa-twitter',
    linkedin: 'fab fa-linkedin-in',
    email: 'fas fa-envelope'
  };

  const socialLabels = {
    github: 'GitHub',
    twitter: 'Twitter',
    linkedin: 'LinkedIn',
    email: 'Email'
  };

  const socialsEl = document.getElementById('social-list');
  socialsEl.innerHTML = Object.entries(profile.social)
    .map(([key, data]) => `
      <a class="social" href="${data.url}" target="_blank" rel="noopener noreferrer">
        <i class="${socialIcons[key] || 'fas fa-link'}"></i>
        <span class="social-text">
          <span class="social-label">${socialLabels[key] || key}</span>
          <span class="social-handle">${data.handle}</span>
        </span>
      </a>
    `)
    .join('');

  // ============ 年份 ============
  document.getElementById('current-year').textContent = new Date().getFullYear();
})();
