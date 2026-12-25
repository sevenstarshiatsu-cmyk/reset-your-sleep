/**
 * Marks a device as one that has opened the Full Pack, so shared pages can say
 * "Your Full Pack" in place of the offer. It unlocks nothing: the signed
 * session cookie in packAuth.ts is what opens the pack. The mark holds "1".
 */
export const OWNER_COOKIE = 'rys_owner';
export const LAST_PIECE_KEY = 'rys:pack:last';
const DAYS = 90;

export const ownerCookie = (on: boolean) => ({
  name: OWNER_COOKIE,
  value: on ? '1' : '',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: on ? DAYS * 86400 : 0,
});

/**
 * Runs in <head> before first paint, like the light script. Sets data-owner
 * for pack owners and data-subscriber for anyone who has arrived from one of
 * Steven's emails; globals.css shows and hides the few lines that differ.
 */
export const READER_SCRIPT = `
(function () {
  var h = document.documentElement;
  try { if (/(?:^|; )${OWNER_COOKIE}=1/.test(document.cookie)) h.setAttribute('data-owner', ''); } catch (e) {}
  try {
    if (new URLSearchParams(location.search).get('utm_source') === 'kit') localStorage.setItem('rys:subscriber', '1');
    if (localStorage.getItem('rys:subscriber')) h.setAttribute('data-subscriber', '');
  } catch (e) {}
})();
`;
