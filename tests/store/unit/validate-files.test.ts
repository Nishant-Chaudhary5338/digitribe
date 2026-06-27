import { describe, it, expect } from 'vitest'
import { validateFiles, filesOf } from '../../../lib/store/validate-files'

describe('validateFiles', () => {
  it('passes valid JSON + non-JSON files', () => {
    expect(
      validateFiles([
        { path: 'a.json', language: 'json', contents: '{"x":1}' },
        { path: 'b.ts', language: 'typescript', contents: 'export const x = 1' },
      ]).ok
    ).toBe(true)
  })

  it('accepts JSONL (one object per line)', () => {
    expect(
      validateFiles([{ path: 'd.jsonl', language: 'json', contents: '{"a":1}\n{"a":2}' }]).ok
    ).toBe(true)
  })

  it('flags invalid JSON', () => {
    const r = validateFiles([{ path: 'a.json', language: 'json', contents: '{not json' }])
    expect(r.ok).toBe(false)
    expect(r.issues[0]?.path).toBe('a.json')
  })

  it('flags empty files', () => {
    expect(validateFiles([{ path: 'a.ts', contents: '   ' }]).ok).toBe(false)
  })

  describe('CSV injection-safety (golden-dataset-generator promise: no cell starts with =+-@)', () => {
    it('passes a clean CSV', () => {
      expect(
        validateFiles([
          { path: 'd.csv', language: 'csv', contents: 'input,expected\nhello,world\n42,ok' },
        ]).ok
      ).toBe(true)
    })

    it('flags a cell starting with a formula char', () => {
      const r = validateFiles([
        { path: 'd.csv', language: 'csv', contents: 'input,expected\nhello,=cmd|/c calc' },
      ])
      expect(r.ok).toBe(false)
      expect(r.issues[0]?.path).toBe('d.csv')
    })

    it('flags a formula char hidden inside a quoted field (CSV-quoting does not neutralize it)', () => {
      const r = validateFiles([{ path: 'd.csv', language: 'csv', contents: 'a,b\n"safe","=1+1"' }])
      expect(r.ok).toBe(false)
    })

    it('flags formula-shaped cells leading with @, +, or -', () => {
      for (const bad of ['@SUM(A1)', '+SUM(A1)', '-1+1']) {
        expect(validateFiles([{ path: 'd.csv', language: 'csv', contents: `h\n${bad}` }]).ok).toBe(
          false
        )
      }
    })

    it('allows legitimate signed/decimal number cells (not formulas)', () => {
      expect(
        validateFiles([
          { path: 'd.csv', language: 'csv', contents: 'score,delta\n-0.8,+3\n-1,2.5' },
        ]).ok
      ).toBe(true)
    })

    it('allows commas and newlines inside quoted fields without false positives', () => {
      expect(
        validateFiles([
          { path: 'd.csv', language: 'csv', contents: 'a,b\n"one, two","line\nbreak"' },
        ]).ok
      ).toBe(true)
    })
  })

  describe('YAML (regression-guard GitHub Actions workflow)', () => {
    it('passes space-indented YAML', () => {
      expect(
        validateFiles([
          {
            path: 'ci.yml',
            language: 'yaml',
            contents: 'on: push\njobs:\n  test:\n    runs-on: x',
          },
        ]).ok
      ).toBe(true)
    })

    it('flags tab-indented YAML (tabs are illegal for YAML indentation)', () => {
      const r = validateFiles([
        { path: 'ci.yml', language: 'yaml', contents: 'jobs:\n\ttest:\n\t\truns-on: x' },
      ])
      expect(r.ok).toBe(false)
      expect(r.issues[0]?.path).toBe('ci.yml')
    })

    it('does not flag a tab inside a quoted value', () => {
      expect(
        validateFiles([{ path: 'ci.yml', language: 'yaml', contents: 'msg: "a\tb"' }]).ok
      ).toBe(true)
    })
  })
})

describe('filesOf', () => {
  it('extracts a files array, else []', () => {
    expect(filesOf({ files: [{ path: 'a', contents: 'b' }] })).toHaveLength(1)
    expect(filesOf({})).toEqual([])
    expect(filesOf(null)).toEqual([])
  })
})
