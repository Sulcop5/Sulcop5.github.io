export const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const fmtDate = (d) => (d ? String(d).replaceAll("-", ".") : "—");
export const attachment = (n) => (n.pdf?.toLowerCase().endsWith(".png") ? "PNG" : "PDF");
export const readTime = (n) => Math.max(1, Math.round(n.words / 220));
export const byRecent = (a, b) =>
  String(b.updated || b.created || "").localeCompare(String(a.updated || a.created || ""));
export const courses = {
  数学通修: ["数学分析", "线性代数", "概率统计", "复变函数"],
  五小力学: ["力学", "热学", "电磁学", "光学", "原子物理"],
  四大力学: ["理论力学", "电动力学", "量子力学", "热力学与统计物理"],
};

export const noteURL = (n) => "/Notes/n/" + encodeURIComponent(n.slug) + "/";
export const sectionURL = (n, id) => noteURL(n) + "#" + encodeURIComponent(id);
export function courseGroups(folders) {
  const assigned = new Set(Object.values(courses).flat());
  return Object.entries({ ...courses, 其他课程: folders.filter((f) => !assigned.has(f)) })
    .map(([label, items]) => [label, items.filter((f) => folders.includes(f))])
    .filter(([, items]) => items.length);
}
export function decodeRoute(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
