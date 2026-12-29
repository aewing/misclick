import { settles, spec } from 'misclick';
import SaveNote from './SaveNote.svelte';

export default spec(SaveNote, {
	// save() may work or fail, at any time.
	props: { save: settles({ ok: ['saved'], error: ['offline'] }) },

	invariants: {
		canTryAgainAfterAnError: ({ state }) =>
			!(state.saving && state.error !== '')
	}
});
