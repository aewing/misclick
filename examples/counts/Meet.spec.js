import { spec } from 'misclick';
import Meet from './Meet.svelte';

export default spec(Meet, {
	never: ['keys', 'unmounts']
});
