import { spec } from 'misclick';
import Parts from './Parts.svelte';

export default spec(Parts, {
	never: ['keys', 'unmounts']
});
