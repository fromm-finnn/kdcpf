'use strict';

const sections = [
  ['tech', 'AI 신기술'], ['git', 'GitHub'], ['kr-ai', '국내 AI'],
  ['global-ai', '해외 AI'], ['dom', '국내 뉴스'], ['world', '세계 뉴스'], ['talk', '커뮤니티'],
];
const sectionNames = new Map(sections);
const issues = [...window.BRIEFING_ISSUES].sort((a, b) => b.date.localeCompare(a.date));
const issueByDate = new Map(issues.map(issue => [issue.date, issue]));
const newest = issues[0];
const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'full', timeZone: 'UTC' });
const shortDateFormat = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'UTC' });
const englishDateFormat = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const numberFormat = new Intl.NumberFormat('ko-KR');

const dateSelect = document.querySelector('#issue-date');
const sectionNav = document.querySelector('#sections');
const search = document.querySelector('#query');
const content = document.querySelector('#content');
const title = document.querySelector('#page-title');
const dateline = document.querySelector('#dateline');
const savedLink = document.querySelector('#saved-link');
const archiveLink = document.querySelector('#archive-link');
const savedCount = document.querySelector('#saved-count');
const themeButton = document.querySelector('#theme-button');
const footer = document.querySelector('#site-footer');
const detail = document.querySelector('#detail');
const detailContent = document.querySelector('#detail-content');
const closeDetailButton = detail.querySelector('.detail-close');
const announcer = document.querySelector('#announcer');
const storageNotice = document.querySelector('#storage-notice');
const bookmarkKey = 'manduk-briefing.bookmarks';
const themeKey = 'portfolio-theme';
if (location.protocol === 'file:') document.querySelector('#portfolio-link').href = '../index.html';

let bookmarks = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(bookmarkKey) || '[]');
  if (Array.isArray(stored)) bookmarks = new Set(stored.filter(key => typeof key === 'string'));
} catch {
  // A blocked or unreadable value must not prevent reading the brief.
}

const keyFor = (issue, entry) => `${issue.date}:${entry.id}`;
const entryByKey = new Map(issues.flatMap(issue => issue.entries.map(entry => [keyFor(issue, entry), { issue, entry }])));
const dateOf = issue => new Date(`${issue.date}T00:00:00Z`);
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

function routeUrl(issue, view = 'all', id = '') {
  return `#/${issue.date}${view === 'all' && !id ? '' : `/${view}`}${id ? `/${id}` : ''}`;
}

function readRoute() {
  const [, date, view = 'all', id] = location.hash.split('/');
  const issue = issueByDate.get(date) || newest;
  const requestedView = date === 'archive' || date === 'saved' ? date : view;
  const validView = ['all', 'archive', 'saved'].includes(requestedView) || sectionNames.has(requestedView);
  return { issue, view: validView ? requestedView : 'all', id };
}

function sourcesHtml(sources = [], repo = false) {
  const validSources = sources.filter(([, url]) => /^https?:\/\//i.test(url));
  if (!validSources.length) return '';
  return `<ul class="sources" aria-label="원문 출처">${validSources.map(([label, url]) => `
    <li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repo ? '저장소 열기' : label)} <span class="external-arrow" aria-hidden="true">↗</span></a></li>`).join('')}</ul>`;
}

function repoStats(entry) {
  if (entry.stars == null) return '';
  const stars = `<span>누적 스타 <strong>${numberFormat.format(entry.stars)}</strong></span>`;
  const growth = entry.growth == null ? '' : `<span>당일 증가 <strong>+${numberFormat.format(entry.growth)}</strong></span>`;
  return `<div class="repo-stats">${stars}${growth}</div>`;
}

function notesHtml(notes = []) {
  if (!notes.length) return '';
  return `<dl class="story-notes">${notes.map(([label, body]) => `
    <div><dt${label === "Editor's Note" ? ' lang="en"' : ''}>${escapeHtml(label)}</dt><dd>${escapeHtml(body)}</dd></div>`).join('')}</dl>`;
}

