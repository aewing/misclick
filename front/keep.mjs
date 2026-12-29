// The engine's own library is the same each time it starts, and takes half a second to parse. So its image is kept in a file. The
// name of the file is a hash of the question and of all code that made the answer, so a change of any of them makes another file.
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const makers = ['./parse.mjs', './tree.mjs', './kinds.mjs', 'acorn', 'acorn-import-phases'],
	week = 7 * 24 * 3600 * 1000;

/** Whether an answer depends on nothing but the question: one text that is given, and no project. */
const is_library = (question) => question.startsWith('{"path":"library",') && question.trimEnd().indexOf('\n') < 0;

/** What `make` gives for a question about the library, from the file if there is one. */
export function kept(question, make, folder = join(import.meta.dirname, 'parsed')) {
	if (!is_library(question)) return make(question);
	const hash = createHash('sha256');
	for (const name of makers) hash.update(readFileSync(fileURLToPath(import.meta.resolve(name)))).update('\0');
	const path = join(folder, hash.update(question).digest('hex'));
	try {
		return readFileSync(path);
	} catch {}
	const made = make(question);
	// Where nothing can be written, it is only slower.
	try {
		mkdirSync(folder, { recursive: true });
		for (const name of readdirSync(folder))
			if (Date.now() - statSync(join(folder, name)).mtimeMs > week) rmSync(join(folder, name), { force: true });
		// Others may be reading or writing at the same time. They see the whole file or none.
		const mine = `${path}.${process.pid}`;
		writeFileSync(mine, made);
		renameSync(mine, path);
	} catch {}
	return made;
}
