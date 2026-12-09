import { writeFileSync } from 'node:fs';

const GITHUB_USER = 'Patoma89';
const EXCLUDED_REPOS = new Set(['netpulse', 'patoma89.github.io', 'patoma89']);
const OUTPUT_PATH = process.argv[2] || 'catalog.json';

function buildHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Patoma89-App-Center-Bot'
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJson(url, headers) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} for ${url}: ${body.slice(0, 200)}`);
  }
  return res.json();
}

async function main() {
  const headers = buildHeaders();

  const [rawProfile, rawRepos] = await Promise.all([
    fetchJson(`https://api.github.com/users/${GITHUB_USER}`, headers),
    fetchJson(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, headers)
  ]);

  if (!Array.isArray(rawRepos)) {
    throw new Error('GitHub repos response is not an array');
  }

  const profile = {
    login: rawProfile.login || GITHUB_USER,
    name: rawProfile.name || null,
    bio: rawProfile.bio || null,
    avatar_url: rawProfile.avatar_url || '',
    html_url: rawProfile.html_url || `https://github.com/${GITHUB_USER}`
  };

  const repos = rawRepos
    .filter(r => r && r.name && !r.fork && !r.archived && !EXCLUDED_REPOS.has(r.name.toLowerCase()))
    .map(r => ({
      name: r.name,
      description: r.description || null,
      language: r.language || null,
      topics: Array.isArray(r.topics) ? r.topics : [],
      homepage: r.homepage || null,
      html_url: r.html_url,
      pushed_at: r.pushed_at,
      fork: Boolean(r.fork),
      archived: Boolean(r.archived),
      license: r.license ? { spdx_id: r.license.spdx_id } : null
    }));

  const releaseEntries = await Promise.all(
    repos.map(async repo => {
      const rels = await fetchJson(
        `https://api.github.com/repos/${GITHUB_USER}/${repo.name}/releases?per_page=3`,
        headers
      );
      if (!Array.isArray(rels)) return [repo.name, []];
      const published = rels
        .filter(rel => rel && !rel.draft)
        .map(rel => ({
          tag_name: rel.tag_name,
          name: rel.name,
          published_at: rel.published_at,
          html_url: rel.html_url,
          body: rel.body || '',
          assets: Array.isArray(rel.assets)
            ? rel.assets.map(a => ({
                name: a.name,
                size: a.size,
                browser_download_url: a.browser_download_url
              }))
            : []
        }));
      return [repo.name, published];
    })
  );

  const releasesMap = {};
  for (const [repoName, rels] of releaseEntries) {
    if (rels.length > 0) {
      releasesMap[repoName] = rels;
    }
  }

  if (Object.keys(releasesMap).length === 0) {
    throw new Error('No published releases fetched from GitHub API; aborting catalog write');
  }

  const catalog = {
    generated_at: new Date().toISOString(),
    user: GITHUB_USER,
    profile,
    repos,
    releasesMap
  };

  writeFileSync(OUTPUT_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

  console.log(`Catalog written to ${OUTPUT_PATH} (${repos.length} repos):`);
  for (const repo of repos) {
    const rels = releasesMap[repo.name];
    const latestTag = rels && rels[0] ? rels[0].tag_name : 'no-releases';
    console.log(`  - ${repo.name}: ${latestTag}`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
