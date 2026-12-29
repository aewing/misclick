import { always, eventually, spec } from 'misclick';
import Blinks from './Blinks.svelte';

export default spec(Blinks, {
	never: ['unmounts', 'keys', 'clicks'],
	temporal: {
		again: always(eventually(({ state }) => state.on))
	}
	// Nothing says that a timer ever runs.
});
