/**
 * Rule-based extraction of entities, time, question type and complexity from a query.
 * @module search/QueryAnalyzer
 */

import type { QueryAnalysis, ExtractedEntity, TemporalRange } from '../types/index.js';

type EntityKind = Exclude<ExtractedEntity['type'], 'unknown'>;

const CALENDAR_WORDS: ReadonlySet<string> = new Set([
  'january', 'february', 'march', 'april', 'may', 'june', 'july',
  'august', 'september', 'october', 'november', 'december',
  'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
]);
const PERSON_TITLE = /^(?:Mrs?|Ms|Dr|Prof)\./;
const LOCATION_PREPOSITIONS: ReadonlySet<string> = new Set(['in', 'at', 'from', 'to', 'near']);
const ORGANIZATION_SUFFIXES = ['Inc\\.', 'Corp\\.', 'LLC', 'Ltd\\.', 'Company', 'Co\\.'];
const RELATIVE_TERMS = [
  'yesterday', 'today', 'tomorrow',
  'last week', 'last month', 'last year',
  'this week', 'this month', 'this year',
  'next week', 'next month', 'next year',
];
const QUESTION_KEYWORDS: Array<[QueryAnalysis['questionType'], string[]]> = [
  ['factual', ['what', 'who', 'where', 'which']],
  ['temporal', ['when', 'how long', 'since', 'until']],
  ['comparative', ['compare', 'difference', 'vs', 'versus', 'better', 'worse']],
  ['aggregation', ['how many', 'count', 'total', 'sum', 'average']],
  ['multi-hop', ['and then', 'which means', 'therefore', 'related to']],
  ['conceptual', ['explain', 'why', 'how does', 'what is the meaning', 'understand']],
];
const INFO_TYPE_PATTERNS: Array<[string, RegExp]> = [
  ['person', /\b(who|person|people|name)\b/],
  ['location', /\b(where|location|place|city)\b/],
  ['temporal', /\b(when|date|time|year|month)\b/],
  ['quantity', /\b(how many|count|number|total)\b/],
  ['reason', /\b(why|reason|because)\b/],
  ['entity', /\b(what|which|project|task)\b/],
];

const lettersOnly = (word: string): string => word.replace(/[^a-zA-Z]/g, '');

function extractPersons(words: string[]): string[] {
  const persons: string[] = [];
  words.forEach((word, i) => {
    if (PERSON_TITLE.test(word) && i + 1 < words.length) persons.push(lettersOnly(words[i + 1]));
    if (
      /^[A-Z][a-z]+$/.test(word) &&
      !CALENDAR_WORDS.has(word.toLowerCase()) &&
      i > 0 &&
      !/^[A-Z]/.test(words[i - 1])
    ) {
      persons.push(word);
    }
  });
  return persons;
}

function extractLocations(words: string[]): string[] {
  const locations: string[] = [];
  words.forEach((word, i) => {
    if (LOCATION_PREPOSITIONS.has(word.toLowerCase()) && i + 1 < words.length && /^[A-Z]/.test(words[i + 1])) {
      locations.push(lettersOnly(words[i + 1]));
    }
  });
  return locations;
}

function extractOrganizations(query: string): string[] {
  return ORGANIZATION_SUFFIXES.flatMap(
    suffix => query.match(new RegExp(`([A-Z][a-zA-Z]*)\\s*${suffix}`, 'g')) ?? [],
  );
}

function extractTemporalRange(query: string): TemporalRange | null {
  const lower = query.toLowerCase();
  const relative = RELATIVE_TERMS.find(term => lower.includes(term));
  if (relative) return { relative };
  const dates = query.match(/\d{4}-\d{2}-\d{2}/g);
  return dates ? { start: dates[0], end: dates[1] } : null;
}

function estimateComplexity(query: string): QueryAnalysis['complexity'] {
  const wordCount = query.split(/\s+/).length;
  const conjunctions = /\b(and|or|but|then|therefore)\b/i.test(query);
  const clauses = /[,;]/.test(query);
  if (wordCount > 20 || (conjunctions && clauses)) return 'high';
  return wordCount > 10 || conjunctions || clauses ? 'medium' : 'low';
}

function decompose(query: string): string[] | undefined {
  const parts = query
    .split(/\b(?:and then|and|but|or)\b/i)
    .map(part => part.trim())
    .filter(Boolean);
  return parts.length > 1 ? parts : undefined;
}

/** Extracts structured information from natural language queries with rule-based heuristics. */
export class QueryAnalyzer {
  /** Returns the entities, temporal range, question type, complexity, confidence and sub-queries of a query. */
  analyze(query: string): QueryAnalysis {
    const lower = query.toLowerCase();
    const words = query.split(/\s+/);
    const persons = [...new Set(extractPersons(words))];
    const locations = [...new Set(extractLocations(words))];
    const organizations = [...new Set(extractOrganizations(query))];
    const asEntities = (names: string[], type: EntityKind): ExtractedEntity[] => names.map(name => ({ name, type }));
    const entities = [
      ...asEntities(persons, 'person'),
      ...asEntities(locations, 'location'),
      ...asEntities(organizations, 'organization'),
    ];
    const questionType = QUESTION_KEYWORDS.find(([, keywords]) => keywords.some(kw => lower.includes(kw)))?.[0] ?? 'factual';
    const complexity = estimateComplexity(query);

    let confidence = 0.5;
    if (complexity === 'low') confidence += 0.3;
    else if (complexity === 'medium') confidence += 0.1;
    if (entities.length > 0) confidence += 0.1;
    if (questionType === 'conceptual') confidence -= 0.2;

    return {
      query,
      entities,
      persons,
      locations,
      organizations,
      temporalRange: extractTemporalRange(query),
      questionType,
      complexity,
      confidence: Math.max(0, Math.min(1, confidence)),
      requiredInfoTypes: INFO_TYPE_PATTERNS.filter(([, pattern]) => pattern.test(lower)).map(([label]) => label),
      subQueries: decompose(query),
    };
  }
}
