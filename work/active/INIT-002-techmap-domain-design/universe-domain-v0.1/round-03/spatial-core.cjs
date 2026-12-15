/* 试验用纯逻辑：身份解析、可见前沿和关系投影不依赖DOM或绘图库。 */
function createUniverse(data) {
  const units = new Map(data.units.map(u => [u.id, u]));
  const parent = new Map(data.placements.map(p => [p.unitId, p.parentId]));
  const children = new Map(data.units.map(u => [u.id, []]));
  for (const [id, p] of parent) if (p) children.get(p).push(id);
  const redirects = new Map((data.identityResolutions || []).map(r => [r.oldId, r.canonicalId]));
  const resolve = id => redirects.get(id) || id;
  const path = id => { const out = []; for (let n = resolve(id); n; n = parent.get(n)) out.unshift(n); return out; };
  const rootOf = id => path(id)[0];
  const descendants = id => { const out = []; const visit = n => { out.push(n); for (const c of children.get(n)) visit(c); }; visit(resolve(id)); return out; };
  const semanticEndpoints = new Set(data.relations.flatMap(r => [r.source, r.target]));
  function frontier(expanded) {
    const out = [];
    const visit = id => { if (expanded.has(id) && children.get(id).length) { if (semanticEndpoints.has(id)) out.push(id); children.get(id).forEach(visit); } else out.push(id); };
    [...data.roots, ...data.sharedUnits].forEach(visit);
    return out;
  }
  function representative(id, expanded) {
    for (const n of path(id)) if (!expanded.has(n) && children.get(n).length) return n;
    return resolve(id);
  }
  function project(expanded, family = '', relationIds = null) {
    const groups = new Map();
    for (const r of data.relations) {
      if ((family && r.family !== family) || (relationIds && !relationIds.has(r.id))) continue;
      const a = representative(r.source, expanded), b = representative(r.target, expanded);
      if (a === b) continue;
      const key = [a, b, r.family].join('|');
      if (!groups.has(key)) groups.set(key, {source: a, target: b, family: r.family, relationIds: [], scopes: []});
      const group = groups.get(key);
      group.relationIds.push(r.id); group.scopes.push(r.scope);
    }
    return [...groups.values()];
  }
  function search(q) {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const matches = [...units.values()].filter(u => [u.id, u.name, ...(u.aliases || [])].some(x => x.toLowerCase().includes(query)));
    for (const [old, target] of redirects) if (old.toLowerCase() === query && !matches.some(u => u.id === target)) matches.unshift(units.get(target));
    return matches;
  }
  // 由实际后代数量决定尺度；每个星点对应一个真实单元，无装饰性知识节点。
  const radii = new Map();
  function radius(id) {
    if (radii.has(id)) return radii.get(id);
    const kids = children.get(id);
    const value = !kids.length ? 6 : kids.length === 1 ? radius(kids[0]) + 16 : Math.sqrt(kids.reduce((a, k) => a + (radius(k) + 12) ** 2, 0)) * 1.32;
    radii.set(id, value); return value;
  }
  const positions = new Map();
  function place(id, x, y) {
    positions.set(id, {x, y});
    const kids = children.get(id);
    if (kids.length === 1) return place(kids[0], x + 8, y + 8);
    const total = kids.reduce((s, k) => s + radius(k) + 12, 0);
    let angle = -Math.PI / 2;
    for (const child of kids) {
      const span = (radius(child) + 12) / total * Math.PI * 2;
      const orbit = Math.max(radius(id) - radius(child) - 12, radius(id) * .45);
      place(child, x + Math.cos(angle + span / 2) * orbit, y + Math.sin(angle + span / 2) * orbit);
      angle += span;
    }
  }
  const foundations = new Set(['linear-algebra', 'probability', 'calculus', 'opt', 'numerical-computation', 'data-structures']);
  const roots = [...data.roots, ...data.sharedUnits];
  const ordered = [...roots.filter(id => !foundations.has(id)), ...roots.filter(id => foundations.has(id))];
  // 分行是实验布局，基础体系用相邻行与颜色区分，不冻结全局层级。
  let x = 0, y = 0, rowHeight = 0;
  for (const id of ordered) {
    const r = radius(id);
    if (x && x + r * 2 > 3000) { x = 0; y += rowHeight + 180; rowHeight = 0; }
    place(id, x + r, y + r); x += r * 2 + 140; rowHeight = Math.max(rowHeight, r * 2);
  }
  return {units, parent, children, path, rootOf, descendants, resolve, frontier, representative, project, search, positions, radius, foundations};
}
if (typeof module !== 'undefined') module.exports = {createUniverse};
