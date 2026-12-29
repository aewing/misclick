import { settles, spec } from 'misclick';
import Late from './Late.svelte';

export default spec(Late, {
	props: { next: settles({ ok: ['mark', 'count', 'compare'] }) },
	invariants: { nothing: () => true },
	never: ['unmounts', 'answersAtOnce', 'actsWhileCalled']
});
