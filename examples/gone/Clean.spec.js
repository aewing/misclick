import { spec } from 'misclick';
import Clean from './Clean.svelte';

export default spec(Clean, { never: ['clicks', 'keys'] });
