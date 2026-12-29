import { spec } from 'misclick';
import Choice from './Choice.svelte';

export default spec(Choice, {
	never: ['unmounts', 'clicks']
});
