import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, FileText, Mail, Music2, Pause } from "lucide-react";
import InvitationLayout from "@/components/invitations/layout/InvitationLayout";
import CountdownTimer from "@/components/invitations/CountdownTimer";
import { AYDE_OCTAVIO_CREAM_SKYBLUE as data } from "@/data/aydeOctavioCreamSkyblue";
import { creamSkyblueTheme } from "@/styles/tokens/creamSkyblue";
import heroPhoto from "@/assets/invitations/cafe-espresso/fotos/HORIZONTAL PRINCIPAL.webp";
import portraitPhoto from "@/assets/invitations/cafe-espresso/fotos/VERTICAL PRINCIPAL.webp";
import bouquetPhoto from "@/assets/invitations/cafe-espresso/fotos/VERTICAL 2.webp";
import beachPhoto from "@/assets/invitations/cafe-espresso/fotos/HORIZONTAL (3).webp";
import closingPhoto from "@/assets/invitations/cafe-espresso/fotos/HORIZONTAL (5).webp";
import floralTop from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/floral-corner-top-right.webp";
import floralBottom from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/floral-corner-bottom-left.webp";
import floralSide from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/floral-side-right.webp";
import floralFrame from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/floral-frame-gold.webp";
import floralDivider from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/floral-divider.webp";
import music from "@/assets/invitations/cafe-espresso/hasta-mi-final.mp3";
import memorialCross from "@/assets/invitations/cafe-espresso/ayde-octavio-premium-assets/memorial-cross-champagne.png";
import styles from "./WeddingCreamSkyblue.module.css";

function Monogram() {
  return <span className={styles.monogram} aria-label="Ayde y Octavio">A<span>&</span>O</span>;
}

function Divider() {
  return <div className={styles.divider} aria-hidden="true"><span />✧<span /></div>;
}

// Este componente es exclusivo de Ayde y Octavio; no modifica otros temas.
function FloralArt({ src, className, width, height, eager = false }: {
  src: string; className: string; width: number; height: number; eager?: boolean;
}) {
  return <img src={src} className={`${styles.floralArt} ${className}`} width={width} height={height}
    alt="" aria-hidden="true" draggable={false} loading={eager ? "eager" : "lazy"} decoding="async" />;
}

function FloralDivider() {
  return <div className={styles.floralTransition} aria-hidden="true"><FloralArt src={floralDivider} className={styles.floralDivider} width={2172} height={724} /></div>;
}

