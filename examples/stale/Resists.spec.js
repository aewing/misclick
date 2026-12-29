import { spec } from 'misclick';
import Resists from './Resists.svelte';

export default spec(Resists, {
	never: ['keys', 'unmounts']
});
