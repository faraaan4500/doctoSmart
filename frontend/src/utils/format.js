export const PLACEHOLDER = '-'


export function formatField(parts, separator = ' ') {
  const text = [parts]
    .flat()
    .map((part) => String(part ?? '').trim())
    .filter(Boolean)
    .join(separator)
  return text || PLACEHOLDER
}   