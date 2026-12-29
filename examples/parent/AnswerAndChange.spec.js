import { any, settles, spec } from 'misclick';
import AnswerAndChange from './AnswerAndChange.svelte';

export default spec(AnswerAndChange, {
	props: { save: settles({ ok: [true] }), user: any('ann', 'bob') }, atMost: { save: 1 },
	invariants: { noted: ({ state }) => !state.wrong }
});
