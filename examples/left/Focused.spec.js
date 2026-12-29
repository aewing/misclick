import { settles, spec } from 'misclick';
import Focused from './Focused.svelte';

export default spec(Focused, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFocused: ({ state }) => !state.found }
});
