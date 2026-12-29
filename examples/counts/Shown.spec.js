import { settles, spec } from 'misclick';
import Shown from './Shown.svelte';

export default spec(Shown, {
	props: { next: settles({ ok: ['count'] }) },
	invariants: { nothing: () => true },
	never: ['unmounts', 'answersAtOnce', 'actsWhileCalled']
});
