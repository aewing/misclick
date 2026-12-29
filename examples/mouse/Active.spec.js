import { settles, spec } from 'misclick';
import Active from './Active.svelte';

export default spec(Active, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
