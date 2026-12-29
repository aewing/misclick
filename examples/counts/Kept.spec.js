import { spec } from 'misclick';
import Kept from './Kept.svelte';

export default spec(Kept, {
	never: ['keys', 'unmounts']
});
