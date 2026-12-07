const distance = (a, b) =>
  Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

export function buildUniverseIndex(knowledge, layout) {
  const nodes = knowledge.nodes ?? [];
  const relations = knowledge.relations ?? [];
  const lenses = knowledge.lenses ?? [];
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const relationById = new Map(relations.map((relation) => [relation.id, relation]));
  const lensById = new Map(lenses.map((lens) => [lens.id, lens]));
  const childrenByNode = new Map(nodes.map((node) => [node.id, []]));

  for (const node of nodes) {
    if (node.parentId && childrenByNode.has(node.parentId)) {
      childrenByNode.get(node.parentId).push(node);
    }
  }

  const depthCache = new Map();
  const visiting = new Set();
  function depthOf(nodeId) {
    if (depthCache.has(nodeId)) return depthCache.get(nodeId);
    if (visiting.has(nodeId)) throw new Error(`聚合树存在环：${nodeId}`);
    const node = nodeById.get(nodeId);
    if (!node) throw new Error(`节点不存在：${nodeId}`);
    if (!node.parentId) {
      depthCache.set(nodeId, 0);
      return 0;
    }
    visiting.add(nodeId);
    const value = depthOf(node.parentId) + 1;
    visiting.delete(nodeId);
    depthCache.set(nodeId, value);
    return value;
  }

  for (const node of nodes) depthOf(node.id);

  const descendantCache = new Map();
  function descendantIds(nodeId) {
    if (descendantCache.has(nodeId)) return descendantCache.get(nodeId);
    const result = [];
    for (const child of childrenByNode.get(nodeId) ?? []) {
      result.push(child.id, ...descendantIds(child.id));
    }
    descendantCache.set(nodeId, result);
    return result;
  }

  function descendantEntityIds(nodeId) {
    const ids = [nodeId, ...descendantIds(nodeId)];
    return ids.filter((id) => nodeById.get(id)?.kind === "entity");
  }

  function isAggregate(nodeId) {
    return (childrenByNode.get(nodeId)?.length ?? 0) > 0;
  }

  const positionCache = new Map();
  function positionOf(nodeId) {
    if (positionCache.has(nodeId)) return positionCache.get(nodeId);
    const node = nodeById.get(nodeId);
    if (layout.positions?.[nodeId]) {
      const point = layout.positions[nodeId];
      positionCache.set(nodeId, point);
      return point;
    }
    if (!isAggregate(nodeId)) {
      throw new Error(`叶子节点缺少坐标：${nodeId}`);
    }
    const entityIds = descendantEntityIds(nodeId);
    const points = entityIds
      .map((id) => layout.positions?.[id])
      .filter(Boolean);
    if (points.length === 0) throw new Error(`聚合节点缺少可派生坐标：${nodeId}`);
    const center = points.reduce(
      (sum, point) => ({
        x: sum.x + point.x,
        y: sum.y + point.y,
        z: sum.z + point.z,
      }),
      { x: 0, y: 0, z: 0 },
    );
    const position = {
      x: center.x / points.length,
      y: center.y / points.length,
      z: center.z / points.length,
    };
    positionCache.set(nodeId, position);
    return position;
  }

  const aggregateMeta = new Map();
  for (const node of nodes) {
    if (!isAggregate(node.id)) continue;
    const center = positionOf(node.id);
    const entityIds = descendantEntityIds(node.id);
    const points = entityIds.map(positionOf);
    const radius = Math.max(
      70,
      ...points.map((point) => distance(center, point)),
    );
    aggregateMeta.set(node.id, {
      center,
      radius,
      entityIds,
      depth: depthOf(node.id),
    });
  }

  function representativeId(nodeId, visibleDepth) {
    const node = nodeById.get(nodeId);
    if (!node) return null;
    if (depthOf(nodeId) <= visibleDepth) return nodeId;
    let current = node;
    while (current?.parentId) {
      current = nodeById.get(current.parentId);
      if (current && depthOf(current.id) === visibleDepth) return current.id;
    }
    return current?.id ?? null;
  }

  function representativeForSet(nodeId, visibleIds) {
    let current = nodeById.get(nodeId);
    while (current) {
      if (visibleIds.has(current.id)) return current.id;
      current = current.parentId ? nodeById.get(current.parentId) : null;
    }
    return null;
  }

  function buildEdges(visibleIds) {
    const groups = new Map();
    for (const relation of relations) {
      if (relation.reviewStatus === "rejected") continue;
      const fromRep = representativeForSet(relation.from, visibleIds);
      const toRep = representativeForSet(relation.to, visibleIds);
      if (!fromRep || !toRep || fromRep === toRep) continue;
      const projected =
        fromRep !== relation.from || toRep !== relation.to;
      const key = [fromRep, toRep, relation.family].join("|");
      if (!groups.has(key)) {
        groups.set(key, {
          id: `edge:${key}`,
          from: fromRep,
          to: toRep,
          family: relation.family,
          projected: false,
          relations: [],
        });
      }
      const group = groups.get(key);
      group.relations.push(relation);
      group.projected = group.projected || projected;
    }
    return [...groups.values()];
  }

  function rootIdOf(nodeId) {
    let current = nodeById.get(nodeId);
    while (current?.parentId) current = nodeById.get(current.parentId);
    return current?.id ?? null;
  }

  function focusPathFor(nodeId) {
    const path = new Set();
    let current = nodeById.get(nodeId);
    while (current) {
      path.add(current.id);
      current = current.parentId ? nodeById.get(current.parentId) : null;
    }
    return path;
  }

  function getFocusState(focusId, requestedDepth = null) {
    const validFocus = focusId && nodeById.has(focusId) ? focusId : null;
    const focusDepth = validFocus ? depthOf(validFocus) : 0;
    const defaultDepth = validFocus ? Math.min(4, focusDepth + 1) : 0;
    const viewDepth = validFocus
      ? Math.max(0, Math.min(4, requestedDepth ?? defaultDepth))
      : 0;
    const visibleIds = new Set();
    const contextIds = new Set();
    const focusPath = validFocus ? focusPathFor(validFocus) : new Set();
    const focusRoots =
      validFocus && viewDepth > 0
        ? new Set([rootIdOf(validFocus)])
        : new Set(indexTopLevelIds());

    if (!validFocus || viewDepth === 0) {
      for (const id of indexTopLevelIds()) visibleIds.add(id);
    } else {
      const focus = nodeById.get(validFocus);
      let root;
      if (viewDepth <= focusDepth) {
        root = focus;
        while (root?.parentId && depthOf(root.id) > viewDepth - 1) {
          root = nodeById.get(root.parentId);
        }
      } else {
        root = isAggregate(validFocus)
          ? focus
          : nodeById.get(focus.parentId) ?? focus;
      }
      visibleIds.add(root.id);
      for (const id of descendantIds(root.id)) {
        if (depthOf(id) <= viewDepth) visibleIds.add(id);
      }

      const focusVisible = visibleIds.has(validFocus);
      if (focusVisible && focus.kind === "entity" && !isAggregate(validFocus)) {
        const focusRoot = rootIdOf(validFocus);
        for (const relation of relationsFor(validFocus)) {
          const otherId = relation.from === validFocus ? relation.to : relation.from;
          const other = nodeById.get(otherId);
          if (!other || other.kind !== "entity" || visibleIds.has(otherId)) continue;
          if (rootIdOf(otherId) !== focusRoot) continue;
          contextIds.add(otherId);
          visibleIds.add(otherId);
        }
      }
    }

    const visibleNodes = nodes.filter((node) => visibleIds.has(node.id));
    const visibleEntities = visibleNodes.filter(
      (node) => node.kind === "entity",
    );
    const edges = buildEdges(visibleIds);
    return {
      mode: validFocus && viewDepth > 0 ? "focus" : "overview",
      focusId: validFocus,
      focusPath,
      focusRoots,
      focusDepth,
      displayDepth: viewDepth,
      contextIds,
      visibleNodes,
      visibleEntities,
      visibleNodeIds: visibleIds,
      visibleEntityIds: new Set(visibleEntities.map((node) => node.id)),
      edges,
    };
  }

  function getLensView(lens) {
    const visibleIds = new Set(indexTopLevelIds());
    const focusPath = new Set();
    const entityIds = (lens.entityIds ?? []).filter(
      (id) => nodeById.get(id)?.kind === "entity",
    );
    for (const entityId of entityIds) {
      const path = focusPathFor(entityId);
      for (const id of path) {
        visibleIds.add(id);
        focusPath.add(id);
      }
    }
    const visibleNodes = nodes.filter((node) => visibleIds.has(node.id));
    const visibleEntities = visibleNodes.filter(
      (node) => node.kind === "entity",
    );
    const allowed = new Set(lens.relationIds ?? []);
    const groups = new Map();
    for (const relation of relations) {
      if (!allowed.has(relation.id)) continue;
      const fromRep = representativeForSet(relation.from, visibleIds);
      const toRep = representativeForSet(relation.to, visibleIds);
      if (!fromRep || !toRep || fromRep === toRep) continue;
      const projected =
        fromRep !== relation.from || toRep !== relation.to;
      const key = [fromRep, toRep, relation.family].join("|");
      if (!groups.has(key)) {
        groups.set(key, {
          id: `edge:${key}`,
          from: fromRep,
          to: toRep,
          family: relation.family,
          projected: false,
          relations: [],
        });
      }
      const group = groups.get(key);
      group.relations.push(relation);
      group.projected = group.projected || projected;
    }
    const focusRoots = new Set(entityIds.map(rootIdOf));
    return {
      mode: "lens",
      lensId: lens.id,
      focusId: null,
      focusPath,
      focusRoots,
      focusDepth: 4,
      displayDepth: 4,
      visibleNodes,
      visibleEntities,
      visibleNodeIds: visibleIds,
      visibleEntityIds: new Set(visibleEntities.map((node) => node.id)),
      edges: [...groups.values()],
    };
  }

  function indexTopLevelIds() {
    return nodes.filter((node) => !node.parentId).map((node) => node.id);
  }

  function getScaleState(visibleDepth) {
    const visibleNodes = nodes.filter((node) => depthOf(node.id) <= visibleDepth);
    const visibleNodeIds = new Set(visibleNodes.map((node) => node.id));
    const visibleEntities = visibleNodes.filter(
      (node) => node.kind === "entity",
    );
    const visibleAggregates = visibleNodes.filter((node) =>
      isAggregate(node.id),
    );
    const groups = new Map();

    for (const relation of relations) {
      if (relation.reviewStatus === "rejected") continue;
      const fromRep = representativeId(relation.from, visibleDepth);
      const toRep = representativeId(relation.to, visibleDepth);
      if (!fromRep || !toRep || fromRep === toRep) continue;
      const projected =
        fromRep !== relation.from || toRep !== relation.to;
      const key = [fromRep, toRep, relation.family].join("|");
      if (!groups.has(key)) {
        groups.set(key, {
          id: `edge:${key}`,
          from: fromRep,
          to: toRep,
          family: relation.family,
          projected: false,
          relations: [],
        });
      }
      const group = groups.get(key);
      group.relations.push(relation);
      group.projected = group.projected || projected;
    }

    const edges = [...groups.values()];
    const visibleEntityIds = new Set(visibleEntities.map((node) => node.id));

    return {
      visibleDepth,
      visibleNodes,
      visibleRegions: visibleAggregates,
      visibleEntities,
      visibleNodeIds,
      visibleEntityIds,
      edges,
    };
  }

  function getLensState(lens) {
    const entityIds = (lens.entityIds ?? []).filter((id) => {
      const node = nodeById.get(id);
      return node?.kind === "entity";
    });
    const relationIds = (lens.relationIds ?? []).filter((id) =>
      relationById.has(id),
    );
    const requiredDepth = Math.max(
      0,
      ...entityIds.map((id) => depthOf(id)),
    );
    return { entityIds, relationIds, requiredDepth };
  }

  function relationsFor(nodeId) {
    return relations.filter(
      (relation) => relation.from === nodeId || relation.to === nodeId,
    );
  }

  function breadcrumbFor(nodeId) {
    const crumbs = [{ id: null, name: "宇宙" }];
    if (!nodeId) return crumbs;
    const chain = [];
    let current = nodeById.get(nodeId);
    while (current) {
      chain.unshift(current);
      current = current.parentId ? nodeById.get(current.parentId) : null;
    }
    for (const node of chain) crumbs.push({ id: node.id, name: node.name });
    return crumbs;
  }

  return {
    nodes,
    relations,
    lenses,
    nodeById,
    relationById,
    lensById,
    childrenByNode,
    depthOf,
    isAggregate,
    descendantIds,
    descendantEntityIds,
    positionOf,
    aggregateMeta,
    getScaleState,
    getFocusState,
    getLensView,
    getLensState,
    rootIdOf,
    relationsFor,
    breadcrumbFor,
    representativeId,
  };
}

export function depthForRatio(ratio) {
  if (ratio >= 0.9) return 0;
  if (ratio >= 0.68) return 1;
  if (ratio >= 0.48) return 2;
  if (ratio >= 0.32) return 3;
  return 4;
}

export function edgeLabel(edge) {
  if (edge.relations.length === 1) return edge.relations[0].predicate;
  const predicates = [...new Set(edge.relations.map((relation) => relation.predicate))];
  if (predicates.length === 1) return `${predicates[0]} ×${edge.relations.length}`;
  return `${edge.family} ×${edge.relations.length}`;
}
