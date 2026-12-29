import { spec } from 'misclick';
import Live from './Live.svelte';

export default spec(Live, {
	never: ['keys', 'unmounts']
});
