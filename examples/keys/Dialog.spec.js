import { spec } from 'misclick';
import Dialog from './Dialog.svelte';

export default spec(Dialog, {
	never: ['unmounts']
});
