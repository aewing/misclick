import { settles, spec } from 'misclick';
import AfterTheCall from './AfterTheCall.svelte';

export default spec(AfterTheCall, { props: { close: settles({ ok: ['closed'] }) }, atMost: { close: 1 } });
