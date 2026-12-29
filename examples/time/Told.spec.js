import { spec } from 'misclick';
import Told from './Told.svelte';

export default spec(Told, {
	never: ['interrupts', 'keys', 'unmounts']
});
