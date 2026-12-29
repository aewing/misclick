import { returns, spec } from 'misclick';
import Kept from './Kept.svelte';

export default spec(Kept, {
	props: { label: returns('a', 'b') },
	never: ['keys', 'unmounts']
});
