import { spec } from 'misclick';
import Asked from './Asked.svelte';

export default spec(Asked, {
	never: ['keys', 'unmounts']
});