function bodyHtml(entry) {
  const label = entry.bodyLabel ? `<span class="body-label">${escapeHtml(entry.bodyLabel)}</span>` : '';
  return `<p class="story-body">${label}${escapeHtml(entry.body)}</p>`;
}

function saveButton(issue, entry) {
  return `<button class="save-button" type="button" data-save="${escapeHtml(keyFor(issue, entry))}"><span class="icon-bookmark" aria-hidden="true"></span></button>`;
}

function relatedButton(issue, entry) {
  const related = entryByKey.get(`${issue.date}:${entry.related}`)?.entry;
  if (!related) return '';
  const label = related.section === 'talk' ? '커뮤니티 후기' : '관련 기사';
  return `<p class="related"><button type="button" data-detail="${escapeHtml(keyFor(issue, related))}" aria-haspopup="dialog">${label} · ${escapeHtml(related.title)} →</button></p>`;
}

function storyHtml(issue, entry, showDate = false) {
  const key = escapeHtml(keyFor(issue, entry));
  const date = `<p class="meta"><time datetime="${issue.date}">${shortDateFormat.format(dateOf(issue))}</time> · ${sectionNames.get(entry.section)}</p>`;
  return `<article class="story" id="story-${key}" data-section="${entry.section}" aria-labelledby="title-${key}">
    <div class="story-meta">${showDate ? date : ''}${entry.tag ? `<p class="meta">${escapeHtml(entry.tag)}</p>` : ''}</div>
    <div>
      <h3 id="title-${key}"><button class="story-title" type="button" data-detail="${key}" aria-haspopup="dialog">${escapeHtml(entry.title)}</button></h3>
      ${repoStats(entry)}
      ${bodyHtml(entry)}
      ${entry.section === 'talk' ? notesHtml(entry.notes) : ''}
      ${sourcesHtml(entry.sources, entry.section === 'git')}
      ${relatedButton(issue, entry)}
    </div>
    ${saveButton(issue, entry)}
  </article>`;
}

function groupHtml(issue, section, label) {
  const entries = issue.entries.filter(entry => entry.section === section);
  if (!entries.length) return '';
  const note = issue.notes?.[section];
  const stories = rows => rows.map(entry => storyHtml(issue, entry)).join('');
  let articleList = stories(entries);
  if (section === 'git' && entries.some(entry => entry.growth != null)) {
    const trending = entries.filter(entry => entry.growth != null);
    const picks = entries.filter(entry => entry.growth == null);
    articleList = `<h3 class="list-label">급상승 ${trending.length}개</h3>${stories(trending)}`;
    if (picks.length) articleList += `<h3 class="list-label">프로젝트별 추가 후보 ${picks.length}개</h3>${stories(picks)}`;
  }
  return `<section class="story-group" aria-labelledby="section-${section}">
    <div class="group-heading"><h2 id="section-${section}">${label}</h2><span class="meta">${entries.length}건</span></div>
    ${note ? `<div class="group-note"><p>${escapeHtml(note)}</p>${sourcesHtml(issue.sectionSources?.[section])}</div>` : ''}
    ${articleList}
  </section>`;
}

