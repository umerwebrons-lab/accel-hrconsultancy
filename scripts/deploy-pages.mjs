// Builds the site and publishes dist/ to the gh-pages branch (GitHub Pages preview).
import { execSync } from 'node:child_process'
import { rmSync, writeFileSync, cpSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const run = (cmd, cwd) => execSync(cmd, { stdio: 'inherit', cwd })
const out = (cmd) => execSync(cmd).toString().trim()

// Preview build: served from the repository sub-path and hidden from search engines.
execSync('npm run build', { stdio: 'inherit', env: { ...process.env, BASE_PATH: '/accel-hrconsultancy/', NOINDEX: '1' } })
writeFileSync('dist/.nojekyll', '')

const remote = out('git remote get-url origin')
const sha = out('git rev-parse --short HEAD')
const dir = join(tmpdir(), `accel-gh-pages-${Date.now()}`)
try {
  execSync(`git clone --quiet --depth 1 --branch gh-pages "${remote}" "${dir}"`, { stdio: 'ignore' })
} catch {
  // First deploy: start an orphan gh-pages branch.
  run(`git init --quiet "${dir}"`)
  run('git checkout --quiet --orphan gh-pages', dir)
  run(`git remote add origin "${remote}"`, dir)
}
for (const f of readdirSync(dir)) if (f !== '.git') rmSync(join(dir, f), { recursive: true, force: true })
cpSync('dist', dir, { recursive: true })
// The temp clone has no repo-local identity; reuse this repo's.
for (const k of ['user.name', 'user.email']) {
  try { run(`git config ${k} "${out(`git config ${k}`)}"`, dir) } catch { /* fall back to global */ }
}
run('git add -A', dir)
try { run(`git commit --quiet -m "Deploy ${sha}"`, dir) } catch { console.log('Nothing new to deploy.') }
run('git push --quiet origin gh-pages', dir)
rmSync(dir, { recursive: true, force: true })
console.log('Published to gh-pages.')
