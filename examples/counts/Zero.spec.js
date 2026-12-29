import { settles, spec } from 'misclick';
import Zero from './Zero.svelte';

export default spec(Zero, {
	props: { next: settles({ ok: ['up'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
