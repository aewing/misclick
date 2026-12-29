import { settles, spec } from 'misclick';
import Selected from './Selected.svelte';

export default spec(Selected, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverSelected: ({ state }) => !state.found }
});
