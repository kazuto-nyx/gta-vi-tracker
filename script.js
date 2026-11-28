/* ============================================
   GTA VI PC PORT RACE — COMPLETE BROADCAST JS
   KAZUTO KIRIGAYA
   LIVE PORTWATCH + GITHUB + RELEASED TIMER + YT
   SUBSCRIBER GOAL + LIKE GOAL + BIG PR CARDS
============================================ */

const CONFIG = {
  portwatchUrl: 'https://portwatch-vi.xyz/data/tracker.json',

  // Only these 4 repositories are actively tracked by GitHub.
  githubRepos: [
    'trustno1-coder/VIctory-NVIDIA',
    'Marvisak/VIctory',
    'fxceless/victory-fork',
    'ivall/xcl'
  ],

  sceneRotateSeconds: 18,
  backgroundInterval: 14 * 1000,
  portwatchSyncSeconds: 45,
  githubSyncSeconds: 300
};

// These developers remain visible, but their GitHub repositories
// are not requested because they are currently unavailable.
const GITHUB_UNAVAILABLE_REPOS = [
  'Belobug/VIctory-Belobug-AMD',
  'avatarmanz/VIctory-7900XTX'
];

const SCENE_NAMES = [
  'EXECUTABLE RELEASED',
  'DASHBOARD',
  'CHAT VOTE',
  'LIVE ON GITHUB',
  'PROJECT SPOTLIGHT'
];

const gtaBackgroundScenes = [
  { name: 'gta1.jpg', src: './gta1.jpg' },
  { name: 'gta2.png', src: './gta2.png' },
  { name: 'gta3.jpg', src: './gta3.jpg' },
  { name: 'gta4.jpg', src: './gta4.jpg' },
  { name: 'gta5.jpg', src: './gta5.jpg' },
  { name: 'gta6.jpg', src: './gta6.jpg' }
];

const BASELINE_BUILDS = [
  {
    id: 'belobug',
    name: 'Belobug',
    repo: 'Belobug/VIctory-Belobug-AMD',
    isPrivate: false,
    tier: 'AMD',
    verification: 'PortWatch Verified',
    score: 91.3,
    fps: 22,
    fpsLabel: '22 FPS',
    milestone: 'Playable',
    summary: 'Leading AMD-focused fork reaching playable frame rates in open-world Leonida sessions with active shader & command-list improvements.',
    highlights: [
      '22 FPS reported in driving & world exploration runs',
      'Active DX12 / GPU command buffer optimizations',
      'Consistent open-world progression beyond initial scenes'
    ],
    blockers: [
      'Occasional frame dips during heavy particle & traffic scenes',
      'Ray-tracing & VRAM pressure on lower-tier GPUs'
    ],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 1, fps: 22, render: 0.85, story: 0.65 }
  },
  {
    id: 'victory-nvidia',
    name: 'VIctory-NVIDIA',
    repo: 'trustno1-coder/VIctory-NVIDIA',
    isPrivate: false,
    tier: 'NVIDIA',
    verification: 'PortWatch Verified',
    score: 90.0,
    fps: 20,
    fpsLabel: '20 FPS',
    milestone: 'Playable',
    summary: 'NVIDIA-tuned fork pushing rendering stability, shader paths, and story progression toward sustained playable performance.',
    highlights: [
      '20 FPS benchmarked with active rendering pipeline',
      'Strong story & mission progression milestones',
      'Frequent upstream merges and rapid iteration'
    ],
    blockers: [
      'First-run shader compilation stutter',
      'Edge-case crashes during extended sessions'
    ],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 1, fps: 20, render: 0.8, story: 0.6 }
  },
  {
    id: 'cgbj',
    name: 'CGBJ',
    repo: null,
    isPrivate: true,
    tier: 'COMMUNITY',
    verification: 'Community Report',
    score: 88.6,
    fps: 19,
    fpsLabel: '19 FPS',
    milestone: 'Playable',
    summary: 'High-momentum contender tracking closely behind top builds with steady world rendering and frame pacing updates.',
    highlights: [
      'In-game world traversal and active frame output',
      'Rapidly climbing community vote & race standing'
    ],
    blockers: [
      'Closed source tree limits public commit inspection',
      'Stability tuning still underway in dense areas'
    ],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 1, fps: 19, render: 0.75, story: 0.55 }
  },
  {
    id: 'notnozy',
    name: 'NotNozy',
    repo: null,
    isPrivate: true,
    tier: 'COMMUNITY',
    verification: 'Community Report',
    score: 87.1,
    fps: 18,
    fpsLabel: '18 FPS',
    milestone: 'Playable',
    summary: 'Contender reporting solid in-game scenes and iterative rendering fixes across Leonida environments.',
    highlights: ['Reaches playable scenes with character control'],
    blockers: ['Frame time spikes under heavy lighting'],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 1, fps: 18, render: 0.7, story: 0.5 }
  },
  {
    id: 'darkworldhm',
    name: 'darkworldhm',
    repo: null,
    isPrivate: true,
    tier: 'COMMUNITY',
    verification: 'Community Report',
    score: 84.1,
    fps: null,
    fpsLabel: 'FPS N/A',
    milestone: 'In-game',
    summary: 'Active build progressing through in-game rendering and stability milestones.',
    highlights: ['In-game environment loading verified'],
    blockers: ['Sustained 20+ FPS target still in progress'],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 0, render: 0.65, story: 0.45 }
  },
  {
    id: 'doomsday',
    name: 'Doomsday',
    repo: null,
    isPrivate: true,
    tier: 'COMMUNITY',
    verification: 'Community Report',
    score: 81.4,
    fps: null,
    fpsLabel: 'FPS N/A',
    milestone: 'In-game',
    summary: 'Tracking open-world entry and memory handling across builds.',
    highlights: ['Menus and world entry active'],
    blockers: ['Memory & crash recovery under refinement'],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 0, render: 0.6, story: 0.4 }
  },
  {
    id: 'avatarmanz',
    name: 'AvatarManz',
    repo: 'avatarmanz/VIctory-7900XTX',
    isPrivate: false,
    tier: 'AMD RDNA3',
    verification: 'GitHub + PortWatch',
    score: 80.0,
    fps: null,
    fpsLabel: 'FPS N/A',
    milestone: 'In-game',
    summary: 'RDNA3 / 7900 XTX focused work exploring shader/texture execution paths.',
    highlights: ['Public repository with active PR & shader work'],
    blockers: ['Texture & pipeline edge cases'],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 0, render: 0.55, story: 0.35 }
  },
  {
    id: 'dexlium',
    name: 'Dexlium',
    repo: null,
    isPrivate: true,
    tier: 'COMMUNITY',
    verification: 'Community Report',
    score: 77.1,
    fps: null,
    fpsLabel: 'FPS N/A',
    milestone: 'In-game',
    summary: 'Tracking ongoing in-game stability and build telemetry.',
    highlights: ['Active progression in current race standings'],
    blockers: ['Performance optimization pending'],
    gta: { loads: 1, boots: 1, menu: 1, world: 1, playable: 0, render: 0.5, story: 0.3 }
  }
];

