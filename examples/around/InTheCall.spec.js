import { settles, spec } from 'misclick';
import InTheCall from './InTheCall.svelte';

export default spec(InTheCall, { props: { close: settles({ ok: ['closed'] }) }, atMost: { close: 1 } });
