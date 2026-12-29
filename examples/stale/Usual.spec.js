import { spec } from 'misclick';
import Usual from './Usual.svelte';

export default spec(Usual, {
	never: ['keys', 'unmounts']
});
