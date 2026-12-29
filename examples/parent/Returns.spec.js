import { any, returns, spec } from 'misclick';
import Returns from './Returns.svelte';

export default spec(Returns, {
	props: { allowed: returns(true), user: any('ann', 'bob') },
	invariants: { sameUser: ({ state }) => !state.wrong }
});
