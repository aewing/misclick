import { spec } from 'misclick';
import Items from './Items.svelte';

export default spec(Items, {
	never: ['keys', 'unmounts']
});
