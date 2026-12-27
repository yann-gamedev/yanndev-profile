import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Compile JSX through the same Vite pipeline used by development and production.
test('portfolio keeps all sections, skills, previews and deployment settings', async () => {
  const server = await createServer({ server: { middlewareMode: true } });
  try {
    const { default: App } = await server.ssrLoadModule('/src/App.jsx');
    const html = renderToStaticMarkup(createElement(App));
    for (const id of ['top', 'about', 'stack', 'work', 'journey', 'achievements', 'articles', 'contact']) {
      assert.ok(html.includes(`id="${id}" data-section="true"`), `Missing section: ${id}`);
    }
    assert.ok(html.includes('href="/baja-bayang/"'), 'Home must link to the game page');
    assert.equal((html.match(/class="skill"/g) ?? []).length, 18);
    assert.equal((html.match(/class="badge-card"/g) ?? []).length, 10);
    assert.equal((html.match(/class="badge-card__view"/g) ?? []).length, 9);
    assert.equal((html.match(/class="ch"/g) ?? []).length, 7);
    assert.ok(html.includes('id="skillPoints">47</b>'));
    for (const [, pages] of html.matchAll(/data-preview="([^"]+)"/g)) {
      for (const page of pages.split('|')) assert.ok(existsSync(resolve('public', page)), page);
    }
    const { default: ArticlesPage, ArticleReader, ArticleList } = await server.ssrLoadModule('/src/Articles.jsx');
    const { articles, getPublishedArticles, readingMinutes } = await server.ssrLoadModule('/src/content/articles.js');
    const listing = renderToStaticMarkup(createElement(ArticlesPage));
    const draft = articles.find(article => article.slug === 'judul-artikel-pertama');
    assert.ok(listing.includes('▸ VIEW'), 'Article listing must show VIEW');
    const firstArticle = articles.find(article => article.slug === 'paru-paru-borneo-terbakar-istana-pura-pura-buta');
    assert.equal(firstArticle.title, 'Paru-Paru Borneo Terbakar, Istana Pura-Pura Buta');
    assert.ok(listing.includes(`href="/articles/${firstArticle.slug}/"`));
    assert.ok(!listing.includes(draft.title), 'Draft must not be listed');
    assert.ok(!listing.includes('Dari ide menjadi tulisan'), 'Demo must not be listed');
    const articlePage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${firstArticle.slug}/` }));
    assert.ok(articlePage.includes(firstArticle.title));
    assert.ok(articlePage.includes('src="/assets/articles/borneo-karhutla.jpeg"'));
    assert.ok(articlePage.includes('src="/assets/articles/relawan-karhutla.jpeg"'));
    assert.ok(articlePage.includes('kebusukan ini ke permukaan'));
    assert.ok(articlePage.includes('PM2.5)'));
    assert.ok(articlePage.includes('tindakan bela negara yang paling terhormat.'));
    assert.equal(firstArticle.sections.length, 7);
    assert.equal(firstArticle.sections[5].list.length, 3);
    for (const image of [firstArticle.cover, firstArticle.sections[1].image]) {
      assert.ok(existsSync(resolve('public', `.${image.src}`)));
    }
    const solidarity = getPublishedArticles()[0];
    assert.equal(solidarity.slug, 'solidaritas-saat-bencana-sebagai-wujud-bela-negara');
    assert.equal(solidarity.date, '2026-12-07');
    assert.equal(solidarity.sections.length, 7);
    assert.equal(solidarity.references.length, 18);
    assert.ok(html.includes(`href="/articles/${solidarity.slug}/"`), 'Home preview must include new article');
    const solidarityPage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${solidarity.slug}/` }));
    assert.equal((solidarityPage.match(/<table>/g) ?? []).length, 1);
    assert.equal((solidarityPage.match(/<h3>/g) ?? []).length, 9);
    assert.equal((solidarityPage.match(/<strong>/g) ?? []).length, 9);
    assert.ok(solidarityPage.includes('1.926.948 jiwa di 18 kabupaten/kota'));
    assert.ok(solidarityPage.includes('href="#wujud-nyata-solidaritas"'));
    assert.ok(solidarityPage.includes('saling menggenggam ketika musibah datang.'));
    assert.ok(solidarityPage.includes('Penanggulangan Bencana.</li>'));
    assert.ok(!solidarityPage.includes('article-cover'));
    assert.ok(readingMinutes(solidarity) >= 8);
    const solidarityPreview = renderToStaticMarkup(createElement(ArticleList, { entries: [solidarity] }));
    assert.ok(!solidarityPreview.includes('article-cover'));
    const culture = articles.find(article => article.slug === 'melestarikan-budaya-lokal-sebagai-wujud-bela-negara');
    assert.ok(listing.indexOf(solidarity.title) < listing.indexOf(culture.title), 'New entry must lead articles on same date');
    assert.equal(culture.slug, 'melestarikan-budaya-lokal-sebagai-wujud-bela-negara');
    assert.equal(culture.date, '2026-12-07');
    assert.equal(culture.sections.length, 7);
    assert.equal(culture.references.length, 17);
    assert.ok(html.includes(`href="/articles/${culture.slug}/"`), 'Home preview must include new article');
    assert.ok(listing.includes(`href="/articles/${culture.slug}/"`));
    const culturePage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${culture.slug}/` }));
    assert.equal((culturePage.match(/<table>/g) ?? []).length, 2);
    assert.equal((culturePage.match(/<h3>/g) ?? []).length, 14);
    assert.ok(culturePage.includes('<th scope="row">Post-Gen Z</th><td>61,7%</td>'));
    assert.ok(culturePage.includes('<th scope="row">Ekonomi Budaya</th><td>29,50</td>'));
    assert.ok(culturePage.includes('href="#wujud-nyata-pelestarian"'));
    assert.ok(culturePage.includes('cepat atau lambat hanya akan tinggal sebagai cerita.'));
    assert.ok(culturePage.includes('Pasal 32 ayat (1).</li>'));
    assert.ok(!culturePage.includes('article-cover'));
    assert.ok(readingMinutes(culture) >= 8);
    const culturePreview = renderToStaticMarkup(createElement(ArticleList, { entries: [culture] }));
    assert.ok(!culturePreview.includes('article-cover'));
    const gambling = articles.find(article => article.slug === 'kalah-sebelum-bermain-melawan-judi-online');
    assert.ok(listing.indexOf(culture.title) < listing.indexOf(gambling.title), 'New entry must lead articles on same date');
    assert.equal(gambling.slug, 'kalah-sebelum-bermain-melawan-judi-online');
    assert.equal(gambling.date, '2026-12-07');
    assert.equal(gambling.sections.length, 7);
    assert.equal(gambling.references.length, 23);
    assert.ok(html.includes(`href="/articles/${gambling.slug}/"`), 'Home preview must include new article');
    const gamblingPage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${gambling.slug}/` }));
    assert.equal((gamblingPage.match(/<table>/g) ?? []).length, 1);
    assert.equal((gamblingPage.match(/<h3>/g) ?? []).length, 13);
    assert.equal((gamblingPage.match(/<strong>/g) ?? []).length, 14);
    assert.ok(gamblingPage.includes('<th scope="row">Semester I 2026</th><td>Rp86,82 triliun</td>'));
    assert.ok(gamblingPage.includes('href="#melawan-judi-online"'));
    assert.ok(gamblingPage.includes('memilih untuk tidak mempertaruhkan masa depannya.'));
    assert.ok(gamblingPage.includes('Republik Indonesia. Kitab Undang-Undang Hukum Pidana (KUHP).</li>'));
    assert.ok(!gamblingPage.includes('article-cover'));
    assert.ok(readingMinutes(gambling) >= 10);
    const gamblingPreview = renderToStaticMarkup(createElement(ArticleList, { entries: [gambling] }));
    assert.ok(!gamblingPreview.includes('article-cover'));
    const hoaks = articles.find(article => article.slug === 'melawan-hoaks-dan-disinformasi-sebagai-wujud-bela-negara');
    assert.ok(listing.indexOf(gambling.title) < listing.indexOf(hoaks.title), 'New entry must lead articles on same date');
    assert.equal(hoaks.slug, 'melawan-hoaks-dan-disinformasi-sebagai-wujud-bela-negara');
    assert.equal(hoaks.date, '2026-12-07');
    assert.equal(hoaks.sections.length, 7);
    assert.equal(hoaks.references.length, 23);
    assert.ok(listing.includes(`href="/articles/${hoaks.slug}/"`));
    const hoaksPage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${hoaks.slug}/` }));
    assert.equal((hoaksPage.match(/<table>/g) ?? []).length, 2);
    assert.equal((hoaksPage.match(/<h3>/g) ?? []).length, 14);
    assert.equal((hoaksPage.match(/<strong>/g) ?? []).length, 18);
    assert.ok(hoaksPage.includes('<td>411.055</td><td>Rp9 triliun</td>'));
    assert.ok(hoaksPage.includes('href="#literasi-digital-sebagai-bela-negara"'));
    assert.ok(hoaksPage.includes('warganya tidak mudah diperdaya.'));
    assert.ok(hoaksPage.includes('Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.</li>'));
    assert.ok(!hoaksPage.includes('article-cover'));
    assert.ok(readingMinutes(hoaks) >= 10);
    const hoaksPreview = renderToStaticMarkup(createElement(ArticleList, { entries: [hoaks] }));
    assert.ok(!hoaksPreview.includes('article-cover'));
    const localProducts = articles.find(article => article.slug === 'cinta-tanah-air-dalam-keranjang-belanja');
    assert.ok(listing.indexOf(hoaks.title) < listing.indexOf(localProducts.title), 'Newest article must be first');
    assert.equal(localProducts.slug, 'cinta-tanah-air-dalam-keranjang-belanja');
    assert.equal(localProducts.date, '2026-12-06');
    assert.ok(listing.indexOf(localProducts.title) < listing.indexOf(firstArticle.title), 'Newest article must be first');
    const localPage = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${localProducts.slug}/` }));
    assert.equal(localProducts.sections.length, 6);
    assert.equal(localProducts.references.length, 19);
    assert.equal((localPage.match(/<h3>/g) ?? []).length, 6);
    assert.equal((localPage.match(/<table>/g) ?? []).length, 1);
    assert.equal((localPage.match(/<strong>/g) ?? []).length, 10);
    assert.ok(localPage.includes('<th scope="row">Penyerapan tenaga kerja</th>'));
    assert.ok(localPage.includes('sekitar 97% (119 juta orang)'));
    assert.ok(localPage.includes('karya bangsanya sendiri.'));
    assert.ok(localPage.includes('href="#potret-data"'));
    assert.ok(localPage.includes('Republik Indonesia. (2002). Undang-Undang Nomor 3 Tahun 2002 tentang Pertahanan Negara.</li>'));
    assert.ok(!localPage.includes('href="undefined"'));
    assert.ok(!localPage.includes('article-cover'), 'Text-only article must not show photo section');
    const localPreview = renderToStaticMarkup(createElement(ArticleList, { entries: [localProducts] }));
    assert.ok(!localPreview.includes('article-cover'), 'Text-only preview must not show photo section');
    assert.ok(readingMinutes(localProducts) >= 10);
    const newest = articles.find(article => article.slug === 'panduan-agent-context-untuk-pemula');
    const guide = renderToStaticMarkup(createElement(ArticlesPage, { pathname: `/articles/${newest.slug}/` }));
    assert.equal(newest.sections.length, 9);
    assert.equal((guide.match(/<table>/g) ?? []).length, 4);
    assert.ok(guide.includes('<th scope="col">File</th>'));
    assert.ok(guide.includes('<th scope="row">STRUCTURE.md</th>'));
    assert.ok(guide.includes('<pre tabindex="0" aria-label="AGENT.md"><code># AGENT.md'));
    assert.ok(guide.includes('<strong>Commit, lalu update dokumen.</strong>'));
    assert.ok(guide.includes('Transkrip prompt asli'));
    assert.ok(guide.includes('siapa yang boleh melihat file ini?'));
    assert.ok(guide.includes('<details class="reading-contents-mobile">'));
    assert.ok(readingMinutes(newest) > readingMinutes({ ...newest, sections: newest.sections.map(({ blocks, ...section }) => section) }), 'Reading time must include tables, code and lists');
    for (const image of [newest.cover, ...newest.sections.flatMap(section => (section.blocks ?? []).filter(block => block.type === 'image').map(block => block.image))]) {
      assert.ok(existsSync(resolve('public', `.${image.src}`)), image.src);
      assert.ok(guide.includes(`alt="${image.alt}"`));
    }
    const escapedBlock = renderToStaticMarkup(createElement(ArticleReader, { article: { ...newest, sections: [{ id: 'safe', title: 'Safe', blocks: [
      { type: 'code', label: 'Code', text: '<script>alert(1)</script>' },
      { type: 'table', caption: 'Table', headers: ['Header'], rows: [['<img onerror=alert(1)>']] },
    ] }] } }));
    assert.ok(escapedBlock.includes('&lt;script&gt;'));
    assert.ok(escapedBlock.includes('&lt;img onerror=alert(1)&gt;'));
    assert.throws(() => getPublishedArticles([{ ...newest, sections: [{ id: 'bad-image', title: 'Image', blocks: [{ type: 'image', image: { src: 'javascript:alert(1)', alt: 'Bad' } }] }] }]));
    const missing = renderToStaticMarkup(createElement(ArticlesPage, { pathname: '/articles/judul-artikel-pertama/' }));
    assert.ok(missing.includes('FILE NOT FOUND'), 'Draft must not have a public reader');
    const fixture = { ...draft, published: true, title: '<script>alert(1)</script>', cover: { src: '/assets/images/zuma.png', alt: 'Foto artikel', caption: 'Kredit foto' } };
    const [published] = getPublishedArticles([fixture]);
    const reader = renderToStaticMarkup(createElement(ArticleReader, { article: published }));
    assert.ok(reader.includes('&lt;script&gt;'), 'Article content must be escaped');
    assert.ok(reader.includes('href="#pendahuluan"'));
    assert.ok(reader.includes('BAGIKAN ARTIKEL'));
    assert.ok(reader.includes('src="/assets/images/zuma.png"'));
    assert.ok(reader.includes('<figcaption>Kredit foto</figcaption>'));
    assert.ok(reader.includes(fixture.sections[0].paragraphs[0]));
    const preview = renderToStaticMarkup(createElement(ArticleList, { entries: [published] }));
    assert.ok(preview.includes('▸ VIEW'));
    assert.ok(preview.includes('href="/articles/judul-artikel-pertama/"'));
    assert.ok(!preview.includes(fixture.sections[0].paragraphs[0]), 'Preview must not contain full article text');
    assert.ok(preview.includes('alt="Foto artikel"'));
    const noPhoto = renderToStaticMarkup(createElement(ArticleReader, { article: draft }));
    assert.ok(noPhoto.includes('NO IMAGE YET'));
    assert.throws(() => getPublishedArticles([{ ...fixture, cover: { src: 'javascript:alert(1)', alt: 'Bad' } }]));
    assert.throws(() => getPublishedArticles([{ ...fixture, cover: { src: '/assets/foto.jpg', alt: '' } }]));
    assert.ok(readingMinutes(published) >= 1);
    assert.throws(() => getPublishedArticles([{ ...fixture, slug: '../escape' }]));
    assert.throws(() => getPublishedArticles([fixture, fixture]));
    assert.throws(() => getPublishedArticles([{ ...fixture, references: [{ title: 'Bad', url: 'javascript:alert(1)' }] }]));
    const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
    assert.equal(config.framework, 'vite');
    assert.equal(config.outputDirectory, 'dist');
    assert.ok(!readFileSync('index.html', 'utf8').includes('script.js'));
  } finally {
    await server.close();
  }
});

