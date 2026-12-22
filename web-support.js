/* CHURCH WEB SUPPORT: the one place to change the email address.
   Type the new address between the quote marks below and save.
   All three event pages use it. Nothing else needs to change. */
var WEB_SUPPORT_EMAIL = 'bridgewayhbweb@gmail.com';

/* Below here: turns the words "church web support" on a page into an email link. */
function webSupport(root) {
  var words = 'church web support', email = (WEB_SUPPORT_EMAIL || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  var walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), found = [], n;
  while ((n = walk.nextNode())) if (n.data.indexOf(words) > -1 && !n.parentNode.closest('a,script,style')) found.push(n);
  found.forEach(function (t) {
    var rest = t.splitText(t.data.indexOf(words)), a = document.createElement('a');
    rest.splitText(words.length);
    a.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Help with the events pages (' + document.title.split(' | ')[0] + ')');
    a.style.cssText = 'display:inline-block;padding:12px 0;margin:-12px 0;color:#660000;font-weight:600;text-decoration:underline';
    rest.parentNode.replaceChild(a, rest);
    a.appendChild(rest);
  });
}
webSupport(document.body);