const BASELINE_UPDATES = [
  { tag: 'PORTWATCH', title: 'Belobug leads standings at 91.3% with 22 FPS reported during world exploration', time: new Date().toISOString() },
  { tag: 'RELEASED', title: 'Executable out since Mon, Nov 23, 08:06 PM GMT+5:30 — projects can now try to boot the real thing', time: new Date().toISOString() },
  { tag: 'GITHUB', title: 'VIctory & fork repositories pushing shader cache, command buffer, and RT fixes', time: new Date().toISOString() },
  { tag: 'DEVLOG', title: 'Community testing tracks frame pacing, VRAM allocation, and mission stability', time: new Date().toISOString() },
  { tag: 'STREAM', title: 'Use !belobug, !cgbj, !nvidia, !victory, !xcl, !eta, !leader, or !fps in live chat', time: new Date().toISOString() }
];

const state = {
  theme: 'leonida',
  currentScene: 0,
  autoRotate: true,
  sceneElapsed: 0,
  secondsUntilScan: CONFIG.portwatchSyncSeconds,
  filterMode: 'all',
  spotlightProjectIndex: 0,

  builds: BASELINE_BUILDS.slice(),
  activities: BASELINE_UPDATES.slice(),

  githubReposData: [],
  githubPulls: [],
  githubRateLimited: false,
  seenPrIds: new Set(),

  summary: {
    effortsTracked: 12,
    bootingCount: 8,
    topScore: 91.3,
    furthestStage: 'Playable',
    top3Avg: 90.0
  },

  executableReleaseMs: Date.parse('2026-11-23T20:06:00+05:30'),

  githubToken: '',

  yt: {
    apiKey: '',
    channelInput: '',
    videoId: '',
    subGoal: 500,
    likeGoal: 200,
    subscribers: null,
    likes: null,
    concurrentViewers: null,
    liveChatId: null,
    nextPageToken: null,
    chatMessages: [],
    votesByUser: {},
    predictorPoints: {}
  },

  customJsonUrl: '',
  customAvatarSrc: ''
};

let activeBgSlideIndex = 0;
let useSlideA = true;
let ytChatTimer = null;

/* ============================================
   HELPERS
============================================ */
function escapeHTML(val) {
  return String(val ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[c]);
}

