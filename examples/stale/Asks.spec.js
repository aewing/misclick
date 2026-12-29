import { spec } from 'misclick';
import Asks from './Asks.svelte';

export default spec(Asks, {
	never: ['keys', 'unmounts']
});
