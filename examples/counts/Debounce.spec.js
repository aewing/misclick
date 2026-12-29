import { spec } from 'misclick';
import Debounce from './Debounce.svelte';

export default spec(Debounce, {
	never: ['keys', 'unmounts']
});
