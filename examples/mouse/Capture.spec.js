import { settles, spec } from 'misclick';
import Capture from './Capture.svelte';

export default spec(Capture, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
