import { settles, spec } from 'misclick';
import LateListener from './LateListener.svelte';

export default spec(LateListener, {
	props: { load: settles({ ok: ['loaded'] }) },
	never: ['clicks', 'keys']
});
