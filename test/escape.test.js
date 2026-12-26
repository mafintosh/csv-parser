const test = require('ava')

const csv = require('..')
const { collect } = require('./helpers/helper')

test.cb('headers: false, numeric column names', (t) => {
  const verify = (err, lines) => {
    t.false(err, 'no err')
    t.snapshot(lines, 'lines')
    t.is(lines.length, 2, '2 rows')
    t.end()
  }

  collect('basic', { headers: false }, verify)
})

test.cb('does not change the input buffer', (t) => {
  const input = Buffer.from('id,name\n1,"Ana ""Nina"" Souza"\n')
  const copy = Buffer.from(input)
  const parser = csv()
  const lines = []

  parser.on('data', (line) => lines.push(line))
  parser.on('error', t.end)
  parser.on('end', () => {
    t.is(lines[0].name, 'Ana "Nina" Souza')
    t.deepEqual(input, copy)
    t.end()
  })
  parser.end(input)
})
