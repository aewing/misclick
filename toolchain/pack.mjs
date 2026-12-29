// node toolchain/pack.mjs FOLDER [ENGINE...]
// Writes what somebody needs to check components as a package for `npm install`: the command, what a spec imports, and the engine. Without
// ENGINE that is one which is built here, for this kind of computer. Otherwise it is each of the files that are named, which are
// called engine-linux-x64 and the like. `--engine` only builds the one for this computer, and writes it into the folder.
// Nothing is published.
import { execFileSync } from 'node:child_process';
import { chmodSync, copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { tested } from '../front/versions.mjs';

const root = join(import.meta.dirname, '..'),
	[folder = '.', ...engines] = process.argv.slice(2).filter((x) => x !== '--engine'),
	to = resolve(folder),
	{ dependencies, version } = JSON.parse(readFileSync(join(root, 'front/package.json'), 'utf8'));
for (const e of engines)
	if (!/^engine-(linux|darwin)-(x64|arm64)$/.test(basename(e))) throw new Error(`${e} is no name of an engine`);
/** Builds the engine for this computer. */
function build(path) {
	const blood = execFileSync(process.execPath, [join(root, 'toolchain/get.mjs'), 'blood'], { encoding: 'utf8' }).trim();
	execFileSync(join(blood, 'blood'), ['build', '--release'], {
		cwd: join(root, 'engine'),
		stdio: ['ignore', 'ignore', 'inherit']
	});
	copyFileSync(join(root, 'engine/engine'), path);
}
const own = `engine-${process.platform}-${process.arch}`;
mkdirSync(to, { recursive: true });
if (process.argv.includes('--engine')) {
	build(join(to, own));
	console.log(join(to, own));
	process.exit();
}
const at = mkdtempSync(join(tmpdir(), 'misclick-pack-'));
try {
	for (const path of ['cli', 'front', 'engine/lib', 'engine/page', 'engine/check', 'engine/data', 'LICENSE'])
		cpSync(join(root, path), join(at, path), {
			recursive: true,
			filter: (from) => !/node_modules|\/front\/(harness|package|parsed)|README\.md$/.test(from)
		});
	if (engines.length === 0) build(join(at, 'engine', own));
	for (const e of engines) {
		const path = join(at, 'engine', basename(e));
		copyFileSync(e, path);
		// It is lost where files are handed from one job to another.
		chmodSync(path, 0o755);
	}
	// The page on npm shows it, where its links to files of the project would go nowhere.
	const files = `aewing/misclick/v${version}`,
		readme = readFileSync(join(root, 'README.md'), 'utf8')
			.replace(/(!\[[^\]]*\]\()(?!\w+:|#)/g, `$1https://raw.githubusercontent.com/${files}/`)
			.replace(/(\]\()(?!\w+:|#)/g, `$1https://github.com/${files.replace('/v', '/blob/v')}/`);
	writeFileSync(join(at, 'README.md'), readme);
	writeFileSync(
		join(at, 'package.json'),
		JSON.stringify(
			{
				name: 'misclick',
				version,
				description: 'Formal verification for Svelte: tries every order of clicks, keys, timers and server answers it models',
				keywords: ['svelte', 'formal-verification', 'model-checking', 'testing', 'race-conditions', 'tla'],
				type: 'module',
				license: 'MIT',
				repository: { type: 'git', url: 'git+https://github.com/aewing/misclick.git' },
				homepage: 'https://misclick.vibes.dev/',
				bin: { misclick: './cli/misclick.mjs' },
				exports: { '.': { types: './cli/misclick.d.ts', default: './front/check/misclick.js' } },
				// No `os`: others who work on the project can have a computer that it does not run on, and still have to install the rest.
				engines: { node: '>=22.13' },
				peerDependencies: { svelte: `>=${tested.first} <6` },
				dependencies
			},
			null,
			'\t'
		)
	);
	const said = execFileSync('npm', ['pack', '--silent', '--pack-destination', to], { cwd: at, encoding: 'utf8' });
	console.log(join(to, said.trim().split('\n').at(-1)));
} finally {
	rmSync(at, { recursive: true, force: true });
}