test('game page offers the download, screenshots and controls in both languages', async () => {
  const server = await createServer({ server: { middlewareMode: true } });
  try {
    const { default: GamePage, downloadUrl, gamePages } = await server.ssrLoadModule('/src/Game.jsx');
    const { gameText } = await server.ssrLoadModule('/src/gameText.jsx');
    assert.deepEqual(gamePages.map(page => page.path), ['/baja-bayang/', '/baja-bayang/en/']);
    assert.deepEqual(Object.keys(gameText.en), Object.keys(gameText.id));
    for (const key of ['heroes', 'shots', 'controls', 'questions', 'notes']) assert.equal(gameText.en[key].length, gameText.id[key].length, key);
    const styles = [...readFileSync('src/game.css', 'utf8').matchAll(/url\((\/assets\/game\/[^)]+)\)/g)].map(match => match[1]);
    for (const page of gamePages) {
      const html = renderToStaticMarkup(createElement(GamePage, { pathname: page.path }));
      assert.equal((html.match(new RegExp(`href="${downloadUrl}"`, 'g')) ?? []).length, 2);
      for (const id of ['pasang', 'kontrol', 'masukan']) assert.ok(html.includes(`id="${id}"`) && html.includes(`href="#${id}"`), id);
      for (const other of gamePages) assert.ok(html.includes(`href="${other.path}"`), `${page.path} must link to ${other.path}`);
      const images = [...html.matchAll(/src="(\/assets\/game\/[^"]+)"/g)].map(match => match[1]);
      assert.equal(images.length, 8);
      for (const image of [...images, ...styles, page.image]) assert.ok(existsSync(resolve('public', `.${image}`)), image);
    }
  } finally {
    await server.close();
  }
});
