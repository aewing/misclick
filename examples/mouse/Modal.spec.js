import { settles, spec } from 'misclick';
import Modal from './Modal.svelte';

export default spec(Modal, {
	props: { next: settles({ ok: ['now'] }) },
	invariants: { neverFound: ({ state }) => !state.found }
});
