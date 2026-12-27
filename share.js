/* Generate sharing links from the current public HTTPS deployment. No external
   QR service, no collection of visitor data, no dependency on the old host. */
function getShareUrl(href) {
  const url = new URL(href);
  if (url.protocol !== "https:" || ["localhost","127.0.0.1","[::1]"].includes(url.hostname)) return null;
  url.search = "";
  url.hash = "";
  if (url.pathname.endsWith("/index.html")) url.pathname = url.pathname.slice(0,-10);
  return url.href;
}
function makeQrSvg(url, qrFactory) {
  const qr = qrFactory(0, "M");
  qr.addData(url, "Byte");
  qr.make();
  return qr.createSvgTag({cellSize: 8, margin: 32, scalable: true, title: "Ibri Digital Investment Journey"}).replace('fill="black"', 'fill="#2E1A47"');
}
if (typeof module !== "undefined" && module.exports) module.exports = {getShareUrl,makeQrSvg};
