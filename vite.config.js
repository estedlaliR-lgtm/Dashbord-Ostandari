import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
const pages = [
  'index.html','dashboard/index.html','users/list/index.html','users/add/index.html','users/roles/index.html','positions/index.html',
  'units/list/index.html','units/chart/index.html','units/add/index.html','processes/list/index.html','processes/create/index.html',
  'processes/stages/index.html','requests/index.html','reports/index.html','activity/index.html','settings/index.html','login/index.html','login/verify/index.html'
];
const chrome = {
  name: 'shared-dashboard-chrome',
  transformIndexHtml(html) {
    const top = fs.readFileSync(path.resolve('src/shared-top.html'),'utf8');
    const bottom = fs.readFileSync(path.resolve('src/shared-bottom.html'),'utf8');
    return html.replace('<!-- SHARED_CHROME_TOP -->', top).replace('<!-- SHARED_CHROME_BOTTOM -->', bottom);
  }
};
export default defineConfig({
  base: '/',
  plugins: [chrome],
  build: { rollupOptions: { input: pages.reduce((map, page) => { map[page.replaceAll('/','_').replace('.html','')] = path.resolve(page); return map; }, {}) } },
  server: { allowedHosts: ['3000-i3tac70r3wzkaiqii2wnw-de5f8815.us5.manus.computer','3000-iiuv4lkr1sgup5fgjatrs-6668e1fb.us3.manus.computer','.us3.manus.computer'] }
});
