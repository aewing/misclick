import { spec } from 'misclick';
import Session from '../clock/Session.svelte';

export default spec(Session, { invariants: { neverExpires: ({ state }) => !state.expierd } });
