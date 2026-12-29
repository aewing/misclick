import { spec } from 'misclick';
import AddressBar from './AddressBar.svelte';

export default spec(AddressBar, { never: ['keys', 'unmounts', 'actsTwice'], invariants: { stays: ({ state }) => !state.lost } });
