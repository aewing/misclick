import { settles, spec } from 'misclick';
import Swap from './Swap.svelte';

export default spec(Swap, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
