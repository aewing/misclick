import { settles, spec } from 'misclick';
import Literal from './Literal.svelte';

export default spec(Literal, {
	props: { next: settles({ ok: ['count', 'again'] }) },
	invariants: { nothing: () => true },
	never: ['unmounts', 'answersAtOnce', 'actsWhileCalled']
});
