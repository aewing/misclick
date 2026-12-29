import { eventually, settles, spec, weak } from 'misclick';
import Retry from './Retry.svelte';

export default spec(Retry, {
	props: { load: settles({ ok: ['a'], error: ['offline'] }) },
	never: ['unmounts', 'keys', 'clicks', 'actsTwice', 'answersAtOnce'],
	temporal: { comes: eventually(({ state }) => state.found !== null) },
	fairness: [weak('load')]
});
