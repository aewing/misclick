import { spec } from 'misclick';
import Loops from './Loops.svelte';

export default spec(Loops, {
	never: ['keys', 'unmounts']
});