export default function WeddingCreamSkyblue() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const introButton = useRef<HTMLButtonElement>(null);
  const hero = useRef<HTMLHeadingElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [musicError, setMusicError] = useState("");

  // Scope the document scroll correction to this invitation, restoring it on exit.
  useEffect(() => {
    const roots = [document.documentElement, document.body, document.getElementById("root")];
    roots.forEach(root => root?.classList.add(styles.scrollRoot));
    return () => roots.forEach(root => root?.classList.remove(styles.scrollRoot));
  }, []);

  useEffect(() => { introButton.current?.focus(); }, []);
  useEffect(() => {
    if (!opened) return;
    hero.current?.focus({ preventScroll: true });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || motion.matches) return;
    // Observe small content blocks, never the full-width section backgrounds.
    const elements = Array.from(page.current?.querySelectorAll("[data-reveal]") ?? []);
    const pending = new Set(elements);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || !pending.has(entry.target)) return;
        entry.target.classList.add(styles.revealVisible);
        pending.delete(entry.target);
        observer.unobserve(entry.target);
      });
      if (!pending.size) observer.disconnect();
    }, { threshold: 0, rootMargin: "0px 0px 32px 0px" });
    elements.forEach(element => {
      element.classList.add(styles.revealPending);
      observer.observe(element);
    });
    const showImmediately = () => {
      if (!motion.matches) return;
      observer.disconnect();
      pending.clear();
      elements.forEach(element => element.classList.remove(styles.revealPending, styles.revealVisible));
    };
    motion.addEventListener("change", showImmediately);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", showImmediately);
      elements.forEach(element => element.classList.remove(styles.revealPending, styles.revealVisible));
    };
  }, [opened]);

  const playMusic = async () => {
    try { await audio.current?.play(); setMusicError(""); }
    catch { setMusicError("La música no pudo iniciar. Puedes volver a intentarlo."); }
  };
  const openInvitation = () => {
    setOpened(true);
    window.scrollTo(0, 0);
    void playMusic();
  };

  return (
    <InvitationLayout theme={creamSkyblueTheme} className={styles.page}
      pageTitle="Ayde & Octavio · 30 de enero de 2027"
      pageDescription="Un amor para siempre. Celebra con nosotros el 30 de enero de 2027 en Chilpancingo de los Bravo.">
      <audio ref={audio} src={music} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {!opened ? (
        <section className={styles.opening} aria-label="Abrir invitación de Ayde y Octavio">
          <FloralArt src={floralTop} className={styles.openingFlowers} width={1254} height={1254} eager />
          <FloralArt src={floralBottom} className={styles.openingFlowersLower} width={1254} height={1254} eager />
          <p className={styles.eyebrow}>Una invitación para ti</p>
          <div className={styles.envelope}>
            <Monogram />
            <h1>Ayde <i>&</i> Octavio</h1>
            <p>30 de enero de 2027</p>
            <button ref={introButton} className={styles.primaryButton} onClick={openInvitation}>Abrir invitación <ArrowUpRight size={16} /></button>
          </div>
          <p className={styles.openingHint}>Un amor para siempre</p>
        </section>
      ) : (
        <div ref={page}>
          <header className={styles.header}>
            <a href="#inicio" aria-label="Volver al inicio"><Monogram /></a>
            <span>30 · 01 · 2027</span>
            <a href="#confirmacion" className={styles.headerLink}>Confirmar <ArrowUpRight size={14} /></a>
          </header>

          <section id="inicio" className={styles.hero}>
            <div className={styles.heroCopy}>
              <FloralArt src={floralTop} className={styles.heroFlowersTop} width={1254} height={1254} eager />
              <FloralArt src={floralBottom} className={styles.heroFlowersBottom} width={1254} height={1254} eager />
              <div className={styles.heroText} data-reveal>
              <p className={styles.heroVerse}>{data.heroVerse}</p>
              <h1 ref={hero} tabIndex={-1}>Ayde <span>&</span> Octavio</h1>
              <p className={styles.heroPhrase}>Un amor para siempre</p>
              <Divider />
              <p className={styles.heroDate}>Sábado, 30 de enero de 2027</p>
              <p className={styles.location}>Chilpancingo de los Bravo, Guerrero</p>
              <a className={styles.explore} href="#bienvenida">Descubre nuestra invitación <ArrowDown size={14} /></a>
              </div>
            </div>
            <figure className={styles.heroImage}>
              <img src={heroPhoto} alt="Ayde y Octavio tomados de las manos frente al mar" width={3000} height={2000} loading="eager" />
              <figcaption>Juntos, hacia nuestro para siempre.</figcaption>
              <span className={styles.photoSeal} aria-hidden="true">A & O</span>
            </figure>
          </section>

          <section id="bienvenida" className={styles.letter}>
            <span className={styles.sectionNumber}>I / LA INVITACIÓN</span>
            <h2>La alegría de compartir<br /><em>este día contigo.</em></h2>
            <p>{data.customMessage}</p>
            <Divider />
            <div className={styles.parents} data-reveal>
              <div><p className={styles.eyebrow}>Padres de la novia</p><h3><span>{data.parents?.[0]?.name}</span><span><img src={memorialCross} className={styles.memorialCross} alt="En memoria de" width={20} height={30} loading="lazy" decoding="async" draggable={false} /> {data.brideMother}</span></h3></div>
              <div><p className={styles.eyebrow}>Padres del novio</p><h3>{data.parents?.[1]?.name.split(" · ").map(name => <span key={name}>{name}</span>)}</h3></div>
            </div>
          </section>

          <FloralDivider />

          <section className={styles.story} aria-labelledby="historia-titulo">
            <div className={styles.storyHeading}><span className={styles.sectionNumber}>II / NUESTRA HISTORIA</span><h2 id="historia-titulo">Contigo,<br /><em>todo es más bonito.</em></h2></div>
            <figure className={styles.portrait} data-reveal><img src={portraitPhoto} alt="Ayde y Octavio entre palmeras" width={2000} height={3000} loading="lazy" decoding="async" /><figcaption>Una vida. Mil momentos. Tú y yo.</figcaption></figure>
            <figure className={styles.bouquet} data-reveal><img src={bouquetPhoto} alt="Ayde y Octavio compartiendo un beso detrás de un ramo blanco" width={2000} height={3000} loading="lazy" decoding="async" /><figcaption>Lo nuestro, para siempre.</figcaption></figure>
            <p className={styles.storyQuote}>“Un amor<br />para siempre”</p>
          </section>

          <section className={styles.countdown}>
            <p className={styles.eyebrow}>Cada vez más cerca</p>
            <h2>Nos vemos en el altar</h2>
            <CountdownTimer targetDate={data.eventDate} accentColor={creamSkyblueTheme.colors.text} labelColor={creamSkyblueTheme.colors.textMuted} />
            <p className={styles.countdownDate}>30 de enero de 2027 · 7:00 pm</p>
          </section>

          <section className={styles.program} aria-labelledby="programa-titulo">
            <FloralArt src={floralSide} className={styles.programFlowers} width={1086} height={1448} />
            <div className={styles.programHeading} data-reveal>
              <span className={styles.sectionNumber}>III / EL GRAN DÍA</span>
              <h2 id="programa-titulo">Nuestro <em>sí, acepto.</em></h2>
              <p>Cinco momentos, una misma historia.</p>
            </div>
            <div className={styles.programSheet} data-reveal>
              <div className={styles.programTop}><Monogram /><span>Programa de nuestra boda<br /><strong>Sábado · 30 de enero de 2027</strong></span></div>
              <ol className={styles.ceremonies}>
                {data.ceremonies.map(ceremony => (
                  <li key={ceremony.id}>
                    <span className={styles.ceremonyNode} aria-hidden="true">{ceremony.number}</span>
                    <div className={styles.ceremonyBody}>
                      <time dateTime={ceremony.dateTime}>{ceremony.time}</time>
                      <h3>{ceremony.title}</h3>
                      {ceremony.venue && <p>{ceremony.venue}</p>}
                      {ceremony.venue && <span className={styles.venueCity}>Chilpancingo de los Bravo, Guerrero</span>}
                      {ceremony.mapsUrl && <a href={ceremony.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Ver ubicación de ${ceremony.venue} en Google Maps (nueva pestaña)`}>Ver ubicación <ArrowUpRight size={14} /></a>}
                    </div>
                  </li>
                ))}
              </ol>
              <Divider />
            </div>
          </section>

          <figure className={styles.beach}>
            <img src={beachPhoto} alt="Ayde y Octavio sonriendo juntos en la playa" width={3000} height={2000} loading="lazy" decoding="async" />
            <figcaption>El mejor lugar siempre será a tu lado.</figcaption>
          </figure>

          <section className={styles.gifts} aria-labelledby="regalos-titulo">
            <div className={styles.giftCard} data-reveal>
              <div className={styles.giftStationery}>
                <FloralArt src={floralFrame} className={styles.giftFrame} width={1122} height={1402} />
                <div className={styles.giftHeading}>
              <span className={styles.sectionNumber}>IV / CON CARIÑO</span>
              <div className={styles.giftIcon} aria-hidden="true"><Mail size={32} strokeWidth={1} /></div>
              <h2 id="regalos-titulo">Lluvia de sobres</h2>
                </div>
              </div>
              <div className={styles.giftMessage}>
              <p className={styles.giftIntroduction}>{data.gifts.introduction}</p>
              <Divider />
              <p>{data.gifts.description}</p>
              <p className={styles.giftThanks}>{data.gifts.thanks}</p>
              </div>
            </div>
          </section>

          <section id="confirmacion" className={styles.rsvp} aria-labelledby="confirmacion-titulo">
            <FloralArt src={floralBottom} className={styles.rsvpFlowers} width={1254} height={1254} />
            <div className={styles.rsvpCard} data-reveal>
              <span className={styles.sectionNumber}>V / TE ESPERAMOS</span>
              <h2 id="confirmacion-titulo">Nos haría muy felices<br /><em>contar contigo.</em></h2>
              <p className={styles.pass}>Pase válido para una persona</p>
              <p>{data.confirmationMessage}</p>
              <p className={styles.rsvpDetails}>Si deseas llevar a una persona extra, deberás informar a los novios.</p>
              <a className={styles.primaryButton} href={data.rsvpUrl} target="_blank" rel="noopener noreferrer" aria-describedby="forms-nota">Confirmar asistencia <ArrowUpRight size={16} /></a>
              <p id="forms-nota" className={styles.formsNote}>Google Forms · Se abre en una nueva pestaña</p>
              <p className={styles.deadline}>Fecha límite para confirmar: 30 de diciembre de 2026</p>
              <div className={styles.rsvpNotice}>
                <p>En caso de no poder asistir, favor de avisar con un mes de anticipación.</p>
                <p>Contactos para confirmaciones por WhatsApp:</p>
                <div className={styles.whatsappContacts}>
                  <a className={styles.whatsappContact} href="https://wa.me/527571260057" target="_blank" rel="noopener noreferrer" aria-label="Enviar mensaje por WhatsApp a la novia Ayde al 757 126 0057"><span>Novia · Ayde</span><strong>757 126 0057</strong><span>Enviar mensaje por WhatsApp ↗</span></a>
                  <a className={styles.whatsappContact} href="https://wa.me/527474998811" target="_blank" rel="noopener noreferrer" aria-label="Enviar mensaje por WhatsApp al novio Octavio al 747 499 8811"><span>Novio · Octavio</span><strong>747 499 8811</strong><span>Enviar mensaje por WhatsApp ↗</span></a>
                </div>
              </div>
            </div>
          </section>

          <FloralDivider />
          <footer className={styles.closing}>
            <figure data-reveal><img src={closingPhoto} alt="Ayde y Octavio abrazados mirando al horizonte" width={3000} height={2000} loading="lazy" decoding="async" /></figure>
            <div data-reveal><Monogram /><p className={styles.eyebrow}>Con todo nuestro amor</p><h2>Ayde <i>&</i> Octavio</h2><p className={styles.closingPhrase}>Un amor para siempre</p><Divider /><p>30 · ENERO · 2027</p><span>Chilpancingo de los Bravo, Guerrero</span></div>
          </footer>
          <button className={styles.musicButton} onClick={() => playing ? audio.current?.pause() : void playMusic()} aria-label={playing ? "Pausar música" : "Reproducir música"} aria-pressed={playing}>{playing ? <Pause size={18} /> : <Music2 size={18} />}</button>
          <a href={data.rsvpUrl} target="_blank" rel="noopener noreferrer" className={styles.floatingRsvp} aria-label="Confirmar asistencia en Google Forms (nueva pestaña)"><FileText size={18} /></a>
          <div className={styles.bottomFade} aria-hidden="true" />
          <p className={styles.musicError} role="status">{musicError}</p>
        </div>
      )}
    </InvitationLayout>
  );
}
