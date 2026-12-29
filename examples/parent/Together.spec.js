import { settles, spec } from 'misclick';
import Together from './Together.svelte';

export default spec(Together, {
	props: { load: settles({ ok: ['a'] }) }, atMost: { load: 2 },
	invariants: { oneAtATime: ({ state }) => !state.twice }
});