function overviewHtml(issue) {
  const find = id => entryByKey.get(`${issue.date}:${id}`)?.entry;
  const storyLink = entry => `<a href="${routeUrl(issue, entry.section, entry.id)}">${escapeHtml(entry.title)} <span aria-hidden="true">→</span></a>`;
  const followups = (issue.followups || []).map(find).filter(Boolean);
  const rail = (issue.rail || []).map(group => {
    const entries = group.entries.map(find).filter(Boolean);
    if (!entries.length) return '';
    return `<section><h3>${escapeHtml(group.title)}</h3><ul>${entries.map(entry => `
      <li>${storyLink(entry)}${entry.tag ? `<span class="meta">${escapeHtml(entry.tag)}</span>` : ''}</li>`).join('')}</ul></section>`;
  }).join('');
  const experiment = issue.experiment;
  return `<section class="overview${rail ? '' : ' overview-single'}" aria-labelledby="lead-title">
    <div class="lead">
      <h2 id="lead-title">${escapeHtml(issue.title)}</h2>
      <p>${escapeHtml(issue.intro)}</p>
      ${sourcesHtml(issue.introSources)}
      ${experiment ? `<section class="experiment" aria-labelledby="experiment-title">
        <p class="meta meta-accent">오늘 해볼 일</p>
        <h3 id="experiment-title">${escapeHtml(experiment.title)}</h3>
        ${experiment.sequence ? `<p class="experiment-sequence">${escapeHtml(experiment.sequence)}</p>` : ''}
        <p>${escapeHtml(experiment.body)}</p>
        ${sourcesHtml(experiment.sources)}
      </section>` : ''}
    </div>
    ${rail ? `<aside class="rail" aria-label="릴리스와 개발자 반응">${rail}</aside>` : ''}
    ${followups.length ? `<div class="followups">${followups.map(entry => `<div class="followup"><p class="meta">${sectionNames.get(entry.section)}${entry.tag ? ` · ${escapeHtml(entry.tag)}` : ''}</p>${storyLink(entry)}</div>`).join('')}</div>` : ''}
  </section>`;
}

function archiveHtml() {
  return `<div class="archive-list">${issues.map(issue => `
    <a class="archive-row" href="${routeUrl(issue)}">
      <time datetime="${issue.date}">${shortDateFormat.format(dateOf(issue))} · ${escapeHtml(issue.edition)}</time>
      <strong>${escapeHtml(issue.title)}</strong><span aria-hidden="true">→</span>
    </a>`).join('')}</div>`;
}

function normalize(value) {
  return value.toLowerCase().normalize('NFKC');
}

function searchResults(query, view) {
  const terms = normalize(query).split(/\s+/);
  return [...entryByKey.values()].filter(({ issue, entry }) => {
    if (sectionNames.has(view) && entry.section !== view) return false;
    const text = normalize([issue.date, shortDateFormat.format(dateOf(issue)), sectionNames.get(entry.section),
      entry.title, entry.tag, entry.body, entry.bodyLabel, ...(entry.notes || []).flat(), ...(entry.sources || []).flat()]
      .filter(Boolean).join(' '));
    return terms.every(term => text.includes(term));
  });
}

function updateBookmarks() {
  const count = [...bookmarks].filter(key => entryByKey.has(key)).length;
  savedCount.hidden = !count;
  savedCount.textContent = count;
  document.querySelectorAll('[data-save]').forEach(button => {
    const saved = bookmarks.has(button.dataset.save);
    const label = `${entryByKey.get(button.dataset.save).entry.title} ${saved ? '보관 해제' : '보관하기'}`;
    button.setAttribute('aria-pressed', saved);
    button.setAttribute('aria-label', label);
    button.title = saved ? '보관 해제' : '보관하기';
  });
}

function markCurrent(element, active) {
  if (active) element.setAttribute('aria-current', 'page');
  else element.removeAttribute('aria-current');
}

