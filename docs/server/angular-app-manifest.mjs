
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: "/ng-deploy/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/ng-deploy"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 443, hash: "369330fa58aea2812b547dd3537fd14a458ccc55bb69048cb4d948de1b6ca128", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 956, hash: "a807f6f42e960057322100bcd746346650f9e532b03591c4d68bd24ad0da6f7c", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "index.html": {size: 616, hash: "6be4cc065096b0f17f4c2a8f2a8e39788d20f8d804f75b01b65333e28eba8777", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "styles-5INURTSO.css": {size: 0, hash: "menYUTfbRu8", text: () => import("./assets-chunks/styles-5INURTSO_css.mjs").then(m => m.default)}
  },
};
