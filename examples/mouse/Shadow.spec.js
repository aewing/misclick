import { settles, spec } from 'misclick';
import Shadow from './Shadow.svelte';

export default spec(Shadow, {
	never: ['keys'],
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
