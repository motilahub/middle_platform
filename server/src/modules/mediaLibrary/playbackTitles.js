const MAX_QUERY_LENGTH = 100
const SEASON_SUFFIX = /^(.+?)\s*(第\s*[\d０-９零〇一二两兩三四五六七八九十百千]+\s*季)$/u

export function normalizedTitle(value) {
  return String(value || '')
    .normalize('NFKC')
    .toLocaleLowerCase('zh-CN')
    .replace(/[\s\p{P}\p{S}]+/gu, '')
}

function titleQueries(value) {
  const title = String(value || '').trim()
  if (!title) return []

  const candidates = [title]
  const match = title.match(SEASON_SUFFIX)
  if (match) {
    const series = match[1].trimEnd()
    const season = match[2].replace(/\s+/gu, '')
    candidates.push(`${series}${season}`, `${series} ${season}`, series)
  }

  return [...new Set(candidates.map((query) => query.slice(0, MAX_QUERY_LENGTH)))]
}

export async function searchPlaybackTitle(title, searchByKeyword) {
  for (const keyword of titleQueries(title)) {
    const results = await searchByKeyword(keyword)
    if (results.length) return results
  }
  return []
}
