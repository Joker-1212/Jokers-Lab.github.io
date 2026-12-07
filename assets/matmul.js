async function showLatestCommit() {
  const activity = document.getElementById("matmul-activity");
  const repository = activity.dataset.repository;
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/commits?per_page=1`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return;
    const [latest] = await response.json();
    if (!latest) return;
    const link = document.createElement("a");
    link.href = `https://github.com/${repository}/commit/${latest.sha}`;
    link.textContent = latest.commit.message.split("\n", 1)[0] || latest.sha.slice(0, 7);
    activity.replaceChildren("最近提交 · ", link);
  } catch {
    // Keep the rendered history link and fallback text when the API is unavailable.
  }
}

showLatestCommit();
