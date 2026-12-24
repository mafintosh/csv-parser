const test = require('ava')
const csv = require('..')

const { collect } = require('./helpers/helper')

test.cb('newline', (t) => {
  const verify = (err, lines) => {
    t.false(err, 'no err')
    t.snapshot(lines[0], 'first row')
    t.snapshot(lines[1], 'second row')
    t.snapshot(lines[2], 'third row')
    t.is(lines.length, 3, '3 rows')
    t.end()
  }

  collect('option-newline', { newline: 'X' }, verify)
})

test('detects carriage returns with supplied or disabled headers', async (t) => {
  for (const headers of [false, ['a', 'b']]) {
    const parser = csv({ headers })
    parser.end('1,2\r3,4\r')
    const rows = []
    for await (const row of parser) rows.push(row)
    t.deepEqual(rows, headers
      ? [{ a: '1', b: '2' }, { a: '3', b: '4' }]
      : [{ 0: '1', 1: '2' }, { 0: '3', 1: '4' }])
  }
})
