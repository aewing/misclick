import { spec } from 'misclick';
import Resets from './Resets.svelte';

export default spec(Resets, {
	never: ['keys', 'unmounts']
});
