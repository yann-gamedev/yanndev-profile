import { useCallback, useEffect, useState } from 'react';
import { Clock, Viewer } from './components';

export const gamePage = {
  path: '/baja-bayang/',
  title: 'Baja & Bayang: unduh versi uji coba',
  description: 'RPG pixel bercerita tentang dua utusan raja dan wabah hitam di Desa Wening. Gratis untuk Windows.',
  image: '/assets/game/bagikan.jpg',
};
// Berkas game ada di GitHub Releases repo ini, bukan di dalam repo, karena ukurannya 65 MB.
export const downloadUrl = 'https://github.com/yann-gamedev/yanndev-profile/releases/download/baja-bayang-v1.0.0/BajaBayang-Windows.zip';

const questions = [
  'Kamu main sebagai siapa, dan pakai keyboard atau gamepad?',
  'Berapa lama kamu main, dan sampai bagian mana?',
  'Di bagian mana kamu bingung harus ke mana atau menekan tombol apa?',
  'Waktu kalah dari monster di hutan, apakah itu terasa bagian dari cerita?',
  'Pertarungan mana yang terlalu mudah atau terlalu sulit?',
  'Adegan mana yang paling kamu ingat?',
  'Apakah game pernah macet, patah-patah, atau tertutup sendiri?',
];
const mailUrl = `mailto:christiannbaguss@gmail.com?subject=${encodeURIComponent('Masukan Baja & Bayang')}&body=${encodeURIComponent(questions.map((question, index) => `${index + 1}. ${question}\n\n`).join('\n'))}`;

const heroes = [
  { id: 'bima', name: 'Bima', role: 'Knight', text: 'Berat dan tangguh. Berdiri paling depan dan menahan serangan yang datang.', skills: [['Benteng Baja', 'menahan serangan dari depan'], ['Tebasan Fajar', 'gelombang yang menembus musuh']] },
  { id: 'rangga', name: 'Rangga', role: 'Assassin', text: 'Cepat dan lincah. Bisa melompat dua kali dan menyerang dari titik buta.', skills: [['Langkah Bayang', 'muncul di belakang musuh'], ['Seribu Belati', 'belati yang memburu musuh']] },
];

const shots = [
  ['ditemukan', 'Pertolongan di hutan', 'Seorang gadis dengan lentera menemukan Bima terbaring di hutan malam'],
  ['monster', 'Penghadang di jalan', 'Bima berhadapan dengan monster besar di hutan'],
  ['desa', 'Desa Wening', 'Rumah, warga, ayam, dan kucing di Desa Wening pada siang hari'],
  ['pertarungan', 'Bertarung bersama tim', 'Rangga dan tiga rekannya melawan gerombolan makhluk'],
  ['bangku', 'Malam di desa', 'Bima dan seorang gadis duduk di bangku di bawah bulan purnama'],
  ['latihan', 'Latihan di istana', 'Bima menahan tusukan tombak Pengawal di aula istana'],
  ['kuil', 'Lukisan di kuil', 'Rangga dan timnya melihat lukisan makhluk di dinding kuil'],
];

const controls = [
  ['Jalan', ['A', 'D'], 'atau panah kiri dan kanan'],
  ['Lompat', ['Spasi'], 'atau W dan panah atas'],
  ['Bicara, periksa', ['E'], ''],
  ['Serang', ['J'], 'atau klik kiri'],
  ['Skill', ['K'], 'atau klik kanan'],
  ['Ultimate', ['L'], 'atau Q'],
  ['Jeda', ['Esc'], ''],
  ['Layar penuh', ['F11'], ''],
];

