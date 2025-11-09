export const analyzeIssues = (issues) => {
  const openCount = issues.filter(i => i.state === "open").length;
  const closedCount = issues.filter(i => i.state === "closed").length;

  // Top contributors (issue creators)
  const contributors = {};
  issues.forEach(i => {
    const user = i.user?.login || "unknown";
    contributors[user] = (contributors[user] || 0) + 1;
  });
  const topContributors = Object.entries(contributors).sort((a,b)=>b[1]-a[1]).slice(0,5);

  // Top labels
  const labels = {};
  issues.forEach(i => {
    (i.labels || []).forEach(l => {
      labels[l.name] = (labels[l.name] || 0) + 1;
    });
  });
  const topLabels = Object.entries(labels).sort((a,b)=>b[1]-a[1]).slice(0,5);

  // Issues per month (created_at)
  const perMonth = {};
  issues.forEach(i => {
    const m = new Date(i.created_at).toISOString().slice(0,7); // YYYY-MM
    perMonth[m] = (perMonth[m] || 0) + 1;
  });
  const issuesPerMonth = Object.keys(perMonth).sort().map(k=>({ month:k, count: perMonth[k] }));

  return {
    openCount,
    closedCount,
    topContributors,
    topLabels,
    issuesPerMonth
  };
};
