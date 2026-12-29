import { settles, spec } from 'misclick';
import Offset from './Offset.svelte';

export default spec(Offset, {
	props: { next: settles({ ok: ['mark', 'count'] }) },
	invariants: { nothing: () => true },
	never: ['unmounts', 'answersAtOnce', 'actsWhileCalled']
});
