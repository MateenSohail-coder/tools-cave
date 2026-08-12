const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing",
  "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore",
  "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam",
  "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip",
  "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "in",
  "reprehenderit", "voluptate", "velit", "esse", "cillum", "eu", "fugiat",
  "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non",
  "proident", "sunt", "culpa", "qui", "officia", "deserunt", "mollit",
  "anim", "id", "est", "laborum",
]

const CLASSIC_START =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."

type Unit = "paragraphs" | "sentences" | "words"

export interface LoremOptions {
  unit: Unit
  count: number
  startClassic: boolean
  html: boolean
}

function pickWords(count: number, startClassic: boolean): string[] {
  const words: string[] = []
  let i = Math.floor(Math.random() * LOREM_WORDS.length)
  if (startClassic) {
    words.push(...CLASSIC_START.replace(/[.,]/g, "").split(" "))
    while (words.length < count) {
      words.push(LOREM_WORDS[i % LOREM_WORDS.length])
      i++
    }
  } else {
    while (words.length < count) {
      words.push(LOREM_WORDS[i % LOREM_WORDS.length])
      i++
    }
  }
  return words.slice(0, count)
}

function capitalizeFirst(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

function makeSentence(words: string[], startClassic: boolean, first: boolean): string {
  let sentence = words.join(" ")
  if (first && startClassic) {
    return sentence + "."
  }
  sentence = capitalizeFirst(sentence)
  return sentence + "."
}

export function generateLoremIpsum(options: LoremOptions): string {
  const { unit, count, startClassic, html } = options
  if (count <= 0) return ""

  const parts: string[] = []
  let usedClassic = false

  const makeParagraph = (): string => {
    const sentences: string[] = []
    const sentenceCount = 4 + Math.floor(Math.random() * 4)
    for (let s = 0; s < sentenceCount; s++) {
      const length = 8 + Math.floor(Math.random() * 8)
      const words = pickWords(length, false)
      sentences.push(makeSentence(words, startClassic && !usedClassic && s === 0, false))
    }
    if (startClassic && !usedClassic && sentences.length > 0) {
      sentences[0] = CLASSIC_START
      usedClassic = true
    }
    return sentences.join(" ")
  }

  const makeRandomSentence = (first: boolean): string => {
    const length = 8 + Math.floor(Math.random() * 8)
    const words = pickWords(length, false)
    if (first && startClassic && !usedClassic) {
      usedClassic = true
      return CLASSIC_START
    }
    return makeSentence(words, false, false)
  }

  const makeRandomWords = (n: number): string => pickWords(n, false).join(" ")

  if (unit === "paragraphs") {
    for (let p = 0; p < count; p++) parts.push(makeParagraph())
  } else if (unit === "sentences") {
    for (let s = 0; s < count; s++) parts.push(makeRandomSentence(s === 0))
  } else {
    parts.push(makeRandomWords(count))
  }

  if (html) {
    if (unit === "paragraphs") {
      return parts.map((p) => `<p>${p}</p>`).join("\n")
    }
    if (unit === "sentences") {
      return `<p>${parts.join(" ")}</p>`
    }
    return `<p>${parts[0]}</p>`
  }

  return unit === "paragraphs" ? parts.join("\n\n") : parts.join(" ")
}