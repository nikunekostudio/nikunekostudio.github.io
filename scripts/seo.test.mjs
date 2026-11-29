import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {pages,origin} from './seo-catalog.mjs';
const source=fs.readFileSync(new URL('../seo.js',import.meta.url),'utf8');
for(const lang of ['ja','en'])test(`metadata is stable and complete for ${lang}, including DOMContentLoaded ordering`,()=>{
  for(const p of pages){
    const html=fs.readFileSync(new URL('..'+p.path+'index.html',import.meta.url),'utf8');
    if(p.ownLanguage){
      assert.ok(!html.includes('src="/seo.js"'),p.path+' retains its own language and title controls');
      continue;
    }
    const data=JSON.parse(html.match(/id="seo-language-data">(.*?)<\/script>/s)[1]);
    for(const state of ['loading','interactive','complete']){
      const values={};let listener;
      const document={readyState:state,title:'previous title',getElementById:()=>({textContent:JSON.stringify(data)}),querySelector:s=>({setAttribute:(k,v)=>{values[s+':'+k]=v}}),addEventListener:(name,fn)=>{assert.equal(name,'DOMContentLoaded');listener=fn}};
      vm.runInNewContext(source,{document,location:{search:`?lang=${lang}&utm_source=test`},URLSearchParams});
      if(state==='loading')listener();
      assert.equal(document.title,lang==='en'?data.enTitle:data.title);
      assert.equal(values['meta[name="description"]:content'],lang==='en'?data.enDescription:data.description);
      assert.equal(values['link[rel="canonical"]:href'],origin+p.path);
      assert.equal(values['meta[property="og:url"]:content'],origin+p.path);
      assert.equal(values['meta[name="twitter:title"]:content'],document.title);
    }
  }
});
test('game runtime, storage, fetch, canvas and language state are not modified by SEO script',()=>{
  assert.ok(!/localStorage|sessionStorage|fetch\(|getContext|documentElement|\.lang\s*=/.test(source));
});

test('public games and articles linked from their listings are in the sitemap',()=>{
  const sitemap=fs.readFileSync(new URL('../sitemap.xml',import.meta.url),'utf8');
  const urls=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]));
  for(const listing of ['/games/','/blog/']){
    const html=fs.readFileSync(new URL('..'+listing+'index.html',import.meta.url),'utf8');
    for(const [,href] of html.matchAll(/<a\b[^>]*?\bhref=["']([^"']+)["']/gi)){
      const target=new URL(href,origin+listing);
      if(target.origin===origin && target.pathname.startsWith(listing) && target.pathname.endsWith('/')){
        assert.ok(urls.has(origin+target.pathname),listing+' links to an unlisted page '+target.pathname);
      }
    }
  }
});

test('old game URLs take visitors to the playable pages and preserve language and fragment',()=>{
  const redirects=fs.readFileSync(new URL('../_redirects',import.meta.url),'utf8').trim().split(/\r?\n/);
  for(const [legacy,target] of [['games-index','/games/'],['quiz-index','/games/quiz/beginner/']]){
    for(const suffix of ['', '.html'])assert.ok(redirects.includes(`/games/${legacy}${suffix} ${target} 301`));
    const html=fs.readFileSync(new URL(`../games/${legacy}.html`,import.meta.url),'utf8');
    assert.ok(html.includes(`rel="canonical" href="${origin}${target}"`));
    assert.ok(html.includes(`<a href="${target}">`));
    const script=html.match(/<script>(.*?)<\/script>/s)[1];
    let redirected;
    const location={search:'?lang=en&utm_source=archive',hash:'#result',replace:url=>{redirected=url}};
    vm.runInNewContext(script,{location});
    assert.equal(redirected,target+location.search+location.hash);
  }
});
