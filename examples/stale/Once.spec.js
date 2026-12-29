import { spec } from 'misclick';
import Once from './Once.svelte';

export default spec(Once, {
	never: ['keys', 'unmounts']
});
