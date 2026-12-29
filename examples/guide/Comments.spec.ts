import { settles, spec } from 'misclick';
import Comments from './Comments.svelte';

export default spec(Comments, {
	props: { load: settles({ ok: [['Hello']] }) },
	atMost: { load: 1 }
});
