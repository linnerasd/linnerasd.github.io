(function () {
  // ============ 配置区域 ============
  const profile = {
    name: 'Linnerasd',
    username: 'Linnerasd',
    eyebrow: "HELLO, I'M",
    bio: '全栈开发者 · 热爱开源 · 持续摆烂。专注 Java。',
    avatarUrl: 'img/frog.png',
    yearsCoding: 5,
    social: {
      github: { url: 'https://github.com/linnerasd', handle: 'linnerasd' },
      email: { url: 'mailto:linner4082@gmail.com', handle: 'linner4082@gmail.com' }
    }
  };

  const skills = [
    'Java', 'Python', 'HTML/CSS', 'JavaScript', 'Docker', 'Git', 'Redis', 'MongoDB', 'PostgreSQL'
  ];

  const repos = [
    {
      name: 'awesome-project',
      description: '一个很棒的 UI 组件库，支持深色模式与无障碍访问。',
      language: 'TypeScript',
      stars: 142,
      forks: 23,
      url: '#'
    },
    {
      name: 'node-api-starter',
      description: '基于 Express 和 MongoDB 的 RESTful API 脚手架。',
      language: 'JavaScript',
      stars: 89,
      forks: 12,
      url: '#'
    },
    {
      name: 'react-dashboard',
      description: '响应式后台管理面板，集成图表与数据表格。',
      language: 'React',
      stars: 210,
      forks: 45,
      url: '#'
    }
  ];

  // ============ 辅助 ============
  const LANG_COLORS = {
    'JavaScript': '#f1e05a',
    'TypeScript': '#3178c6',
    'React': '#61dafb',
    'Python': '#3572A5',
    'HTML/CSS': '#e34c26',
    'Node.js': '#68a063',
    'Docker': '#2496ed',
    'Git': '#f05032',
    'Tailwind': '#06b6d4',
    'MongoDB': '#47a248',
    'PostgreSQL': '#336791',
    'Vite': '#646cff'
  };

  const colorFor = (lang) => LANG_COLORS[lang] || '#8b949e';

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

  // ============ 渲染统计 ============
  document.getElementById('stat-repos').textContent = repos.length;
  document.getElementById('stat-stars').textContent =
    repos.reduce((sum, r) => sum + (r.stars || 0), 0);
  document.getElementById('stat-skills').textContent = skills.length;
  document.getElementById('stat-years').textContent = profile.yearsCoding;

  // ============ 渲染技能 ============
  const skillsEl = document.getElementById('skills-list');
  skillsEl.innerHTML = skills
    .map(s => `<span class="skill">${s}</span>`)
    .join('');

  // ============ 渲染仓库 ============
  const reposEl = document.getElementById('repo-grid');
  reposEl.innerHTML = repos.map(repo => `
    <a class="repo" href="${repo.url}" target="_blank" rel="noopener noreferrer">
      <div class="repo-head">
        <i class="fas fa-book repo-icon"></i>
        <span class="repo-name">${repo.name}</span>
      </div>
      <p class="repo-desc">${repo.description}</p>
      <div class="repo-meta">
        <span>
          <i class="lang-dot" style="background:${colorFor(repo.language)}"></i>
          ${repo.language}
        </span>
        <span><i class="fas fa-star"></i>${repo.stars || 0}</span>
        <span><i class="fas fa-code-branch"></i>${repo.forks || 0}</span>
      </div>
    </a>
  `).join('');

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