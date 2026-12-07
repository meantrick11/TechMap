const KNOWLEDGE_URL = new URL("../data/knowledge.json", import.meta.url);
const LAYOUT_URL = new URL("../data/layout.json", import.meta.url);

export async function loadKnowledge() {
  const [knowledgeResponse, layoutResponse] = await Promise.all([
    fetch(KNOWLEDGE_URL),
    fetch(LAYOUT_URL),
  ]);

  if (!knowledgeResponse.ok || !layoutResponse.ok) {
    throw new Error(
      `数据加载失败：knowledge ${knowledgeResponse.status} / layout ${layoutResponse.status}`,
    );
  }

  const knowledge = await knowledgeResponse.json();
  const layout = await layoutResponse.json();

  return {
    knowledge,
    layout,
    index: buildIndex(knowledge),
  };
}

export function buildIndex(knowledge) {
  const byId = new Map();
  for (const [type, items] of [
    ["region", knowledge.regions ?? []],
    ["entity", knowledge.entities ?? []],
    ["relation", knowledge.relations ?? []],
    ["card", knowledge.cards ?? []],
  ]) {
    for (const item of items) {
      byId.set(item.id, { ...item, type });
    }
  }
  return byId;
}

export function getVisibleGraph(knowledge, mode = "candidate") {
  const statusOf = (item) => item.reviewStatus;
  const visible = (item) =>
    statusOf(item) !== "rejected" &&
    (mode !== "approved" || statusOf(item) === "approved");

  const regions = (knowledge.regions ?? []).filter(visible);
  const entities = (knowledge.entities ?? []).filter(visible);
  const regionIds = new Set(regions.map((region) => region.id));
  const entityIds = new Set(entities.map((entity) => entity.id));

  const relations = (knowledge.relations ?? []).filter(
    (relation) =>
      visible(relation) &&
      entityIds.has(relation.from) &&
      entityIds.has(relation.to),
  );

  const cards = (knowledge.cards ?? []).filter(
    (card) =>
      visible(card) &&
      (card.entries ?? []).every((entry) => {
        const target = [...regions, ...entities].find(
          (item) => item.id === entry.targetId,
        );
        return Boolean(target);
      }),
  );

  return {
    mode,
    regions,
    entities,
    relations,
    cards,
    regionIds,
    entityIds,
  };
}
