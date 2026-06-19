const SITE_CONFIG = {
  url: 'https://chinese-main-mk.com',
  keywords: ['mk体育', '体育赛事', '比分直播', '竞技资讯'],
  defaultLang: 'zh-CN'
};

function createInfoCard(container, heading, text) {
  const card = document.createElement('div');
  card.className = 'info-card';

  const title = document.createElement('h3');
  title.textContent = heading;
  card.appendChild(title);

  const desc = document.createElement('p');
  desc.textContent = text;
  card.appendChild(desc);

  container.appendChild(card);
}

function createBadgeGroup(container, tags) {
  const group = document.createElement('div');
  group.className = 'badge-group';

  tags.forEach(tag => {
    const badge = document.createElement('span');
    badge.className = 'keyword-badge';
    badge.textContent = tag;
    group.appendChild(badge);
  });

  container.appendChild(group);
}

function buildAccessNotice() {
  const notice = document.createElement('div');
  notice.className = 'access-notice';

  const icon = document.createElement('span');
  icon.className = 'notice-icon';
  icon.textContent = 'ℹ️';
  notice.appendChild(icon);

  const msg = document.createElement('span');
  msg.textContent = `欢迎访问 ${SITE_CONFIG.url}，当前提供 ${SITE_CONFIG.keywords[0]} 相关资讯`;
  notice.appendChild(msg);

  return notice;
}

function renderSiteHelper(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.appendChild(buildAccessNotice());

  createInfoCard(
    container,
    '页面提示',
    '本站提供体育赛事信息、即时比分与深度分析。所有数据仅供个人参考，不构成任何建议。'
  );

  createBadgeGroup(container, SITE_CONFIG.keywords);

  createInfoCard(
    container,
    '访问说明',
    '建议使用最新版浏览器访问，开启 JavaScript 以获得最佳体验。如遇加载问题，请尝试刷新页面。'
  );
}

function addGlobalStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .info-card {
      background: #f9fafb;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 14px 18px;
      margin: 12px 0;
    }
    .info-card h3 {
      margin: 0 0 6px 0;
      font-size: 1.1rem;
      color: #1f2937;
    }
    .info-card p {
      margin: 0;
      color: #4b5563;
    }
    .badge-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 12px 0;
    }
    .keyword-badge {
      background: #e0f2fe;
      color: #0369a1;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
    }
    .access-notice {
      background: #fef3c7;
      border: 1px solid #fde68a;
      border-radius: 6px;
      padding: 10px 16px;
      margin: 8px 0;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.95rem;
    }
  `;
  document.head.appendChild(style);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    addGlobalStyles();
    renderSiteHelper('helper-root');
  });
} else {
  addGlobalStyles();
  renderSiteHelper('helper-root');
}