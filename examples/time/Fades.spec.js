import { spec } from 'misclick';
import Fades from './Fades.svelte';

export default spec(Fades, {
	never: ['interrupts', 'keys', 'unmounts']
});