function render() {
  const { issue, view } = readRoute();
  const query = search.value.trim();
  const date = dateOf(issue);
  const labels = { archive: '날짜별 브리핑', saved: '보관함' };
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
  const latestTitle = issue.date === today ? '오늘의 브리핑' : '최신 브리핑';
  const pageName = query ? '검색 결과' : labels[view] || (issue === newest ? latestTitle : '지난 브리핑');
  dateSelect.value = issue.date;
  archiveLink.href = routeUrl(issue, 'archive');
  savedLink.href = routeUrl(issue, 'saved');
  markCurrent(archiveLink, !query && view === 'archive');
  markCurrent(savedLink, !query && view === 'saved');
  const available = [['all', '전체'], ...sections.filter(([id]) => query || issue.entries.some(entry => entry.section === id))];
  const navigation = available.map(([id, label]) => `
    <a href="${routeUrl(issue, id)}"${id === view ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  if (sectionNav.dataset.navigation !== navigation) {
    sectionNav.innerHTML = navigation;
    sectionNav.dataset.navigation = navigation;
    const selected = sectionNav.querySelector('[aria-current="page"]');
    if (selected && sectionNav.scrollWidth > sectionNav.clientWidth) {
      const viewport = sectionNav.getBoundingClientRect();
      const item = selected.getBoundingClientRect();
      if (item.right > viewport.right) sectionNav.scrollLeft += item.right - viewport.right + 6;
      if (item.left < viewport.left) sectionNav.scrollLeft -= viewport.left - item.left + 6;
    }
  }

  const issueView = !query && !labels[view];
  const publication = issue.time ? `${issue.edition} · ${issue.time} KST` : `${issue.edition} · 한국시간 기준`;
  dateline.hidden = !issueView;
  dateline.innerHTML = issueView ? `<time datetime="${issue.date}${issue.time ? `T${issue.time}:00+09:00` : ''}">${dateFormat.format(date)}</time><span>${escapeHtml(publication)}</span>` : '';
  title.innerHTML = `${pageName}${issueView ? ` <em class="english-date" lang="en">${englishDateFormat.format(date)}</em>` : ''}`;
  document.title = `${pageName} · 만덕이 브리핑`;
  footer.innerHTML = issueView && issue.footer ? `<p>원본 브리핑 집계 기준 · ${escapeHtml(issue.footer)}</p>${sourcesHtml(issue.sources)}` : '';
  footer.hidden = !footer.hasChildNodes();

  if (query || view === 'saved') {
    const results = query ? searchResults(query, view) : [...bookmarks].map(key => entryByKey.get(key)).filter(Boolean).reverse();
    const scope = query && sectionNames.has(view) ? ` · ${sectionNames.get(view)}` : '';
    const resultLabel = query ? `“${escapeHtml(query)}” · 전체 날짜${scope} · ${results.length}건` : `저장한 기사 ${results.length}건`;
    const empty = query ? '검색 결과가 없습니다. 다른 검색어 또는 분야를 선택해 보세요.' : '아직 저장한 기사가 없습니다. 기사 옆의 북마크로 저장할 수 있습니다.';
    content.innerHTML = `<p class="result-header">${resultLabel}</p>${results.length
      ? results.map(({ issue: entryIssue, entry }) => storyHtml(entryIssue, entry, true)).join('')
      : `<p class="empty">${empty}</p>`}`;
    if (query) announcer.textContent = `검색 결과 ${results.length}건`;
  } else if (view === 'archive') {
    content.innerHTML = archiveHtml();
  } else {
    const groups = sections.filter(([id]) => view === 'all' || id === view);
    const stories = groups.map(([id, label]) => groupHtml(issue, id, label)).join('');
    content.innerHTML = `${view === 'all' ? overviewHtml(issue) : ''}${stories
      ? `<div class="stories">${stories}</div>`
      : `<div class="empty"><p>이 날짜에 해당 분야의 기사가 없습니다.</p><a href="${routeUrl(issue)}">이 날짜 전체 기사 보기</a></div>`}`;
  }
  updateBookmarks();
}

let detailOpener = null;

function showDetail(key) {
  const record = entryByKey.get(key);
  if (!record) return;
  const { issue, entry } = record;
  detail.dataset.section = entry.section;
  detailContent.innerHTML = `
    <p class="meta"><time datetime="${issue.date}">${shortDateFormat.format(dateOf(issue))}</time> · ${sectionNames.get(entry.section)}${entry.tag ? ` · ${escapeHtml(entry.tag)}` : ''}</p>
    <h2 id="detail-title">${escapeHtml(entry.title)}</h2>
    ${repoStats(entry)}${bodyHtml(entry)}${notesHtml(entry.notes)}${sourcesHtml(entry.sources, entry.section === 'git')}${relatedButton(issue, entry)}
    <div class="detail-bar"><a href="${routeUrl(issue, entry.section, entry.id)}">기사 목록에서 보기</a>${saveButton(issue, entry)}</div>`;
  if (!detail.open) {
    detailOpener = document.activeElement;
    detail.showModal();
  }
  detail.scrollTop = 0;
  closeDetailButton.focus({ preventScroll: true });
  updateBookmarks();
}

function toggleBookmark(button) {
  const key = button.dataset.save;
  const wasSaved = bookmarks.has(key);
  if (wasSaved) bookmarks.delete(key);
  else bookmarks.add(key);
  try {
    localStorage.setItem(bookmarkKey, JSON.stringify([...bookmarks]));
  } catch {
    storageNotice.hidden = false;
  }
  if (readRoute().view === 'saved' && !search.value.trim()) {
    const buttons = [...content.querySelectorAll('[data-save]')];
    const index = buttons.indexOf(button);
    render();
    if (!detail.open) (content.querySelectorAll('[data-save]')[index] || title).focus({ preventScroll: true });
  } else {
    updateBookmarks();
  }
  announcer.textContent = wasSaved ? '보관함에서 삭제했습니다.' : '보관함에 저장했습니다.';
}

function updateTheme() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const themeLabel = isDark ? '밝은 모드로 전환' : '어두운 모드로 전환';
  themeButton.setAttribute('aria-label', themeLabel);
  themeButton.title = themeLabel;
}

themeButton.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try { localStorage.setItem(themeKey, nextTheme); } catch {}
  updateTheme();
});

let focusAfterRoute = false;
function applyRoute() {
  if (detail.open) {
    detailOpener = null;
    detail.close();
  }
  render();
  const { issue, id } = readRoute();
  const row = id ? document.getElementById(`story-${issue.date}:${id}`) : null;
  if (row) {
    row.scrollIntoView({ block: 'start' });
    if (focusAfterRoute) row.querySelector('.story-title').focus({ preventScroll: true });
  } else {
    window.scrollTo(0, 0);
    if (focusAfterRoute) title.focus({ preventScroll: true });
  }
  focusAfterRoute = false;
}

function leaveSearch() {
  search.value = '';
}

dateSelect.innerHTML = issues.map(issue => `<option value="${issue.date}">${shortDateFormat.format(dateOf(issue))}</option>`).join('');
dateSelect.addEventListener('change', () => {
  leaveSearch();
  location.hash = routeUrl(issueByDate.get(dateSelect.value));
});

window.addEventListener('hashchange', applyRoute);
search.closest('form').addEventListener('submit', event => event.preventDefault());
search.addEventListener('input', render);
closeDetailButton.addEventListener('click', () => detail.close());
detail.addEventListener('close', () => {
  detailContent.replaceChildren();
  if (detailOpener) {
    const focusTarget = detailOpener.isConnected ? detailOpener : title;
    focusTarget.focus({ preventScroll: true });
    detailOpener = null;
  }
});

document.addEventListener('click', event => {
  const save = event.target.closest('[data-save]');
  if (save) toggleBookmark(save);
  const trigger = event.target.closest('[data-detail]');
  if (trigger) showDetail(trigger.dataset.detail);
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const href = link.getAttribute('href');
  if (href === '#main') {
    event.preventDefault();
    document.querySelector('#main').focus();
    return;
  }
  if (!sectionNav.contains(link)) leaveSearch();
  focusAfterRoute = true;
  if (href === location.hash) {
    event.preventDefault();
    applyRoute();
  }
});

updateTheme();
applyRoute();
