import { spec } from 'misclick';
import Anew from './Anew.svelte';

export default spec(Anew, {
	never: ['keys', 'unmounts']
});
