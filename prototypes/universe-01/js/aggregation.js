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

export function getFocusState(index, focusRegionId) {
  const validFocus =
    focusRegionId && index.regionById.has(focusRegionId)
      ? focusRegionId
      : null;
  const visibleRegionIds = new Set(
    index.topLevelRegions.map((region) => region.id),
  );
  let visibleEntities = [];

  if (validFocus) {
    visibleRegionIds.add(validFocus);
    for (const child of index.childrenByRegion.get(validFocus) ?? []) {
      visibleRegionIds.add(child.id);
    }
    visibleEntities = (
      index.entitiesByRegion.get(validFocus) ?? []
    ).filter((entity) => entity.reviewStatus !== "rejected");
  }

  const visibleRegions = index.regions.filter((region) =>
    visibleRegionIds.has(region.id),
  );
  const visibleEntityIds = new Set(visibleEntities.map((entity) => entity.id));
  const groups = new Map();

  function endpointNode(entity) {
    if (visibleEntityIds.has(entity.id)) {
      return { kind: "entity", id: entity.id };
    }
    const regionId = index.nearestVisibleRegion(
      entity.anchorRegionId,
      visibleRegionIds,
    );
    return regionId ? { kind: "region", id: regionId } : null;
  }

  for (const relation of index.relations) {
    if (relation.reviewStatus === "rejected") continue;
    const fromEntity = index.entityById.get(relation.from);
    const toEntity = index.entityById.get(relation.to);
    if (!fromEntity || !toEntity) continue;

    const fromNode = endpointNode(fromEntity);
    const toNode = endpointNode(toEntity);
    if (!fromNode || !toNode) continue;
    if (fromNode.kind === toNode.kind && fromNode.id === toNode.id) continue;

    const key = [
      fromNode.kind,
      fromNode.id,
      toNode.kind,
      toNode.id,
      relation.family,
      relation.predicate,
    ].join("|");
    if (!groups.has(key)) {
      groups.set(key, {
        id: `summary:${key}`,
        from: fromNode,
        to: toNode,
        family: relation.family,
        predicate: relation.predicate,
        relations: [],
      });
    }
    groups.get(key).relations.push(relation);
  }

  const edges = [...groups.values()].map((edge) => {
    const entityToEntity =
      edge.from.kind === "entity" && edge.to.kind === "entity";
    if (entityToEntity && edge.relations.length === 1) {
      return {
        ...edge,
        id: `relation:${edge.relations[0].id}`,
        kind: "relation",
      };
    }
    return { ...edge, kind: "summary" };
  });

  return {
    focusRegionId: validFocus,
    focusRegion: validFocus ? index.regionById.get(validFocus) : null,
    isUniverse: validFocus === null,
    visibleRegions,
    visibleRegionIds,
    visibleEntities,
    visibleEntityIds,
    edges,
    breadcrumb: index.breadcrumb(validFocus),
  };
}
