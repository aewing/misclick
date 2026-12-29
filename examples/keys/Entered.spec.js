import { spec } from 'misclick';
import Entered from './Entered.svelte';

export default spec(Entered, { types: ['a'], invariants: { hasName: ({ state }) => !state.sent || state.name !== '' } });
