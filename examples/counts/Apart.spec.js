import { spec } from 'misclick';
import Apart from './Apart.svelte';

export default spec(Apart, {
	never: ['keys', 'unmounts']
});
