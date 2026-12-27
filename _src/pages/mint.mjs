import { e, pageHead } from "../lib.mjs";

// The address of the April 2026 purchase page. The page itself is kept in _src/legacy/mint-2026-04.html and is not
// served. Reopening a sale is the owner's decision and would be a new page, not a restored file.
export default (ctx) => {
  const { site } = ctx;
  return {
    path: "mint.html",
    nav: "protocol",
    noindex: true,
    title: "Node licence sale: closed",
    description: "The sale of BCCS node licences is closed. It stays closed until the network that a licence refers to exists and operates.",
    body: `
${pageHead({
  crumbs: [["BCCS", "/"], ["Protocol research", "/protocol.html"], ["Node licence sale"]],
  eyebrow: "Protocol research · concept",
  title: "The node licence sale is closed",
  lead: "Since 27 December 2026 no licence is offered here and no application is taken. A node licence refers to a verification network that does not operate yet. The sale stays closed until that network exists.",
})}
<section class="band">
  <div class="wrap narrow">
    <div class="note note--refuse">
      <h2 style="font-size:1.3rem">Do not send payment</h2>
      <p>This site no longer connects to a wallet and asks for no payment in any digital asset. If a message, a page or a person offers you a BCCS licence or token, it does not come from us.</p>
    </div>
    <h2 style="margin-top:2rem">If you applied or paid earlier</h2>
    <p>Write to <a href="mailto:${e(site.contact.email)}">${e(site.contact.email)}</a> with the date and the wallet address you used. Never send a private key or a recovery phrase; nobody here will ask for one.</p>
    <h2>What continues</h2>
    <ul>
      <li>The protocol remains a line of research. Its documents and the state of every part are on the <a href="/protocol.html">protocol research</a> page.</li>
      <li>The evidence service does not depend on it and is paid by invoice: <a href="/services.html">services and prices</a>.</li>
    </ul>
  </div>
</section>
`,
  };
};
