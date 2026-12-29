import { spec } from 'misclick';
import Time from './Time.svelte';

export default spec(Time, {
	never: ['keys', 'unmounts']
});
