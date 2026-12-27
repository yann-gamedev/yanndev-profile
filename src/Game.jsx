import { useCallback, useEffect, useState } from 'react';
import { Clock, Viewer } from './components';
import { gameText } from './gameText';

export const gamePage = gameText.id.page;
export const gamePages = Object.values(gameText).map(text => text.page);
// Berkas game ada di GitHub Releases repo ini, bukan di dalam repo, karena ukurannya 54 MB.
export const downloadUrl = 'https://github.com/yann-gamedev/yanndev-profile/releases/download/baja-bayang-v1.0.0/BajaBayang-Windows.zip';

const mailUrl = text => `mailto:christiannbaguss@gmail.com?subject=${encodeURIComponent(text.feedbackSubject)}&body=${encodeURIComponent(text.questions.map((question, index) => `${index + 1}. ${question}\n\n`).join('\n'))}`;

export default function GamePage({ pathname = gamePage.path }) {
  const text = Object.values(gameText).find(({ page }) => page.path === pathname) ?? gameText.id;
  const { page, nav } = text;
  const [viewer, setViewer] = useState(null);
  const closeViewer = useCallback(() => setViewer(null), []);
  useEffect(() => {
    document.title = page.title;
    document.documentElement.lang = page.lang;
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
    } catch { /* Storage is optional. */ }
  }, [page]);
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* Theme still works. */ }
  }
  function openShot(event, [id, title, alt]) {
    setViewer({ app: 'BAJA_BAYANG.EXE', pages: [`/assets/game/${id}.webp`], title, alt, color: 'var(--amber)', opener: event.currentTarget });
  }
  return <>
    <header className="nav writing-nav">
      <a href="/" className="nav__logo" aria-label={nav.home}><span className="logo-mark">Y_</span></a>
      <nav className="nav__links" aria-label={nav.main}>
        <a href="/">HOME</a><a href="/articles/">ARTICLES</a><a href={page.path} className="is-active" aria-current="page">GAME</a>
      </nav>
      <div className="nav__right"><Clock /><button className="nav__theme" type="button" onClick={toggleTheme} aria-label={nav.theme}>◐</button><a className="nav__cta" href="/#contact">GET IN TOUCH</a></div>
    </header>

    <main className="game" id="top">
      {/* Meniru layar judul di dalam game: pemandangan yang sama, menunya menjadi tautan halaman, dan bahasa di kanan atas. */}
      <section className="title-screen">
        <div className="title-screen__scene" aria-hidden="true"><i className="hero-sprite hero-sprite--bima" /><i className="hero-sprite hero-sprite--rangga" /></div>
        <nav className="title-lang" aria-label="Bahasa / Language">
          {[['id', 'Indonesia'], ['en', 'English']].map(([lang, name]) =>
            <a key={lang} href={gameText[lang].page.path} lang={lang} hrefLang={lang} aria-current={lang === page.lang ? 'page' : undefined}>{name}</a>,
          )}
        </nav>
        <div className="title-screen__inner">
          <h1><img src="/assets/game/judul.svg" alt="Baja &amp; Bayang" width="132" height="56" /></h1>
          <p className="title-screen__lead">{text.lead}</p>
          <ul className="title-menu">
            <li><a className="title-menu__main" href={downloadUrl}>{text.download}<small>{text.downloadInfo}</small></a></li>
            <li><a href="#pasang">{text.installTitle}</a></li>
            <li><a href="#kontrol">{text.controlsTitle}</a></li>
            <li><a href="#masukan">{text.feedbackMenu}</a></li>
          </ul>
          <p className="title-screen__phone">{text.phone}</p>
        </div>
      </section>

      <div className="game__body">
        <section>
          <h2>{text.heroesTitle}</h2>
          <p className="game__text">{text.about}</p>
          <div className="game-heroes">{text.heroes.map(hero =>
            <article className={`game-hero game-hero--${hero.id}`} key={hero.id}>
              <div className="game-hero__stage" aria-hidden="true"><i className={`hero-sprite hero-sprite--${hero.id}`} /></div>
              <div>
                <h3>{hero.name} <span>{hero.role}</span></h3>
                <p>{hero.text}</p>
                <dl>{hero.skills.map(([name, info]) => <div key={name}><dt>{name}</dt><dd>{info}</dd></div>)}</dl>
              </div>
            </article>,
          )}</div>
        </section>

        <section>
          <h2>{text.shotsTitle}</h2>
          <div className="game-shots">{text.shots.map(shot =>
            <button type="button" key={shot[0]} onClick={event => openShot(event, shot)} aria-label={`${text.enlarge}: ${shot[1]}`}>
              <img src={`/assets/game/${shot[0]}.webp`} alt={shot[2]} width="1278" height="720" loading="lazy" />
              <span>{shot[1]}</span>
            </button>,
          )}</div>
        </section>

        <div className="game-guide">
          <section id="pasang">
            <h2>{text.installTitle}</h2>
            <ol className="game-steps">{text.install(downloadUrl).map(step => <li key={step.key}>{step}</li>)}</ol>
            <p className="game__text">{text.installNote}</p>
          </section>
          <section id="kontrol">
            <h2>{text.controlsTitle}</h2>
            <table className="game-keys"><tbody>{text.controls.map(([action, keys, other]) =>
              <tr key={action}><th scope="row">{action}</th><td>{keys.map(key => <kbd key={key}>{key}</kbd>)} {other}</td></tr>,
            )}</tbody></table>
            <p className="game__text">{text.controlsNote}</p>
          </section>
        </div>

        <section id="masukan">
          <h2>{text.feedbackTitle}</h2>
          <p className="game__text">{text.feedback}</p>
          <ul className="game__text">{text.questions.map(question => <li key={question}>{question}</li>)}</ul>
          <a className="btn btn--solid" href={mailUrl(text)}>{text.feedbackButton}</a>
        </section>

        <section className="game-notes">
          <h2>{text.notesTitle}</h2>
          <div>{text.notes.map(note => <p key={note}>{note}</p>)}</div>
        </section>
      </div>
      <Viewer item={viewer} onClose={closeViewer} />
    </main>
    <footer className="foot writing-footer"><span>© 2026 CHRISTIAN BAGUS PRASETYA</span><span>YANNDEV · BAJA_BAYANG</span><a href="#top">BACK TO TOP ↑</a></footer>
  </>;
}
