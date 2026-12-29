import { spec } from 'misclick';
import Fresh from './Fresh.svelte';

export default spec(Fresh, { never: ['keys', 'unmounts'] });
