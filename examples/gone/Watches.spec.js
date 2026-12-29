import { spec } from 'misclick';
import Watches from './Watches.svelte';

export default spec(Watches, {
	never: ['keys', 'clicks']
});