function validMetric(v) {
  if (v === null || v === undefined || v === 'unknown' || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function formatPercent(v) {
  const n = validMetric(v);
  return n === null ? 'N/A' : `${n.toFixed(1)}%`;
}

function formatCompact(n) {
  const num = Number(n) || 0;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
  return String(num);
}

function formatRelativeTime(iso) {
  if (!iso) return 'live';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return String(iso);
  const diffSec = Math.max(1, Math.floor((Date.now() - date.getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function setEl(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text ?? 'N/A';
}

/* ============================================
   LOCAL STORAGE
============================================ */
function loadSavedSettings() {
  try {
    state.yt.apiKey = localStorage.getItem('kk_yt_api_key') || '';
    state.yt.channelInput = localStorage.getItem('kk_yt_channel') || '';
    state.yt.videoId = localStorage.getItem('kk_yt_video_id') || '';
    state.yt.subGoal = Number(localStorage.getItem('kk_yt_sub_goal')) || 500;
    state.yt.likeGoal = Number(localStorage.getItem('kk_yt_like_goal')) || 200;
    state.githubToken = localStorage.getItem('kk_gh_token') || '';
    state.customJsonUrl = localStorage.getItem('kk_custom_json') || '';
    state.customAvatarSrc = localStorage.getItem('kazuto_custom_avatar') || '';

    const savedVotes = localStorage.getItem('kk_chat_votes');
    if (savedVotes) state.yt.votesByUser = JSON.parse(savedVotes);

    const savedPoints = localStorage.getItem('kk_predictor_points');
    if (savedPoints) state.yt.predictorPoints = JSON.parse(savedPoints);

    const cachedGhRepos = localStorage.getItem('kk_gh_repos_cache');
    if (cachedGhRepos) {
      const parsedRepos = JSON.parse(cachedGhRepos);
      state.githubReposData = Array.isArray(parsedRepos)
        ? parsedRepos.filter((repo) => !GITHUB_UNAVAILABLE_REPOS.includes(repo.fullName))
        : [];
    }

    const cachedGhPulls = localStorage.getItem('kk_gh_pulls_cache');
    if (cachedGhPulls) {
      const parsedPulls = JSON.parse(cachedGhPulls);
      state.githubPulls = Array.isArray(parsedPulls)
        ? parsedPulls.filter((pr) => !GITHUB_UNAVAILABLE_REPOS.includes(pr.repo))
        : [];
    }
  } catch (e) {
    console.warn('Could not load saved settings:', e);
  }
}

function saveSettingsToStorage() {
  try {
    localStorage.setItem('kk_yt_api_key', state.yt.apiKey);
    localStorage.setItem('kk_yt_channel', state.yt.channelInput);
    localStorage.setItem('kk_yt_video_id', state.yt.videoId);
    localStorage.setItem('kk_yt_sub_goal', String(state.yt.subGoal));
    localStorage.setItem('kk_yt_like_goal', String(state.yt.likeGoal));
    localStorage.setItem('kk_gh_token', state.githubToken);
    localStorage.setItem('kk_custom_json', state.customJsonUrl);
  } catch (e) {}
}

function saveVotesToStorage() {
  try {
    localStorage.setItem('kk_chat_votes', JSON.stringify(state.yt.votesByUser));
    localStorage.setItem('kk_predictor_points', JSON.stringify(state.yt.predictorPoints));
  } catch (e) {}
}

function saveGitHubCache() {
  try {
    const cleanRepos = state.githubReposData.filter(
      (repo) => !GITHUB_UNAVAILABLE_REPOS.includes(repo.fullName)
    );
    const cleanPulls = state.githubPulls.filter(
      (pr) => !GITHUB_UNAVAILABLE_REPOS.includes(pr.repo)
    );

    localStorage.setItem('kk_gh_repos_cache', JSON.stringify(cleanRepos.slice(0, 10)));
    localStorage.setItem('kk_gh_pulls_cache', JSON.stringify(cleanPulls.slice(0, 20)));
  } catch (e) {}
}

/* ============================================
   PORTWATCH DATA
============================================ */
function calculatePortWatchScore(effort) {
  const gta = effort?.gta || {};

  if (validMetric(gta.playable) >= 1) {
    const story = validMetric(gta.story) ?? 0.5;
    const render = validMetric(gta.render) ?? 0.5;
    const fps = validMetric(gta.fps) ?? 20;
    const stability = validMetric(gta.stability) ?? 0.5;

    return Math.min(
      100,
      50 + story * 17.5 + render * 12.5 +
      Math.min(1, Math.max(0, fps / 30)) * 10 +
      stability * 10
    );
  }

  if (validMetric(gta.world) >= 1) return 40;
  if (validMetric(gta.menu) >= 1) return 30;
  if (validMetric(gta.boots) >= 1) return 20;
  if (validMetric(gta.loads) >= 1) return 10;

  return null;
}

function getMilestoneStage(gta = {}) {
  if (validMetric(gta.playable) >= 1) return 'Playable';
  if (validMetric(gta.world) >= 1) return 'In-game';
  if (validMetric(gta.menu) >= 1) return 'Main menu';
  if (validMetric(gta.boots) >= 1) return 'First frame';
  if (validMetric(gta.loads) >= 1) return 'Exe runs';
  return 'Groundwork';
}

function processPortWatchData(payload) {
  if (!payload || !Array.isArray(payload.efforts) || !payload.efforts.length) return;

  const efforts = payload.efforts.filter((e) => e && e.tier !== 'removed');
  const history = Array.isArray(payload.history) ? payload.history : [];
  const latestHist = history.length ? history[history.length - 1] : null;

  const mapped = efforts.map((e) => {
    const gta = e.gta || {};
    const score = calculatePortWatchScore(e);
    const fps = validMetric(gta.fps);

    return {
      id: e.id || e.name,
      name: e.name || e.id || 'Unknown',
      repo: e.repo || null,
      isPrivate: !e.repo,
      tier: e.tier || 'COMMUNITY',
      verification: e.verification || 'PortWatch Live',
      score,
      fps,
      fpsLabel: fps !== null ? `${fps} FPS` : 'FPS N/A',
      milestone: getMilestoneStage(gta),
      summary: e.summary || 'Tracking build progress and hardware telemetry.',
      highlights: Array.isArray(e.highlights) && e.highlights.length
        ? e.highlights
        : [e.summary || 'Active build progress reported.'],
      blockers: Array.isArray(e.blockers) && e.blockers.length
        ? e.blockers
        : ['Ongoing rendering & frame-time optimization.'],
      gta,
      stats: e.stats || {}
    };
  });

  mapped.sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  if (mapped.length) state.builds = mapped;

  const bootingCount = state.builds.filter((b) => validMetric(b.gta?.boots) >= 1).length;
  const topScore = state.builds[0]?.score ?? validMetric(latestHist?.leader) ?? 91.3;

  state.summary = {
    effortsTracked: validMetric(latestHist?.tracked) ?? state.builds.length,
    bootingCount,
    topScore,
    furthestStage: latestHist?.furthest || state.builds[0]?.milestone || 'Playable',
    top3Avg: validMetric(latestHist?.top3) ?? 90.0
  };

  const changes = Array.isArray(payload.changes)
    ? payload.changes.slice().reverse().map((c) => ({
        tag: String(c.kind || 'PORTWATCH').toUpperCase(),
        title: c.text || 'Tracker update',
        time: c.publishedAt || c.date || payload.updated
      }))
    : [];

  const newsItems = Array.isArray(payload.news)
    ? payload.news.map((n) => ({
        tag: String(n.category || 'DEVLOG').toUpperCase(),
        title: n.title + (n.dek ? ` — ${n.dek}` : ''),
        time: n.publishedAt || n.date || payload.updated
      }))
    : [];

  const combined = [...changes, ...newsItems];
  if (combined.length) state.activities = combined;
}

async function fetchPortWatch() {
  try {
    const res = await fetch(state.customJsonUrl || CONFIG.portwatchUrl, {
      cache: 'no-store'
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    processPortWatchData(data);
    renderAllViews();
  } catch (err) {
    console.warn('PortWatch fetch fallback active:', err);
  }
}

/* ============================================
   GITHUB API
============================================ */
function getGitHubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json'
  };

  if (state.githubToken) {
    headers.Authorization = `Bearer ${state.githubToken}`;
  }

  return headers;
}

async function fetchGitHubTelemetry() {
  const headers = getGitHubHeaders();

  const freshRepos = [];
  const freshPulls = [];
  const successfullyFetchedPullRepos = new Set();

  let hit403 = false;
  let anySuccessfulRequest = false;

  for (const fullRepo of CONFIG.githubRepos) {
    try {
      const repoRes = await fetch(`https://api.github.com/repos/${fullRepo}`, { headers });

      if (repoRes.status === 403) {
        hit403 = true;
        break;
      }

      if (repoRes.ok) {
        const r = await repoRes.json();

        freshRepos.push({
          fullName: fullRepo,
          shortName: r.name,
          stars: r.stargazers_count ?? 0,
          forks: r.forks_count ?? 0,
          openIssues: r.open_issues_count ?? 0,
          pushedAt: r.pushed_at
        });

        anySuccessfulRequest = true;
      }

      const pullsRes = await fetch(
        `https://api.github.com/repos/${fullRepo}/pulls?state=all&per_page=4`,
        { headers }
      );

      if (pullsRes.status === 403) {
        hit403 = true;
        break;
      }

      if (pullsRes.ok) {
        const prs = await pullsRes.json();

        successfullyFetchedPullRepos.add(fullRepo);
        anySuccessfulRequest = true;

        if (Array.isArray(prs)) {
          prs.forEach((pr) => {
            const isMerged = Boolean(pr.merged_at);
            const prKey = `${fullRepo}#${pr.number}`;

            if (state.seenPrIds.size > 0 && !state.seenPrIds.has(prKey)) {
              triggerPrToast(fullRepo, `#${pr.number} ${pr.title}`);
            }

            state.seenPrIds.add(prKey);

            freshPulls.push({
              repo: fullRepo,
              shortRepo: fullRepo.split('/')[1],
              number: pr.number,
              title: pr.title,
              author: pr.user?.login || 'dev',
              status: isMerged ? 'MERGED' : String(pr.state || 'OPEN').toUpperCase(),
              updatedAt: pr.merged_at || pr.updated_at || pr.created_at
            });
          });
        }
      }
    } catch (e) {
      console.warn(`GitHub request failed for ${fullRepo}:`, e);
    }
  }

  const repoMap = new Map();

  state.githubReposData.forEach((repo) => {
    if (
      CONFIG.githubRepos.includes(repo.fullName) &&
      !GITHUB_UNAVAILABLE_REPOS.includes(repo.fullName)
    ) {
      repoMap.set(repo.fullName, repo);
    }
  });

  freshRepos.forEach((repo) => {
    repoMap.set(repo.fullName, repo);
  });

  state.githubReposData = Array.from(repoMap.values());

  const preservedPulls = state.githubPulls.filter((pr) =>
    CONFIG.githubRepos.includes(pr.repo) &&
    !successfullyFetchedPullRepos.has(pr.repo) &&
    !GITHUB_UNAVAILABLE_REPOS.includes(pr.repo)
  );

  state.githubPulls = [...preservedPulls, ...freshPulls];
  state.githubPulls.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  state.githubRateLimited = hit403 && !anySuccessfulRequest;

  if (freshRepos.length || freshPulls.length) {
    saveGitHubCache();
  }

  renderGitHubView();
  renderDashboardView();
  renderSpotlightView();
  renderTicker();
}

function triggerPrToast(repo, title) {
  const toast = document.getElementById('prToastBanner');
  if (!toast) return;

  setEl('prToastRepo', repo);
  setEl('prToastTitle', title);

  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 7500);
}

/* ============================================
   YOUTUBE DATA API V3
============================================ */
async function fetchYouTubeChannelStats() {
  const { apiKey, channelInput } = state.yt;

  if (!apiKey || !channelInput) {
    renderGoalsBar();
    return;
  }

  try {
    const param = channelInput.startsWith('@')
      ? `forHandle=${encodeURIComponent(channelInput)}`
      : `id=${encodeURIComponent(channelInput)}`;

    const url =
      `https://www.googleapis.com/youtube/v3/channels?part=statistics&${param}&key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const subs = validMetric(data.items?.[0]?.statistics?.subscriberCount);

    if (subs !== null) {
      state.yt.subscribers = subs;
      renderGoalsBar();
    }
  } catch (e) {}
}

async function fetchYouTubeStreamVideoStats() {
  const { apiKey, videoId } = state.yt;

  if (!apiKey || !videoId) {
    renderGoalsBar();
    return null;
  }

  try {
    const url =
      `https://www.googleapis.com/youtube/v3/videos?part=statistics,liveStreamingDetails&id=${encodeURIComponent(videoId)}&key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const item = data.items?.[0];
    if (!item) return null;

    const likes = validMetric(item.statistics?.likeCount);
    if (likes !== null) state.yt.likes = likes;

    const details = item.liveStreamingDetails || {};
    state.yt.concurrentViewers = validMetric(details.concurrentViewers);

    renderGoalsBar();
    return details;
  } catch (e) {
    return null;
  }
}

async function initYouTubeLiveChat() {
  if (ytChatTimer) {
    clearTimeout(ytChatTimer);
    ytChatTimer = null;
  }

  const { apiKey, videoId } = state.yt;
  const badge = document.getElementById('ytChatStatusBadge');

  if (!apiKey || !videoId) return;

  const details = await fetchYouTubeStreamVideoStats();
  if (!details?.activeLiveChatId) return;

  state.yt.liveChatId = details.activeLiveChatId;
  state.yt.nextPageToken = null;

  if (badge) {
    badge.textContent = 'CONNECTED · LIVE';
    badge.className =
      'text-xs font-mono px-2.5 py-0.5 rounded bg-termGreen/20 border border-termGreen/50 text-termGreen font-bold';
  }

  pollYouTubeLiveChat();
}

async function pollYouTubeLiveChat() {
  const { apiKey, liveChatId, nextPageToken } = state.yt;

  if (!apiKey || !liveChatId) return;

  try {
    let url =
      `https://www.googleapis.com/youtube/v3/liveChat/messages?liveChatId=${encodeURIComponent(liveChatId)}&part=snippet,authorDetails&key=${encodeURIComponent(apiKey)}`;

    if (nextPageToken) {
      url += `&pageToken=${encodeURIComponent(nextPageToken)}`;
    }

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    state.yt.nextPageToken = data.nextPageToken || null;
    const waitMs = Math.max(4000, Number(data.pollingIntervalMillis) || 5000);

    if (Array.isArray(data.items)) {
      data.items.forEach((item) => {
        const author = item.authorDetails?.displayName || 'Viewer';
        const msg = item.snippet?.displayMessage || '';
        const isMod = Boolean(
          item.authorDetails?.isChatModerator ||
          item.authorDetails?.isChatOwner
        );

        handleIncomingChatMessage(author, msg, isMod);
      });
    }

    ytChatTimer = setTimeout(pollYouTubeLiveChat, waitMs);
  } catch (e) {
    ytChatTimer = setTimeout(pollYouTubeLiveChat, 12000);
  }
}

/* ============================================
   CHAT VOTING & COMMANDS
============================================ */
function handleIncomingChatMessage(author, text, isMod = false) {
  const cleanText = String(text || '').trim();
  if (!cleanText) return;

  const firstWord = cleanText.toLowerCase().split(/\s+/)[0];
  let botReply = null;

  const voteAliases = {
    '!belobug': 'Belobug',
    '!cgbj': 'CGBJ',
    '!nvidia': 'VIctory-NVIDIA',
    '!victorynvidia': 'VIctory-NVIDIA',
    '!victory': 'VIctory',
    '!xcl': 'XCL',
    '!notnozy': 'NotNozy'
  };

  if (voteAliases[firstWord]) {
    state.yt.votesByUser[author] = voteAliases[firstWord];

    const prev = state.yt.predictorPoints[author] || {
      points: 0,
      role: 'PREDICTOR'
    };

    prev.points += 25;

    if (prev.points >= 200) {
      prev.role = 'REVERSE ENGINEER';
    } else if (prev.points >= 100) {
      prev.role = 'SENIOR DEV';
    }

    state.yt.predictorPoints[author] = prev;

    saveVotesToStorage();
    renderVoteAndChatView();
    renderDashboardView();
  } else if (firstWord === '!leader') {
    const top = state.builds[0];
    botReply = `#1: ${top.name} (${formatPercent(top.score)} · ${top.fpsLabel} · ${top.milestone})`;
  } else if (firstWord === '!fps') {
    botReply = state.builds
      .filter((b) => b.fps !== null)
      .slice(0, 3)
      .map((b) => `${b.name}: ${b.fps} FPS`)
      .join(' · ');
  } else if (firstWord === '!eta') {
    botReply = `Time Since Release: ${document.getElementById('dashEtaCompact')?.textContent || 'Syncing'}`;
  }

  state.yt.chatMessages.push({
    author,
    text: cleanText,
    isMod,
    isBot: false
  });

  if (botReply) {
    state.yt.chatMessages.push({
      author: 'PORTWATCH BOT',
      text: botReply,
      isMod: true,
      isBot: true
    });
  }

  if (state.yt.chatMessages.length > 40) {
    state.yt.chatMessages.splice(0, state.yt.chatMessages.length - 40);
  }

  renderLiveChatMessages();
}

/* ============================================
   RENDERERS
============================================ */
function renderGoalsBar() {
  const subs = state.yt.subscribers;
  const subGoal = Math.max(1, state.yt.subGoal || 500);
  const subPct = subs !== null
    ? Math.min(100, Math.round((subs / subGoal) * 100))
    : 0;

  setEl(
    'subGoalNumbers',
    subs !== null
      ? `${subs.toLocaleString()} / ${subGoal.toLocaleString()}`
      : `-- / ${subGoal.toLocaleString()}`
  );
  setEl('subGoalPercent', `${subPct}%`);

  const subBar = document.getElementById('subGoalBar');
  if (subBar) subBar.style.width = `${subPct}%`;

  const likes = state.yt.likes;
  const likeGoal = Math.max(1, state.yt.likeGoal || 200);
  const likePct = likes !== null
    ? Math.min(100, Math.round((likes / likeGoal) * 100))
    : 0;

  setEl(
    'likeGoalNumbers',
    likes !== null
      ? `${likes.toLocaleString()} / ${likeGoal.toLocaleString()}`
      : `-- / ${likeGoal.toLocaleString()}`
  );
  setEl('likeGoalPercent', `${likePct}%`);

  const likeBar = document.getElementById('likeGoalBar');
  if (likeBar) likeBar.style.width = `${likePct}%`;
}

function renderView1Forecast() {
  const list = document.getElementById('view1UpdatesList');

  if (list) {
    list.innerHTML = state.activities.slice(0, 7).map((item) => `
      <div class="bg-streamInner border border-streamBorder rounded-xl p-3 space-y-1">
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="px-2 py-0.5 rounded bg-tealRank/15 text-tealRank border border-tealRank/40 font-bold">${escapeHTML(item.tag)}</span>
          <span class="text-streamMuted">${escapeHTML(formatRelativeTime(item.time))}</span>
        </div>
        <p class="text-sm font-semibold text-gray-100 leading-snug">${escapeHTML(item.title)}</p>
      </div>
    `).join('');
  }

  const bestFps = state.builds.find((b) => b.fps !== null)?.fps;
  if (bestFps) setEl('fcPlayableSub', `BEST NOW: ${bestFps} FPS`);
}

function renderDashboardView() {
  const leader = state.builds[0];

  setEl(
    'dashLeaderScore',
    leader ? formatPercent(leader.score) : formatPercent(state.summary.topScore)
  );
  setEl('dashLeaderName', leader ? leader.name : 'Belobug');
  setEl(
    'dashLeaderMeta',
    leader
      ? `${leader.fpsLabel} · Stage: ${leader.milestone} · ${leader.verification}`
      : 'Live telemetry'
  );

  setEl('dashFurthestStage', state.summary.furthestStage);
  setEl(
    'dashTop3Avg',
    state.summary.top3Avg !== null ? `${state.summary.top3Avg.toFixed(1)}%` : 'N/A'
  );
  setEl('dashBootRatio', `${state.summary.bootingCount} / ${state.summary.effortsTracked}`);
  setEl('dashEffortsCount', String(state.summary.effortsTracked));

  const bar = document.getElementById('dashProgressBar');
  const pct = leader?.score ?? state.summary.topScore ?? 0;
  if (bar) bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

  const rowsEl = document.getElementById('raceLeaderboardRows');

  if (rowsEl) {
    const list = state.filterMode === 'public'
      ? state.builds.filter((b) => !b.isPrivate)
      : state.builds;

    rowsEl.innerHTML = list.slice(0, 8).map((b, idx) => {
      const rankColors = ['text-goldRank', 'text-tealRank', 'text-purpleRank'];
      const rankClass = rankColors[idx] || 'text-streamMuted';

      return `
        <div class="bg-streamInner border border-streamBorder/90 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <span class="font-mono font-black text-base w-7 ${rankClass}">#${idx + 1}</span>
            <div class="min-w-0">
              <div class="text-base font-black text-white truncate">${escapeHTML(b.name)}</div>
              <div class="text-xs font-mono text-streamMuted truncate">${escapeHTML(b.repo || 'Community Build')}</div>
            </div>
          </div>
          <div class="flex items-center gap-2.5 shrink-0 font-mono">
            <span class="px-2.5 py-0.5 rounded bg-streamElevated border border-streamBorder text-xs text-gray-200">${escapeHTML(b.milestone)}</span>
            <span class="px-2.5 py-0.5 rounded bg-tealRank/15 border border-tealRank/40 text-xs font-bold text-tealRank">${escapeHTML(b.fpsLabel)}</span>
            <span class="text-base font-black ${rankClass} w-16 text-right">${formatPercent(b.score)}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  const latestPr = state.githubPulls[0];
  if (latestPr) {
    setEl('justMergedPrNum', `#${latestPr.number}`);
    setEl('justMergedTitle', latestPr.title);
    setEl('justMergedRepo', `${latestPr.repo} · ${latestPr.status}`);
    setEl('justMergedTime', formatRelativeTime(latestPr.updatedAt));
  }
}

function renderVoteAndChatView() {
  const contenders = [
    'CGBJ',
    'Belobug',
    'NotNozy',
    'VIctory-NVIDIA',
    'VIctory',
    'XCL'
  ];

  const tally = {};
  contenders.forEach((c) => { tally[c] = 0; });

  Object.values(state.yt.votesByUser).forEach((choice) => {
    tally[choice] = (tally[choice] || 0) + 1;
  });

  const entries = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  const totalVotes = entries.reduce((sum, [, n]) => sum + n, 0);

  const viewersText = state.yt.concurrentViewers !== null
    ? `${state.yt.concurrentViewers.toLocaleString()} watching`
    : 'Live stream';

  setEl('voteViewerCountBadge', `${totalVotes} voters · ${viewersText}`);
  setEl('miniPollTotal', `${totalVotes} VOTES CAST`);

  const fullList = document.getElementById('fullVoteBarsList');

  if (fullList) {
    fullList.innerHTML = entries.map(([name, count], idx) => {
      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
      const barGrad = idx === 0 ? 'from-goldRank to-tealRank' : 'from-purpleRank to-tealRank';

      return `
        <div class="bg-streamInner border border-streamBorder rounded-xl px-3.5 py-2.5">
          <div class="flex items-center justify-between text-sm font-mono mb-1.5">
            <span class="font-black text-white">${idx + 1}. ${escapeHTML(name)}</span>
            <span class="text-tealRank font-bold">${pct}% (${count})</span>
          </div>
          <div class="w-full h-2.5 bg-bgBase rounded-full overflow-hidden">
            <div class="h-full bg-gradient-to-r ${barGrad} transition-all duration-500" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const miniList = document.getElementById('miniPollList');

  if (miniList) {
    miniList.innerHTML = entries.slice(0, 5).map(([name, count]) => {
      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

      return `
        <div>
          <div class="flex justify-between text-xs font-mono mb-1">
            <span class="text-white font-bold">${escapeHTML(name)}</span>
            <span class="text-tealRank font-bold">${pct}%</span>
          </div>
          <div class="w-full h-2 bg-streamInner rounded-full overflow-hidden">
            <div class="h-full bg-tealRank" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  const predList = document.getElementById('topPredictorsList');

  if (predList) {
    const predictors = Object.entries(state.yt.predictorPoints)
      .sort((a, b) => b[1].points - a[1].points)
      .slice(0, 8);

    predList.innerHTML = predictors.length
      ? predictors.map(([user, info], i) => `
          <div class="bg-streamInner border border-streamBorder rounded-xl px-3 py-2 flex items-center justify-between text-xs font-mono">
            <div class="min-w-0">
              <div class="text-sm font-bold text-white truncate">#${i + 1} ${escapeHTML(user)}</div>
              <div class="text-[11px] text-purpleRank">${escapeHTML(info.role)}</div>
            </div>
            <span class="text-goldRank font-black text-sm">${info.points} PTS</span>
          </div>
        `).join('')
      : `<div class="text-xs font-mono text-streamMuted text-center py-8">Chatters who vote with !<span class="text-tealRank">contender</span> earn weekly points here.</div>`;
  }

  renderLiveChatMessages();
}

function renderLiveChatMessages() {
  const box = document.getElementById('liveChatMessagesBox');
  if (!box) return;

  if (!state.yt.chatMessages.length) {
    box.innerHTML =
      `<div class="text-xs font-mono text-streamMuted text-center py-8">Live YouTube chat messages &amp; bot replies (!eta, !leader, !fps) appear here.</div>`;
    return;
  }

  box.innerHTML = state.yt.chatMessages.map((m) => `
    <div class="bg-streamInner border ${m.isBot ? 'border-purpleRank/50' : 'border-streamBorder'} rounded-lg px-3 py-2 text-sm">
      <span class="font-mono font-bold ${m.isBot ? 'text-purpleRank' : m.isMod ? 'text-termGreen' : 'text-tealRank'}">${escapeHTML(m.author)}:</span>
      <span class="text-gray-100 ml-1.5">${escapeHTML(m.text)}</span>
    </div>
  `).join('');

  box.scrollTop = box.scrollHeight;
}

/* ============================================
   GITHUB VIEW
============================================ */
function renderGitHubView() {
  const row = document.getElementById('githubRepoCardsRow');

  const unavailableCards = GITHUB_UNAVAILABLE_REPOS.map((fullName) => ({
    fullName,
    shortName: fullName.split('/')[1],
    unavailable: true
  }));

  const liveCards = CONFIG.githubRepos.map((fullName) => {
    const cached = state.githubReposData.find(
      (repo) => repo.fullName.toLowerCase() === fullName.toLowerCase()
    );

    return cached || {
      fullName,
      shortName: fullName.split('/')[1],
      stars: 0,
      forks: 0,
      openIssues: 0,
      pushedAt: null,
      loading: true
    };
  });

  const cards = [...unavailableCards, ...liveCards];

  if (row) {
    row.className = 'grid grid-cols-6 gap-2.5 shrink-0';

    row.innerHTML = cards.map((r) => {
      if (r.unavailable) {
        return `
          <div class="bg-streamCard/90 border border-red-500/40 rounded-xl p-3 font-mono">
            <div class="text-sm font-black text-white truncate">${escapeHTML(r.shortName)}</div>
            <div class="flex items-center justify-between text-xs mt-2">
              <span class="text-streamMuted font-bold">★ N/A</span>
              <span class="text-streamMuted font-bold">FORKS N/A</span>
            </div>
            <div class="text-[11px] text-red-400 font-bold mt-1.5 truncate">
              GITHUB UNAVAILABLE
            </div>
          </div>
        `;
      }

      return `
        <div class="bg-streamCard/90 border border-streamBorder rounded-xl p-3 font-mono">
          <div class="text-sm font-black text-white truncate">${escapeHTML(r.shortName)}</div>
          <div class="flex items-center justify-between text-xs mt-2">
            <span class="text-goldRank font-bold">★ ${escapeHTML(formatCompact(r.stars))}</span>
            <span class="text-tealRank font-bold">FORKS ${escapeHTML(formatCompact(r.forks))}</span>
          </div>
          <div class="text-[11px] text-streamMuted mt-1 truncate">
            ${r.pushedAt
              ? `Updated ${escapeHTML(formatRelativeTime(r.pushedAt))}`
              : state.githubRateLimited
                ? 'Rate limited (add token in YT/API)'
                : r.loading
                  ? 'Syncing GitHub...'
                  : 'Waiting for update...'}
          </div>
        </div>
      `;
    }).join('');
  }

  const grid = document.getElementById('githubPrGrid');

  if (grid) {
    if (!state.githubPulls.length) {
      const msg = state.githubRateLimited
        ? 'GitHub API rate limit reached (403). Add a GitHub token in YT / API or wait for rate-limit reset.'
        : 'Loading live pull requests from the four tracked GitHub repositories...';

      grid.innerHTML = `
        <div class="col-span-2 text-base font-mono text-streamMuted text-center py-8">
          ${escapeHTML(msg)}
        </div>
      `;
      return;
    }

    grid.className = 'flex-1 overflow-y-auto grid grid-cols-2 gap-3 pr-1';

    grid.innerHTML = state.githubPulls.slice(0, 8).map((pr) => {
      const merged = pr.status === 'MERGED';
      const badge = merged
        ? 'bg-purpleRank/25 text-purpleRank border-purpleRank/60'
        : 'bg-termGreen/25 text-termGreen border-termGreen/60';

      return `
        <div class="bg-streamInner border border-streamBorder/95 rounded-xl px-4 py-3 flex flex-col justify-between gap-1.5 shadow-md">
          <div class="flex items-center justify-between gap-2 font-mono">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="px-2.5 py-0.5 rounded border font-black text-xs tracking-wider uppercase shrink-0 ${badge}">${escapeHTML(pr.status)}</span>
              <span class="text-goldRank font-black text-lg shrink-0">#${pr.number}</span>
              <span class="text-tealRank font-extrabold text-sm truncate">${escapeHTML(pr.shortRepo)}</span>
            </div>
            <span class="text-xs text-streamMuted font-semibold shrink-0">${escapeHTML(formatRelativeTime(pr.updatedAt))}</span>
          </div>
          <div class="text-lg font-black text-white leading-snug line-clamp-2">${escapeHTML(pr.title)}</div>
          <div class="text-xs font-mono text-gray-300">by <span class="text-white font-bold">${escapeHTML(pr.author)}</span></div>
        </div>
      `;
    }).join('');
  }
}

function renderSpotlightView() {
  if (!state.builds.length) return;

  const idx = state.spotlightProjectIndex % state.builds.length;
  const b = state.builds[idx];

  setEl('spotRankBadge', `#${idx + 1} IN THE RACE · ${b.tier.toUpperCase()}`);
  setEl('spotProjectName', b.name);
  setEl('spotProjectRepo', b.repo ? `github.com/${b.repo}` : 'Community Build');
  setEl('spotProjectSummary', b.summary);
  setEl('spotProjectScore', formatPercent(b.score));
  setEl('spotProjectMilestone', `STAGE: ${b.milestone.toUpperCase()}`);
  setEl('spotStatFps', b.fpsLabel);

  setEl(
    'spotStatRender',
    validMetric(b.gta?.render) !== null ? `${Math.round(b.gta.render * 100)}%` : 'ACTIVE'
  );
  setEl(
    'spotStatStory',
    validMetric(b.gta?.story) !== null ? `${Math.round(b.gta.story * 100)}%` : 'ACTIVE'
  );

  const unavailableRepo = b.repo && GITHUB_UNAVAILABLE_REPOS.includes(b.repo);
  const ghCard = state.githubReposData.find(
    (r) => b.repo && r.fullName.toLowerCase() === b.repo.toLowerCase()
  );

  setEl(
    'spotStatStars',
    unavailableRepo ? 'N/A' : ghCard ? ghCard.stars.toLocaleString() : 'N/A'
  );

  const worksEl = document.getElementById('spotWorksList');
  if (worksEl) {
    worksEl.innerHTML = b.highlights.map((h) =>
      `<li class="bg-streamInner border border-streamBorder rounded-lg px-3 py-2">✓ ${escapeHTML(h)}</li>`
    ).join('');
  }

  const blockersEl = document.getElementById('spotBlockersList');
  if (blockersEl) {
    blockersEl.innerHTML = b.blockers.map((bl) =>
      `<li class="bg-streamInner border border-streamBorder rounded-lg px-3 py-2">✕ ${escapeHTML(bl)}</li>`
    ).join('');
  }

  const steps = [
    'Exe runs',
    'First frame',
    'Main menu',
    'In-game',
    'Playable',
    'Complete'
  ];

  const currentStepIdx = steps.indexOf(b.milestone);
  const timelineEl = document.getElementById('spotTimelineSteps');

  if (timelineEl) {
    timelineEl.innerHTML = steps.map((step, sIdx) => {
      const done = sIdx <= currentStepIdx;

      return `
        <div class="rounded-xl border px-3 py-2 flex items-center justify-between ${done ? 'bg-termGreen/15 border-termGreen/50 text-white font-bold' : 'bg-streamInner border-streamBorder text-streamMuted'}">
          <span class="truncate">${step}</span>
          <span>${done ? '✓' : '·'}</span>
        </div>
      `;
    }).join('');
  }

  const artEl = document.getElementById('spotlightArtworkImg');
  if (artEl) {
    const artPool = ['./gta5.jpg', './gta6.jpg', './gta4.jpg', './gta1.jpg', './gta3.jpg'];
    artEl.src = artPool[idx % artPool.length];
  }
}

function renderTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;

  const items = [];

  if (state.builds[0]) {
    items.push(
      `#1 LEADER: ${state.builds[0].name} (${formatPercent(state.builds[0].score)} · ${state.builds[0].fpsLabel})`
    );
  }

  state.activities.slice(0, 5).forEach((a) => {
    items.push(`${a.tag}: ${a.title}`);
  });

  state.githubPulls.slice(0, 4).forEach((p) => {
    items.push(`GITHUB ${p.status}: ${p.shortRepo} #${p.number} — ${p.title}`);
  });

  const html = items.map((t) =>
    `<span class="mx-6 inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tealRank"></span>${escapeHTML(t)}</span>`
  ).join('');

  track.innerHTML = html + html;
}

function renderAllViews() {
  renderGoalsBar();
  renderView1Forecast();
  renderDashboardView();
  renderVoteAndChatView();
  renderGitHubView();
  renderSpotlightView();
  renderTicker();
}

/* ============================================
   SCENES, CLOCK, SLIDESHOW & EVENTS
============================================ */
function updateElapsedReleaseDisplay() {
  if (!state.executableReleaseMs) return;

  const elapsed = Math.max(0, Date.now() - state.executableReleaseMs);

  const d = Math.floor(elapsed / 86400000);
  const h = Math.floor((elapsed % 86400000) / 3600000);
  const m = Math.floor((elapsed % 3600000) / 60000);
  const s = Math.floor((elapsed % 60000) / 1000);

  setEl('fcDays', String(d).padStart(2, '0'));
  setEl('fcHours', String(h).padStart(2, '0'));
  setEl('fcMins', String(m).padStart(2, '0'));
  setEl('fcSecs', String(s).padStart(2, '0'));

  setEl(
    'dashEtaCompact',
    `${String(d).padStart(2, '0')}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`
  );

  setEl(
    'eyeOutForCountdown',
    `${String(d).padStart(2, '0')}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`
  );
}

function switchScene(targetIdx, withSplash = true) {
  const nextIdx = ((targetIdx % 5) + 5) % 5;
  const splash = document.getElementById('sceneSplashOverlay');

  setEl('splashSceneLabel', SCENE_NAMES[nextIdx]);

  if (withSplash && splash) {
    splash.classList.remove('opacity-0');

    setTimeout(() => {
      applySceneVisibility(nextIdx);

      setTimeout(() => {
        splash.classList.add('opacity-0');
      }, 420);
    }, 320);
  } else {
    applySceneVisibility(nextIdx);
  }
}

function applySceneVisibility(idx) {
  state.currentScene = idx;
  state.sceneElapsed = 0;

  for (let i = 0; i < 5; i++) {
    const view = document.getElementById(`view-${i}`);
    if (view) view.classList.toggle('hidden', i !== idx);
  }

  document.querySelectorAll('.scene-pill').forEach((pill) => {
    const pIdx = Number(pill.dataset.sceneIdx);

    pill.className = pIdx === idx
      ? 'scene-pill px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-tealRank text-bgBase cursor-pointer'
      : 'scene-pill px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-cardElevated text-slateRank hover:text-white cursor-pointer';
  });
}

function startBroadcastClock() {
  updateElapsedReleaseDisplay();

  setInterval(() => {
    const now = new Date();

    setEl('liveUtcClock', now.toISOString().substring(11, 19));
    setEl('liveUtcDate', `UTC · ${now.toUTCString().substring(0, 16).toUpperCase()}`);

    updateElapsedReleaseDisplay();

    state.secondsUntilScan -= 1;

    if (state.secondsUntilScan <= 0) {
      state.secondsUntilScan = CONFIG.portwatchSyncSeconds;
      fetchPortWatch();
      fetchYouTubeChannelStats();
      fetchYouTubeStreamVideoStats();
    }

    setEl('nextScanCountdown', `0:${String(state.secondsUntilScan).padStart(2, '0')}`);

    if (state.autoRotate) {
      state.sceneElapsed += 1;

      const pct = Math.min(100, (state.sceneElapsed / CONFIG.sceneRotateSeconds) * 100);
      const bar = document.getElementById('sceneRotateProgress');
      if (bar) bar.style.width = `${pct}%`;

      if (state.sceneElapsed >= CONFIG.sceneRotateSeconds) {
        if (state.currentScene === 4 && state.builds.length > 1) {
          state.spotlightProjectIndex = (state.spotlightProjectIndex + 1) % state.builds.length;
        }
        switchScene(state.currentScene + 1, true);
      }
    }
  }, 1000);

  setInterval(fetchGitHubTelemetry, CONFIG.githubSyncSeconds * 1000);
}

function cycleGtaBackground() {
  activeBgSlideIndex = (activeBgSlideIndex + 1) % gtaBackgroundScenes.length;
  const scene = gtaBackgroundScenes[activeBgSlideIndex];

  const slideA = document.getElementById('gtaBgSlideA');
  const slideB = document.getElementById('gtaBgSlideB');
  if (!slideA || !slideB) return;

  const incoming = useSlideA ? slideB : slideA;
  const outgoing = useSlideA ? slideA : slideB;

  incoming.style.backgroundImage = `url("${scene.src}")`;
  incoming.classList.add('is-active');
  outgoing.classList.remove('is-active');

  useSlideA = !useSlideA;
}

function resizeStage() {
  const stage = document.getElementById('stage');
  if (!stage) return;

  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  stage.style.transform = `scale(${scale})`;
}

function applyTheme(theme) {
  state.theme = theme;
  document.body.setAttribute('data-theme', theme);

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    const active = btn.dataset.themeChoice === theme;

    btn.className = active
      ? 'theme-btn px-2 py-0.5 rounded-full font-bold bg-gradient-to-r from-tealRank to-goldRank text-bgBase cursor-pointer'
      : 'theme-btn px-2 py-0.5 rounded-full font-semibold text-slateRank hover:text-white cursor-pointer';
  });
}

function setOperatorAvatar(src, persist = false) {
  const target = src || './kirito.png';

  const img = document.getElementById('operatorProfileAvatar');
  const prev = document.getElementById('avatarPreviewImg');

  if (img) img.src = target;
  if (prev) prev.src = target;

  if (persist) {
    try {
      if (src) {
        localStorage.setItem('kazuto_custom_avatar', src);
      } else {
        localStorage.removeItem('kazuto_custom_avatar');
      }
    } catch (e) {}
  }
}

function bindEvents() {
  window.addEventListener('resize', resizeStage);

  document.querySelectorAll('.scene-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      switchScene(Number(pill.dataset.sceneIdx), true);
    });
  });

  document.getElementById('toggleAutoRotateBtn')?.addEventListener('click', (e) => {
    state.autoRotate = !state.autoRotate;
    e.currentTarget.textContent = state.autoRotate ? 'AUTO: ON' : 'AUTO: PAUSED';
    e.currentTarget.className = state.autoRotate
      ? 'px-2.5 py-1.5 rounded-lg bg-bgBase/90 border border-borderSubtle text-xs font-mono font-bold text-termGreen cursor-pointer'
      : 'px-2.5 py-1.5 rounded-lg bg-bgBase/90 border border-borderSubtle text-xs font-mono font-bold text-goldRank cursor-pointer';
  });

  document.getElementById('forceSyncBtn')?.addEventListener('click', () => {
    state.secondsUntilScan = CONFIG.portwatchSyncSeconds;
    fetchPortWatch();
    fetchGitHubTelemetry();
    fetchYouTubeChannelStats();
    fetchYouTubeStreamVideoStats();
  });

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeChoice);
    });
  });

  document.getElementById('filterAllBtn')?.addEventListener('click', () => {
    state.filterMode = 'all';
    renderDashboardView();
  });

  document.getElementById('filterPublicBtn')?.addEventListener('click', () => {
    state.filterMode = 'public';
    renderDashboardView();
  });

  document.getElementById('nextSpotlightProjectBtn')?.addEventListener('click', () => {
    if (!state.builds.length) return;
    state.spotlightProjectIndex = (state.spotlightProjectIndex + 1) % state.builds.length;
    renderSpotlightView();
  });

  document.getElementById('testChatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('testChatInput');
    if (!input || !input.value.trim()) return;

    handleIncomingChatMessage('Kazuto_Kirigaya', input.value.trim(), true);
    input.value = '';
  });

  const modal = document.getElementById('configModal');

  document.getElementById('openConfigBtn')?.addEventListener('click', () => {
    document.getElementById('ytApiKeyInput').value = state.yt.apiKey;
    document.getElementById('ytChannelInput').value = state.yt.channelInput;
    document.getElementById('ytVideoIdInput').value = state.yt.videoId;
    document.getElementById('ytSubGoalInput').value = state.yt.subGoal;

    const likeGoalEl = document.getElementById('ytLikeGoalInput');
    if (likeGoalEl) likeGoalEl.value = state.yt.likeGoal;

    const ghTokenEl = document.getElementById('ghTokenInput');
    if (ghTokenEl) ghTokenEl.value = state.githubToken;

    document.getElementById('customJsonInput').value = state.customJsonUrl;
    modal?.classList.remove('hidden');
  });

  document.getElementById('closeConfigBtn')?.addEventListener('click', () => {
    modal?.classList.add('hidden');
  });

  document.getElementById('saveSettingsBtn')?.addEventListener('click', () => {
    state.yt.apiKey = document.getElementById('ytApiKeyInput').value.trim();
    state.yt.channelInput = document.getElementById('ytChannelInput').value.trim();
    state.yt.videoId = document.getElementById('ytVideoIdInput').value.trim();
    state.yt.subGoal = Math.max(1, Number(document.getElementById('ytSubGoalInput').value) || 500);

    const likeGoalEl = document.getElementById('ytLikeGoalInput');
    if (likeGoalEl) {
      state.yt.likeGoal = Math.max(1, Number(likeGoalEl.value) || 200);
    }

    const ghTokenEl = document.getElementById('ghTokenInput');
    if (ghTokenEl) {
      state.githubToken = ghTokenEl.value.trim();
    }

    state.customJsonUrl = document.getElementById('customJsonInput').value.trim();

    saveSettingsToStorage();
    renderGoalsBar();
    setEl('modalStatusMsg', 'Saved! Syncing YouTube, GitHub & PortWatch...');

    fetchPortWatch();
    fetchGitHubTelemetry();
    fetchYouTubeChannelStats();
    initYouTubeLiveChat();
  });

  document.getElementById('resetVotesBtn')?.addEventListener('click', () => {
    state.yt.votesByUser = {};
    state.yt.predictorPoints = {};
    saveVotesToStorage();
    renderVoteAndChatView();
    renderDashboardView();
    setEl('modalStatusMsg', 'Votes and predictor points reset.');
  });

  const avatarModal = document.getElementById('avatarModal');

  document.getElementById('operatorProfileAvatar')?.addEventListener('click', () => {
    avatarModal?.classList.remove('hidden');
  });

  document.getElementById('closeAvatarModalBtn')?.addEventListener('click', () => {
    avatarModal?.classList.add('hidden');
  });

  document.getElementById('pickAvatarFileBtn')?.addEventListener('click', () => {
    document.getElementById('avatarFileInput')?.click();
  });

  document.getElementById('avatarFileInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setOperatorAvatar(reader.result, true);
      }
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('applyAvatarUrlBtn')?.addEventListener('click', () => {
    const val = document.getElementById('customAvatarUrlInput')?.value.trim();
    if (val) setOperatorAvatar(val, true);
  });

  document.getElementById('resetAvatarBtn')?.addEventListener('click', () => {
    setOperatorAvatar('', true);
  });
}

/* ============================================
   BOOT
============================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadSavedSettings();

  resizeStage();
  applyTheme(state.theme);
  setOperatorAvatar(state.customAvatarSrc, false);

  const slideA = document.getElementById('gtaBgSlideA');
  if (slideA) {
    slideA.style.backgroundImage = `url("${gtaBackgroundScenes[0].src}")`;
  }

  setInterval(cycleGtaBackground, CONFIG.backgroundInterval);

  bindEvents();
  applySceneVisibility(0);
  renderAllViews();

  fetchPortWatch();
  fetchGitHubTelemetry();
  fetchYouTubeChannelStats();
  initYouTubeLiveChat();

  startBroadcastClock();
});