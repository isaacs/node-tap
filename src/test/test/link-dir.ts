import t from 'tap'

t.test('links directories as junctions', async t => {
  const calls: unknown[][] = []
  const { linkDir } = await t.mockImport<
    typeof import('../src/link-dir.js')
  >('../src/link-dir.js', {
    'node:fs': {
      symlinkSync: (...args: unknown[]) => {
        calls.push(args)
      },
    },
  })
  linkDir('target', 'path')
  t.strictSame(calls, [['target', 'path', 'junction']])
})

t.test('the link points to the target directory', async t => {
  const { readdirSync } = await import('node:fs')
  const { linkDir } = await import('../src/link-dir.js')
  const dir = t.testdir({ target: { file: 'x' } })
  linkDir(`${dir}/target`, `${dir}/link`)
  t.strictSame(readdirSync(`${dir}/link`), ['file'])
})
