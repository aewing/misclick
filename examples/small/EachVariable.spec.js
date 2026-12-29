import { spec } from 'misclick';
import EachVariable from './EachVariable.svelte';

export default spec(EachVariable, { invariants: { allBelowTwo: ({ state }) => Object.values(state).every((v) => v < 2) } });
