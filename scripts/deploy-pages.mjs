// Builds the site and publishes dist/ to the gh-pages branch (GitHub Pages preview).
import { execSync } from 'node:child_process'
import { existsSync, rmSync, writeFileSync, cpSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const run = (cmd, cwd) => execSync(cmd, { stdio: 'inherit', cwd })
const out = (cmd) => execSync(cmd).toString().trim()

run('npm run build')
writeFileSync('dist/.nojekyll', '')

const remote = out('git remote get-url origin')
const sha = out('git rev-parse --short HEAD')
const dir = join(tmpdir(), `accel-gh-pages-${Date.now()}`)
run(`git clone --quiet --depth 1 --branch gh-pages "${remote}" "${dir}"`, '.').toString?.()
for (const f of readdirSync(dir)) if (f !== '.git') rmSync(join(dir, f), { recursive: true, force: true })
cpSync('dist', dir, { recursive: true })
run('git add -A', dir)
try { run(`git commit --quiet -m "Deploy ${sha}"`, dir) } catch { console.log('Nothing new to deploy.') }
run('git push --quiet origin gh-pages', dir)
rmSync(dir, { recursive: true, force: true })
console.log('Published to gh-pages.')
