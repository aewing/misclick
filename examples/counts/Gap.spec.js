import { settles, spec } from 'misclick';
import Gap from './Gap.svelte';

export default spec(Gap, {
	props: { next: settles({ ok: ['mark', 'count'] }) },
	invariants: { nothing: () => true },
	never: ['unmounts', 'answersAtOnce', 'actsWhileCalled']
});
