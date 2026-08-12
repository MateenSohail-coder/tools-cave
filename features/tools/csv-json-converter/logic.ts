import Papa from "papaparse"

export type CsvDelimiter = "auto" | "," | ";" | "\t"

export interface CsvToJsonOptions {
  delimiter: CsvDelimiter
  hasHeader: boolean
  pretty: boolean
}

export interface CsvToJsonResult {
  json: string
  rows: number
  columns: number
}

export interface JsonToCsvOptions {
  delimiter: CsvDelimiter
  hasHeader: boolean
}

export interface JsonToCsvResult {
  csv: string
  rows: number
}

const DELIMITER_CHARS: Record<Exclude<CsvDelimiter, "auto">, string> = {
  ",": ",",
  ";": ";",
  "\t": "\t",
}

function detectDelimiter(text: string): string {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? ""
  const counts = [
    [",", (firstLine.match(/,/g) ?? []).length] as const,
    [";", (firstLine.match(/;/g) ?? []).length] as const,
    ["\t", (firstLine.match(/\t/g) ?? []).length] as const,
  ]
  counts.sort((a, b) => b[1] - a[1])
  return counts[0][1] > 0 ? counts[0][0] : ","
}

function stringifyCell(cell: unknown): string {
  if (cell === null || cell === undefined) return ""
  if (typeof cell === "object") return JSON.stringify(cell)
  return String(cell)
}

export function csvToJson(csv: string, options: CsvToJsonOptions): CsvToJsonResult {
  const text = csv.trim()
  if (!text) throw new Error("Paste some CSV text or load a .csv file first.")

  const parsed = Papa.parse<unknown>(text, {
    delimiter:
      options.delimiter === "auto" ? detectDelimiter(text) : DELIMITER_CHARS[options.delimiter],
    header: options.hasHeader,
    skipEmptyLines: "greedy",
    dynamicTyping: false,
    transformHeader: (header) => header.trim(),
  })

  if (parsed.errors.length > 0) {
    const first = parsed.errors[0]
    throw new Error(`Could not parse CSV${typeof first.row === "number" ? ` at row ${first.row + 1}` : ""}: ${first.message}`)
  }
  if (parsed.data.length === 0) {
    throw new Error("The CSV contains no rows — there is nothing to convert.")
  }

  let json: unknown
  let columns: number
  if (options.hasHeader) {
    const rows = parsed.data as Record<string, unknown>[]
    columns = Object.keys(rows[0] ?? {}).length
    json = rows
  } else {
    const rows = parsed.data as unknown[][]
    columns = rows[0]?.length ?? 0
    json = rows.map((row) => row.map((cell) => stringifyCell(cell)))
  }

  return {
    json: JSON.stringify(json, null, options.pretty ? 2 : 0),
    rows: parsed.data.length,
    columns,
  }
}

export function jsonToCsv(jsonText: string, options: JsonToCsvOptions): JsonToCsvResult {
  const text = jsonText.trim()
  if (!text) throw new Error("Paste some JSON or load a .json file first.")

  let data: unknown
  try {
    data = JSON.parse(text)
  } catch (err) {
    throw new Error(
      err instanceof Error && /position/.test(err.message)
        ? `Invalid JSON: ${err.message}`
        : "The input is not valid JSON. Check for missing commas, brackets or quotes.",
    )
  }

  if (data !== null && typeof data === "object" && !Array.isArray(data)) {
    data = [data]
  }
  if (!Array.isArray(data)) {
    throw new Error("JSON must be an array of objects, an array of arrays, or a single object.")
  }
  if (data.length === 0) {
    throw new Error("The JSON array is empty — there is nothing to convert.")
  }

  const rows = data as unknown[]
  const isArrayOfArrays = rows.every((row) => Array.isArray(row))
  const isArrayOfObjects = rows.every(
    (row) => row !== null && typeof row === "object" && !Array.isArray(row),
  )
  if (!isArrayOfArrays && !isArrayOfObjects) {
    throw new Error("JSON must contain only objects, or only arrays of values — not a mix.")
  }

  if (isArrayOfArrays) {
    const matrix = rows.map((row) => (row as unknown[]).map((cell) => stringifyCell(cell)))
    return {
      csv: Papa.unparse(matrix, { delimiter: options.delimiter === "auto" ? "," : DELIMITER_CHARS[options.delimiter] }).trim() + "\n",
      rows: matrix.length,
    }
  }

  const objects = rows as Record<string, unknown>[]
  return {
    csv:
      Papa.unparse(objects, {
        delimiter: options.delimiter === "auto" ? "," : DELIMITER_CHARS[options.delimiter],
        header: options.hasHeader,
      }).trim() + "\n",
    rows: objects.length,
  }
}

export function fileMatchesExtension(file: File, extension: "csv" | "json"): boolean {
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  if (extension === "csv") {
    return name.endsWith(".csv") || type === "text/csv" || type.includes("csv")
  }
  return name.endsWith(".json") || type === "application/json"
}