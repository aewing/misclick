import { spec } from 'misclick';
import Scrolls from './Scrolls.svelte';

export default spec(Scrolls, {
	never: ['clicks', 'keys', 'unmounts']
});
