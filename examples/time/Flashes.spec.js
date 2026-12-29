import { spec } from 'misclick';
import Flashes from './Flashes.svelte';

export default spec(Flashes, {
	never: ['keys', 'unmounts']
});
