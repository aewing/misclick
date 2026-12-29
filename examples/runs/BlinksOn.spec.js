import { always, eventually, spec, weak } from 'misclick';
import Blinks from './Blinks.svelte';

export default spec(Blinks, {
	never: ['unmounts', 'keys', 'clicks'],
	temporal: {
		again: always(eventually(({ state }) => state.on))
	},
	fairness: [weak('timers')]
});
