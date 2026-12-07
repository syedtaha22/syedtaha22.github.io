// Public repositories from the GitHub REST API, as a searchable card grid under three tabs:
//
//   Active   - pushed to within the last 6 months, has a description
//   Inactive - last push more than 6 months ago
//   Other    - no description set, regardless of activity
//
// Forks and archived repositories are left out. The API is used without authentication, which
// allows 60 requests per hour for each address.
(() => {
  const USERNAME = "syedtaha22";
  const SIX_MONTHS_MS = 1000 * 60 * 60 * 24 * 30 * 6;
  const LANG_COLORS = {
    "C++": "#f34b7d",
    C: "#555555",
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    "Jupyter Notebook": "#DA5B0B",
    Assembly: "#6E4C13",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Rust: "#dea584",
    Go: "#00ADD8",
    Shell: "#89e051",
    CMake: "#DA3434",
  };

  const tabBar = document.querySelector(".tabs");
  const indicator = tabBar.querySelector(".tab-indicator");
  const tabs = [...tabBar.querySelectorAll(".tab")];
  const search = document.querySelector("#repo-search");
  const status = document.querySelector("#repos-status");
  const results = document.querySelector("#repos-results");

  let repos = null;
  let activeTab = "active";

  function timeAgo(date, now) {
    const days = Math.floor((now - new Date(date).getTime()) / 86400000);
    if (days < 1) return "today";
    if (days < 30) return `${days}d ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo ago`;
    return `${Math.floor(months / 12)}y ago`;
  }

  function classify(repo, now) {
    if (!repo.description) return "other";
    return now - new Date(repo.pushed_at).getTime() > SIX_MONTHS_MS ? "inactive" : "active";
  }

  /** Creates an element with a class and, optionally, text. */
  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function card(repo) {
    const link = element("a", "repo-card");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(element("span", "repo-name", repo.name));
    if (repo.description) link.append(element("p", "repo-desc", repo.description));

    const meta = element("div", "repo-meta");
    if (repo.language) {
      const language = element("span");
      const dot = element("span", "lang-dot");
      dot.style.background = LANG_COLORS[repo.language] || "#999";
      language.append(dot, repo.language);
      meta.append(language);
    }
    if (repo.stargazers_count > 0) {
      meta.append(element("span", "", `★ ${repo.stargazers_count}`));
    }
    meta.append(element("span", "", repo.ago));
    link.append(meta);

    if (repo.bucket === "inactive") link.append(element("span", "inactive-flag", "Inactive"));
    return link;
  }

  function render() {
    if (!repos) return;
    const query = search.value.trim().toLowerCase();
    const visible = repos.filter(
      (repo) =>
        repo.bucket === activeTab &&
        (repo.name.toLowerCase().includes(query) ||
          (repo.description || "").toLowerCase().includes(query)),
    );

    if (visible.length === 0) {
      results.replaceChildren(element("p", "prose", "No repositories match here."));
      return;
    }
    const grid = element("div", "repo-grid");
    grid.append(...visible.map(card));
    results.replaceChildren(grid);
  }

  /** Puts the sliding pill behind the active tab. */
  function placeIndicator() {
    const tab = tabs.find((item) => item.dataset.key === activeTab);
    indicator.style.left = `${tab.offsetLeft}px`;
    indicator.style.width = `${tab.offsetWidth}px`;
  }

  function select(key) {
    activeTab = key;
    tabs.forEach((tab) => {
      const active = tab.dataset.key === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    placeIndicator();
    render();
  }

  tabs.forEach((tab) => tab.addEventListener("click", () => select(tab.dataset.key)));
  search.addEventListener("input", render);

  // The pill is first placed without a transition, so that it does not slide in from the corner.
  // Tabs are watched because their counts and the font change their widths.
  indicator.style.transition = "none";
  const observer = new ResizeObserver(placeIndicator);
  observer.observe(tabBar);
  tabs.forEach((tab) => observer.observe(tab));
  placeIndicator();
  requestAnimationFrame(() => requestAnimationFrame(() => (indicator.style.transition = "")));

  fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`, {
    headers: { Accept: "application/vnd.github+json" },
  })
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);
      return response.json();
    })
    .then((data) => {
      const now = Date.now();
      repos = data
        .filter((repo) => !repo.fork && !repo.archived)
        .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
        .map((repo) => ({
          ...repo,
          bucket: classify(repo, now),
          ago: timeAgo(repo.pushed_at, now),
        }));

      const noun = repos.length === 1 ? "repository" : "repositories";
      status.textContent = `${repos.length} public ${noun}.`;
      tabs.forEach((tab) => {
        const total = repos.filter((repo) => repo.bucket === tab.dataset.key).length;
        // Directly after the label, so that the space between them comes from the style alone.
        tab.querySelector(".tab-label").after(element("span", "tab-count", String(total)));
      });
      render();
    })
    .catch((error) => {
      console.error(error);
      status.textContent =
        "Couldn't reach the GitHub API right now. Browse the repositories directly on GitHub.";
    });
})();
