/**
 * Parse-validation for generated files. Closes the "must parse" promise the
 * file-producing products make (Pass-7 MEDIUM) — a deterministic check that
 * runs in CI without an AI key. The runner calls this before persisting so a
 * broken bundle never reaches the buyer (and quota isn't spent).
 */
export interface GeneratedFileLike {
  path: string
  language?: string
  contents: string
}

export interface FileValidation {
  ok: boolean
  issues: Array<{ path: string; error: string }>
}

export function validateFiles(files: GeneratedFileLike[]): FileValidation {
  const issues: Array<{ path: string; error: string }> = []
  for (const f of files) {
    if (typeof f.contents !== 'string' || f.contents.trim() === '') {
      issues.push({ path: f.path, error: 'empty file' })
      continue
    }
    if (f.language === 'json') {
      try {
        JSON.parse(f.contents)
      } catch {
        // Allow JSONL (one JSON object per line) too.
        const lines = f.contents.split('\n').filter((l) => l.trim())
        const allLinesValid =
          lines.length > 0 &&
          lines.every((l) => {
            try {
              JSON.parse(l)
              return true
            } catch {
              return false
            }
          })
        if (!allLinesValid) issues.push({ path: f.path, error: 'invalid JSON' })
      }
    } else if (f.language === 'csv') {
      // Formula/CSV-injection guard. The promise (PRD §15) is that the file is
      // "safe to open in spreadsheet apps" — so we reject cells a spreadsheet
      // would evaluate as a formula, NOT legitimate signed numbers. CSV-quoting
      // does NOT neutralize this (a spreadsheet unquotes `"=1+1"` to a formula),
      // so we check the *logical* value.
      const bad = csvFields(f.contents).find(isFormulaCell)
      if (bad !== undefined)
        issues.push({ path: f.path, error: `unsafe CSV cell (formula injection): ${bad}` })
    } else if (f.language === 'yaml') {
      // Tabs are never legal for YAML indentation — a common LLM mistake that
      // makes the generated CI workflow fail to parse. Tabs inside quoted
      // values are fine, so only flag leading-whitespace tabs.
      if (f.contents.split('\n').some((l) => /^\s*\t/.test(l)))
        issues.push({ path: f.path, error: 'tab used for YAML indentation' })
    }
  }
  return { ok: issues.length === 0, issues }
}

/**
 * A CSV cell a spreadsheet would evaluate as a formula. `=` and `@` are never
 * legitimate leading chars for data; a leading `+`/`-` is only dangerous when
 * the cell is not a plain number (`-0.8`, `+3` are safe values, `-1+1` is a
 * formula). Mirrors OWASP CSV-injection guidance and the PRD §15 "safe to open
 * in spreadsheet apps" promise without flagging signed numbers.
 */
function isFormulaCell(value: string): boolean {
  const c = value[0]
  if (c === '=' || c === '@') return true
  if (c === '+' || c === '-') return !Number.isFinite(Number(value))
  return false
}

/**
 * Tokenize CSV into its logical field values (RFC-4180-ish: double-quoted
 * fields may contain commas, newlines, and `""`-escaped quotes). Returns the
 * unquoted values so the injection check sees what a spreadsheet would.
 */
function csvFields(contents: string): string[] {
  const fields: string[] = []
  let field = ''
  let inQuotes = false
  for (let i = 0; i < contents.length; i++) {
    const c = contents[i]
    if (inQuotes) {
      if (c === '"') {
        if (contents[i + 1] === '"') {
          field += '"'
          i++
        } else inQuotes = false
      } else field += c
    } else if (c === '"') inQuotes = true
    else if (c === ',' || c === '\n' || c === '\r') {
      fields.push(field)
      field = ''
    } else field += c
  }
  fields.push(field)
  return fields
}

/** Extract a files[] array from an arbitrary artifact (or []). */
export function filesOf(artifact: unknown): GeneratedFileLike[] {
  if (
    artifact &&
    typeof artifact === 'object' &&
    Array.isArray((artifact as { files?: unknown }).files)
  ) {
    return (artifact as { files: unknown[] }).files.filter(
      (f): f is GeneratedFileLike =>
        !!f &&
        typeof f === 'object' &&
        typeof (f as GeneratedFileLike).path === 'string' &&
        typeof (f as GeneratedFileLike).contents === 'string'
    )
  }
  return []
}
