import test from 'node:test';
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {portfolio} from '../portfolio.config.js';
import {Cards,Header,ProjectDetail,PrintDocument,PrintMobileDocument} from '../portfolio.components.js';

test('all 69 supplied artworks appear once in the nine collections',()=>{
  assert.equal(portfolio.artwork.length,69);
  assert.equal(portfolio.projects.length,9);
  const ids=portfolio.projects.flatMap(p=>p.images.map(a=>a.id));
  assert.equal(ids.length,69);assert.equal(new Set(ids).size,69);
  assert.ok(portfolio.projects.every(p=>p.images.includes(p.cover)));
});
test('all artwork and preview files are local and exist',async()=>{
  for(const art of portfolio.artwork){
    assert.ok(art.width>0&&art.height>0);
    for(const asset of [art.src,art.thumbnail]){
      assert.match(asset,/^assets\/work\/[a-z0-9-]+\.(webp|jpg)$/);
      await access(new URL('../'+asset,import.meta.url));
    }
  }
});
test('categories cover every collection and detail routes are unique',()=>{
  assert.equal(new Set(portfolio.projects.map(p=>p.id)).size,9);
  for(const p of portfolio.projects){
    assert.ok(portfolio.filters.includes(p.category));
    assert.ok(Cards([p]).includes(`#work/${p.id}`));
    assert.ok(ProjectDetail(portfolio,p).includes('id="project-title"'));
  }
});
test('PDF uses all full artworks, excludes cropped previews, and dynamically syncs future works',()=>{
  const html=PrintDocument(portfolio);
  assert.equal((html.match(/class="pdf-page/g)||[]).length,38);
  assert.ok(!html.includes('-thumb.webp'));
  for(const art of portfolio.artwork)assert.ok(html.includes(`assets/print/${art.id}.jpg`));
  assert.ok(html.includes('09 SERIES · 69 WORKS'));
  assert.ok(html.includes('href="#ed-chapter-magnetic-keyboard"'));

  // Verify future added works and collections sync automatically into stats, TOC, and pages.
  const extended=structuredClone(portfolio);
  const newArt={
    id:'future-device-01',group:'future-device',title:'未来新品',
    src:'assets/work/future-device-01.webp',thumbnail:'assets/work/future-device-01-thumb.webp',
    width:1600,height:1600,previewCropped:false,
  };
  extended.artwork.push(newArt);
  extended.projects.push({
    id:'future-device',number:'10',title:'未来新品 · 概念验证',english:'FUTURE CONCEPT.',
    category:'三维渲染',description:'新增作品同步测试。',cover:newArt,images:[newArt],tone:'#090c11',tags:['新品渲染'],
  });
  const extendedHtml=PrintDocument(extended);
  assert.equal((extendedHtml.match(/class="pdf-page/g)||[]).length,39);
  assert.ok(extendedHtml.includes('10 SERIES · 70 WORKS'));
  assert.ok(extendedHtml.includes('assets/print/future-device-01.jpg'));
  assert.ok(extendedHtml.includes('data-fallback="assets/work/future-device-01.webp"'));
  assert.ok(extendedHtml.includes('href="#ed-chapter-future-device"'));

  // Mobile 9:16 edition includes all 69 artworks and dynamically syncs future works
  const mobileHtml=PrintMobileDocument(portfolio);
  assert.equal((mobileHtml.match(/class="pdf-page/g)||[]).length,53);
  assert.ok(!mobileHtml.includes('-thumb.webp'));
  for(const art of portfolio.artwork)assert.ok(mobileHtml.includes(`assets/print/${art.id}.jpg`));
  const mobileExtended=PrintMobileDocument(extended);
  assert.equal((mobileExtended.match(/class="pdf-page/g)||[]).length,54);
  assert.ok(mobileExtended.includes('10 SERIES · 70 WORKS'));
  assert.ok(mobileExtended.includes('assets/print/future-device-01.jpg'));
});
test('PDF and JPG downloads are same-origin for desktop and mobile and configurable text is escaped',()=>{
  const header=Header(portfolio);assert.ok(header.includes('download='));assert.ok(header.includes(portfolio.pdf));assert.ok(header.includes(portfolio.pdfMobile));assert.ok(header.includes(portfolio.jpg));assert.ok(header.includes(portfolio.jpgMobile));
  const copy=structuredClone(portfolio);copy.projects[0].title='<img onerror="bad()">';
  assert.ok(!Cards(copy.projects).includes('<img onerror='));
  assert.ok(!ProjectDetail(copy,copy.projects[0]).includes('<img onerror='));
});
