// simple check script to warn if node deps are missing
const { execSync } = require('child_process')
const pkg = require('../package.json')
const deps = Object.keys(pkg.dependencies || {})
let missing = []
for (const d of deps) {
  try { require.resolve(d) } catch (e) { missing.push(d) }
}
if (missing.length) {
  console.log('Missing frontend dependencies:', missing.join(', '))
  console.log('Running npm install...')
  execSync('npm install', { stdio: 'inherit' })
}
process.exit(0)
