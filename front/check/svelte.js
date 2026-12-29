// What a project imports as 'svelte'. Only "untrack" says more: what is not watched on purpose is never out of date.
import * as svelte from 'misclick:svelte';
import { not_sure } from 'misclick:again';
export * from 'misclick:svelte';

export const untrack = (read) => {
	not_sure();
	return svelte.untrack(read);
};
