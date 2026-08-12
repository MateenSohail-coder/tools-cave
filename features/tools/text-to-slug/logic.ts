export interface SlugOptions {
  separator: "-" | "_"
  lowercase: boolean
  maxLength: number
}

export function slugify(text: string, options: SlugOptions): string {
  let value = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  value = value.replace(/&/g, " and ")
  value = value.replace(/[^a-zA-Z0-9]+/g, options.separator)
  value = value.replace(new RegExp(`${options.separator}{2,}`, "g"), options.separator)
  value = value.replace(new RegExp(`^${options.separator}+|${options.separator}+$`, "g"), "")
  if (options.lowercase) value = value.toLowerCase()
  if (options.maxLength > 0 && value.length > options.maxLength) {
    value = value.slice(0, options.maxLength)
    value = value.replace(new RegExp(`${options.separator}+$`, "g"), "")
  }
  return value
}