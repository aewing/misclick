import { spec } from 'misclick';
import Filled from './Filled.svelte';

export default spec(Filled, {
	never: ['keys', 'unmounts']
});