export default function GamePage() {
  const [viewer, setViewer] = useState(null);
  const closeViewer = useCallback(() => setViewer(null), []);
  useEffect(() => {
    document.title = gamePage.title;
    document.documentElement.lang = 'id';
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
    } catch { /* Storage is optional. */ }
  }, []);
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
      <a href="/" className="nav__logo" aria-label="Beranda YANNDEV"><span className="logo-mark">Y_</span></a>
      <nav className="nav__links" aria-label="Navigasi utama">
        <a href="/">HOME</a><a href="/articles/">ARTICLES</a><a href={gamePage.path} className="is-active" aria-current="page">GAME</a>
      </nav>
      <div className="nav__right"><Clock /><button className="nav__theme" type="button" onClick={toggleTheme} aria-label="Ganti tema">◐</button><a className="nav__cta" href="/#contact">GET IN TOUCH</a></div>
    </header>

    <main className="game" id="top">
      {/* Meniru layar judul di dalam game: pemandangan yang sama, dan menunya menjadi tautan halaman. */}
      <section className="title-screen">
        <div className="title-screen__scene" aria-hidden="true"><i className="hero-sprite hero-sprite--bima" /><i className="hero-sprite hero-sprite--rangga" /></div>
        <div className="title-screen__inner">
          <h1><img src="/assets/game/judul.svg" alt="Baja &amp; Bayang" width="132" height="56" /></h1>
          <p className="title-screen__lead">Raja mengutusmu ke Desa Wening. Warganya batuk cairan hitam, dan tidak ada yang tahu dari mana wabah itu datang.</p>
          <ul className="title-menu">
            <li><a className="title-menu__main" href={downloadUrl}>Unduh untuk Windows<small>Gratis, zip 65 MB, versi uji coba 1.0.0</small></a></li>
            <li><a href="#pasang">Cara memasang</a></li>
            <li><a href="#kontrol">Kontrol</a></li>
            <li><a href="#masukan">Kirim masukan</a></li>
          </ul>
          <p className="title-screen__phone">Sedang di ponsel? Game ini hanya berjalan di Windows, jadi buka halaman ini lagi di laptop atau PC.</p>
        </div>
      </section>

      <div className="game__body">
        <section>
          <h2>Pilih tokohmu</h2>
          <p className="game__text">Baja &amp; Bayang adalah RPG pixel yang mengutamakan cerita. Versi uji coba ini memuat Chapter 1 sampai 3, mode Jelajah bebas dengan peta acak, serta bahasa Indonesia dan Inggris.</p>
          <div className="game-heroes">{heroes.map(hero =>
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
          <h2>Dari dalam game</h2>
          <div className="game-shots">{shots.map(shot =>
            <button type="button" key={shot[0]} onClick={event => openShot(event, shot)} aria-label={`Perbesar gambar: ${shot[1]}`}>
              <img src={`/assets/game/${shot[0]}.webp`} alt={shot[2]} width="1278" height="720" loading="lazy" />
              <span>{shot[1]}</span>
            </button>,
          )}</div>
        </section>

        <div className="game-guide">
          <section id="pasang">
            <h2>Cara memasang</h2>
            <ol className="game-steps">
              <li><a href={downloadUrl}>Unduh zip-nya</a>, lalu ekstrak semua isinya.</li>
              <li>Buka <b>BajaBayang.exe</b>.</li>
              <li>Windows mungkin menampilkan peringatan karena game ini belum ditandatangani secara digital. Kalau kamu mengunduhnya dari halaman ini, pilih <b>Info selengkapnya</b>, lalu <b>Tetap jalankan</b>.</li>
            </ol>
            <p className="game__text">Butuh Windows 64-bit. Kemajuan cerita tersimpan otomatis.</p>
          </section>
          <section id="kontrol">
            <h2>Kontrol</h2>
            <table className="game-keys"><tbody>{controls.map(([action, keys, other]) =>
              <tr key={action}><th scope="row">{action}</th><td>{keys.map(key => <kbd key={key}>{key}</kbd>)} {other}</td></tr>,
            )}</tbody></table>
            <p className="game__text">Gamepad juga bisa dipakai. Petunjuk tombol di layar akan menyesuaikan.</p>
          </section>
        </div>

        <section id="masukan">
          <h2>Ceritakan pengalamanmu</h2>
          <p className="game__text">Ini versi uji coba, jadi mungkin masih ada kesalahan. Setelah bermain, kabari aku, terutama soal bagian yang membuatmu bingung atau macet. Tolong jangan bocorkan ceritanya dulu.</p>
          <ul className="game__text">{questions.map(question => <li key={question}>{question}</li>)}</ul>
          <a className="btn btn--solid" href={mailUrl}>Kirim masukan lewat email</a>
        </section>

        <section className="game-notes">
          <div>
            <h2>Perlu diketahui</h2>
            <p>Ceritanya memuat pertarungan, penyakit, dan kematian. Layar bergetar saat bertarung, dan ada adegan yang meminta tombol ditekan berulang-ulang.</p>
            <p>Cerita dan arahan oleh Chris. Gambar, suara, kode, dan sebagian naskahnya dibuat dengan bantuan AI (Claude). Dibuat dengan Godot Engine.</p>
            <p>© 2026 Christian Bagus Prasetya. Semua hak dilindungi. Game ini gratis dimainkan, tetapi isinya tidak boleh disebarkan ulang, dibongkar, atau dipakai untuk karya lain tanpa izin.</p>
          </div>
          <div lang="en">
            <h2>In English</h2>
            <p>A story-driven pixel RPG for 64-bit Windows. The king sends you to Desa Wening, where people are coughing up black fluid and nobody knows why. Play as Bima the Knight or Rangga the Assassin. To switch to English, press B in the main menu.</p>
            <p><a href={downloadUrl}>Download for Windows</a> (free, 65 MB). Contains combat, illness, death and screen shake. Made with the help of AI (Claude).</p>
            <p>© 2026 Christian Bagus Prasetya. All rights reserved. Free to play, but please don’t redistribute, unpack or reuse its contents without permission.</p>
          </div>
        </section>
      </div>
      <Viewer item={viewer} onClose={closeViewer} />
    </main>
    <footer className="foot writing-footer"><span>© 2026 CHRISTIAN BAGUS PRASETYA</span><span>YANNDEV · BAJA_BAYANG</span><a href="#top">BACK TO TOP ↑</a></footer>
  </>;
}
