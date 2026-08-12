export function toBase64(dataUrl: string, stripPrefix: boolean): string {
  if (!stripPrefix) return dataUrl
  const comma = dataUrl.indexOf(",")
  return comma === -1 ? dataUrl : dataUrl.slice(comma + 1)
}

export function estimateBase64Bytes(base64: string): number {
  return Math.floor((base64.length * 3) / 4)
}