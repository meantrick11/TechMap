export function buildAggregationIndex(knowledge) {
  const regions = knowledge.regions ?? [];
  const entities = knowledge.entities ?? [];
  const relations = knowledge.relations ?? [];
  const regionById = new Map(regions.map((region) => [region.id, region]));
  const entityById = new Map(entities.map((entity) => [entity.id, entity]));
  const relationById = new Map(relations.map((relation) => [relation.id, relation]));
  const childrenByRegion = new Map();
  const entitiesByRegion = new Map();

  for (const region of regions) {
    childrenByRegion.set(region.id, []);
    entitiesByRegion.set(region.id, []);
  }
  for (const region of regions) {
    if (region.parentId && childrenByRegion.has(region.parentId)) {
      childrenByRegion.get(region.parentId).push(region);
    }
  }
  for (const entity of entities) {
    if (entitiesByRegion.has(entity.anchorRegionId)) {
      entitiesByRegion.get(entity.anchorRegionId).push(entity);
    }
  }

  const topLevelRegions = regions.filter((region) => !region.parentId);
  const rootCache = new Map();
  const descendantCache = new Map();

  function rootRegionId(regionId) {
    if (rootCache.has(regionId)) return rootCache.get(regionId);
    let current = regionById.get(regionId);
    while (current?.parentId) current = regionById.get(current.parentId);
    const rootId = current?.id ?? null;
    rootCache.set(regionId, rootId);
    return rootId;
  }

  function ancestorIds(regionId) {
    const ids = [];
    let current = regionById.get(regionId);
    while (current?.parentId) {
      current = regionById.get(current.parentId);
      if (current) ids.unshift(current.id);
    }
    return ids;
  }

  function descendantCount(regionId) {
    if (descendantCache.has(regionId)) return descendantCache.get(regionId);
    const children = childrenByRegion.get(regionId) ?? [];
    const directEntities = entitiesByRegion.get(regionId) ?? [];
    let count = children.length + directEntities.length;
    for (const child of children) count += descendantCount(child.id);
    descendantCache.set(regionId, count);
    return count;
  }

  function directChildCount(regionId) {
    return (
      (childrenByRegion.get(regionId)?.length ?? 0) +
      (entitiesByRegion.get(regionId)?.length ?? 0)
    );
  }

  function breadcrumb(focusRegionId) {
    const crumbs = [{ id: null, name: "宇宙" }];
    if (!focusRegionId) return crumbs;
    for (const id of ancestorIds(focusRegionId)) {
      const region = regionById.get(id);
      if (region) crumbs.push({ id, name: region.name });
    }
    const focus = regionById.get(focusRegionId);
    if (focus) crumbs.push({ id: focus.id, name: focus.name });
    return crumbs;
  }

  function nearestVisibleRegion(regionId, visibleRegionIds) {
    let current = regionById.get(regionId);
    while (current) {
      if (visibleRegionIds.has(current.id)) return current.id;
      current = current.parentId ? regionById.get(current.parentId) : null;
    }
    return null;
  }

  return {
    regions,
    entities,
    relations,
    regionById,
    entityById,
    relationById,
    childrenByRegion,
    entitiesByRegion,
    topLevelRegions,
    rootRegionId,
    ancestorIds,
    descendantCount,
    directChildCount,
    breadcrumb,
    nearestVisibleRegion,
  };
}

// 局部视图只展开直接内容，按真实关系补充外部入口；卡片共现不生成关系。
export function getExplorationState(index, view) {
  const regionIds = new Set();
  const entityIds = new Set();
  let primaryIds;
  if (view.type === "overview") {
    index.topLevelRegions.forEach(item => regionIds.add(item.id));
  } else if (view.type === "region") {
    (index.childrenByRegion.get(view.id) ?? []).forEach(item => regionIds.add(item.id));
    (index.entitiesByRegion.get(view.id) ?? []).forEach(item => entityIds.add(item.id));
  } else if (view.type === "entity") {
    const entity = index.entityById.get(view.id);
    if (entity) {
      (index.entitiesByRegion.get(entity.anchorRegionId) ?? []).forEach(item => entityIds.add(item.id));
      for (const relation of index.relations) {
        if (relation.from === view.id) entityIds.add(relation.to);
        if (relation.to === view.id) entityIds.add(relation.from);
      }
    }
  } else if (view.type === "card") {
    for (const id of view.targets ?? []) {
      if (index.entityById.has(id)) entityIds.add(id);
      if (index.regionById.has(id)) regionIds.add(id);
    }
  }
  primaryIds = new Set([...regionIds, ...entityIds]);
  const groups = new Map();
  const ancestors = new Set(index.ancestorIds(view.id));
  function outsideRegion(entityId) {
    let region = index.regionById.get(index.entityById.get(entityId)?.anchorRegionId);
    // 在当前分支的兄弟区域停下；不要用包含自己的祖先来代表外部对象。
    while (region?.parentId && !ancestors.has(region.parentId)) {
      region = index.regionById.get(region.parentId);
    }
    return region ? { kind: "region", id: region.id } : null;
  }
  function resolve(id) {
    if (entityIds.has(id)) return { kind: "entity", id };
    const entity = index.entityById.get(id);
    if (!entity) return null;
    const nearest = index.nearestVisibleRegion(entity.anchorRegionId, regionIds);
    return nearest ? { kind: "region", id: nearest } : null;
  }
  for (const relation of index.relations) {
    let from = resolve(relation.from), to = resolve(relation.to);
    if (view.type === "region") {
      if (from && !to) to = outsideRegion(relation.to);
      if (to && !from) from = outsideRegion(relation.from);
      if (from?.id === view.id || to?.id === view.id) continue;
    }
    if (!from?.id || !to?.id || from.id === to.id) continue;
    if (!primaryIds.has(from.id) && !primaryIds.has(to.id)) continue;
    if (view.type === "entity" && relation.from !== view.id && relation.to !== view.id) continue;
    if (from.kind === "region") regionIds.add(from.id);
    if (to.kind === "region") regionIds.add(to.id);
    const key = [from.id,to.id,relation.family,relation.predicate].join("|");
    if (!groups.has(key)) groups.set(key,{ id:key,from,to,family:relation.family,predicate:relation.predicate,relations:[] });
    groups.get(key).relations.push(relation);
  }
  return {
    regions: index.regions.filter(item => regionIds.has(item.id)),
    entities: index.entities.filter(item => entityIds.has(item.id)),
    edges: [...groups.values()].map(edge => ({ ...edge, kind: edge.from.kind === "entity" && edge.to.kind === "entity" ? "relation" : "summary" }))
  };
}
