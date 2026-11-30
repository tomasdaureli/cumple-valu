"use client"

import { useMemo, useRef, useState } from "react"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Heart, LockKeyhole, Mail, Moon, Sparkles, Star, Sticker } from "lucide-react"
import { capsuleData, type Memory, type PhotoItem } from "@/lib/capsule-data"

const sections = [
  { href: "#fotos", label: "Fotos" },
  { href: "#historia", label: "Momentos" },
  { href: "#wrapped", label: "Nosotros" },
  { href: "#sorpresa", label: "Azar" },
]

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <span className="section-eyebrow"><span />{children}</span>
}

function PhotoCard({ photo, index, total }: { photo: PhotoItem; index: number; total: number }) {
  const fit = photo.fit ?? "cover"
  return (
    <div className={`photo-card photo-card-${index % 3}${fit === "contain" ? " is-landscape" : ""}`}>
      <div className="photo-image">
        {photo.image ? (
          <img
            src={photo.image}
            alt={photo.caption || "Un recuerdo juntos"}
            className={fit === "contain" ? "fit-contain" : undefined}
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        ) : (
          <div className={`photo-placeholder photo-placeholder-${index % 3}`} aria-label="Espacio reservado para una fotografía">
            <span className="placeholder-mark"><Heart size={19} strokeWidth={1.2} /></span>
            <span className="placeholder-label">Tu foto va acá</span>
          </div>
        )}
        <span className="photo-index">{total ? `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}` : "— / —"}</span>
      </div>
      <div className="photo-caption"><span>{photo.caption || "[Escribí una frase de ese día]"}</span><ArrowUpRight size={15} /></div>
    </div>
  )
}

export default function CapsuleExperience() {
  const hasPhotos = capsuleData.photos.length > 0
  const photos = hasPhotos ? capsuleData.photos : [{ image: "", caption: "Agregá una foto real en lib/capsule-data.ts" }]
  const [photoIndex, setPhotoIndex] = useState(0)
  const [surpriseIndex, setSurpriseIndex] = useState(-1)
  const [surpriseRequested, setSurpriseRequested] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const pointerStart = useRef<number | null>(null)
  const surprises = useMemo<Memory[]>(() => [
    ...capsuleData.memories,
    ...capsuleData.timeline,
    ...capsuleData.photos.map((photo, index) => ({
      id: `photo-${index}`,
      date: photo.date ?? "",
      title: "Una foto para volver a mirar",
      story: photo.caption,
      image: photo.image,
      kind: "photo" as const,
    })),
    ...capsuleData.wrapped.lovelyMessages.map((message, index) => ({
      id: `message-${index}`,
      date: "",
      title: "Un mensaje para guardar",
      story: message,
      kind: "message" as const,
    })),
  ], [])
  const currentPhoto = photos[photoIndex]
  const movePhoto = (direction: number) => {
    if (hasPhotos) setPhotoIndex((current) => (current + direction + photos.length) % photos.length)
  }
  const revealSurprise = () => {
    if (!surprises.length) {
      setSurpriseRequested(true)
      return
    }
    setSurpriseIndex((current) => {
      if (surprises.length === 1) return 0
      const next = Math.floor(Math.random() * (surprises.length - 1))
      return next >= current ? next + 1 : next
    })
  }

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Volver al comienzo"><span className="wordmark-heart"><Heart size={14} fill="currentColor" /></span> {capsuleData.names}</a>
        <nav className="desktop-nav" aria-label="Secciones de la cápsula">
          {sections.map((section) => <a key={section.href} href={section.href}>{section.label}</a>)}
        </nav>
        <a className="header-note" href="#carta">Una carta <ArrowUpRight size={14} /></a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-copy">
          <SectionEyebrow>una cápsula de nosotros</SectionEyebrow>
          <h1 id="hero-title">Feliz cumple,<br /><em>Valu <Heart className="title-heart" size={42} fill="currentColor" strokeWidth={1.2} /></em></h1>
          <p>No sabía hacer una carta web, así que hice<br className="desktop-only" /> una página entera. Normal, ¿no?</p>
          <a href="#fotos" className="primary-link">Dale, chusmeá <ArrowDown size={15} /></a>
          <div className="hero-footnote"><span className="tiny-line" /> compilado con cariño, sin bugs (creo)</div>
        </div>
        <div className="hero-art" aria-label="Ilustración abstracta en tonos cálidos, espacio reservado para una fotografía de ustedes">
          <div className="art-frame"><div className="art-sun" /><div className="art-horizon" /><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><span className="art-letter">{capsuleData.names}</span><span className="art-date">nuestra historia, en pausa</span></div>
          <span className="art-sticker"><Heart size={18} fill="currentColor" strokeWidth={1} /></span>
          <span className="art-note">un recuerdo<br />para volver</span>
          <span className="art-caption">{capsuleData.photos.length} fotos. Deslizá más abajo.</span>
        </div>
        <a className="hero-scroll" href="#fotos" aria-label="Desplazarse a las fotografías"><span>deslizá despacito</span><ChevronDown size={15} /></a>
      </section>

      <section className="album-section section-wrap" id="fotos" aria-labelledby="album-title">
          <div className="section-heading">
          <div><SectionEyebrow>01 — pruebas de que la pasamos bien</SectionEyebrow><h2 id="album-title">Momentos que<br /><em>son re nosotros.</em></h2></div>
          <p>Deslizá y volvé a ese día.<br className="desktop-only" /> Sí, ese. El que estás pensando.</p>
        </div>
        <div className="album-stage" onPointerDown={(event) => { pointerStart.current = event.clientX }} onPointerUp={(event) => { if (pointerStart.current !== null && Math.abs(event.clientX - pointerStart.current) > 45) movePhoto(event.clientX < pointerStart.current ? 1 : -1); pointerStart.current = null }}>
          <div className="album-side-note">UNA COLECCIÓN<br />DE NOSOTROS <span>✳</span></div>
          <div className="album-cards" aria-live="polite"><PhotoCard key={photoIndex} photo={currentPhoto} index={photoIndex} total={capsuleData.photos.length} /></div>
          <div className="album-controls">
            <div className="album-progress" aria-label={hasPhotos ? `Fotografía ${photoIndex + 1} de ${photos.length}` : "Todavía no hay fotografías"}><span>{hasPhotos ? String(photoIndex + 1).padStart(2, "0") : "—"}</span><div className="progress-track"><span style={{ width: hasPhotos ? `${((photoIndex + 1) / photos.length) * 100}%` : "0%" }} /></div><span>{hasPhotos ? String(photos.length).padStart(2, "0") : "—"}</span></div>
            <div className="album-buttons"><button type="button" onClick={() => movePhoto(-1)} aria-label="Fotografía anterior" disabled={!hasPhotos}><ArrowLeft size={17} /></button><button type="button" onClick={() => movePhoto(1)} aria-label="Fotografía siguiente" disabled={!hasPhotos}><ArrowRight size={17} /></button></div>
          </div>
          <div className="album-aside"><span>UN SEGUNDO</span><span>QUE SE QUEDÓ</span><span>CONMIGO.</span><Heart size={16} strokeWidth={1.3} /></div>
        </div>
        <p className="mobile-swipe-hint">{hasPhotos ? "Deslizá las fotos para recorrerlas" : "Tus fotos aparecerán acá cuando las agregues"} <ArrowRight size={13} /></p>
      </section>

      <section className="timeline-section" id="historia" aria-labelledby="timeline-title">
        <div className="section-wrap">
          <div className="section-heading timeline-heading">
            <div><SectionEyebrow>02 — cómo arrancó todo</SectionEyebrow><h2 id="timeline-title">Fernet, Aperol<br /><em>y lo que vino después.</em></h2></div>
            <p>Una cosa llevó a la otra.<br className="desktop-only" /> Y acá seguimos, por suerte.</p>
          </div>
          <div className="timeline-track">
            {capsuleData.timeline.length ? capsuleData.timeline.map((memory, index) => (
              <article className={`timeline-entry timeline-entry-${index % 2}`} key={memory.id}>
                <span className="timeline-dot"><Heart size={12} fill="currentColor" /></span>
                <div className="timeline-card"><span className="timeline-date">{memory.date}</span><h3>{memory.title}</h3><p>{memory.story}</p>{memory.image && <img src={memory.image} alt={memory.caption || memory.title} />}</div>
                <span className="timeline-count">recuerdo 0{index + 1}</span>
              </article>
            )) : (
              <article className="timeline-empty">
                <div className="timeline-empty-date">[DÍA / MES / AÑO]</div><span className="timeline-dot"><Heart size={12} fill="currentColor" /></span>
                <div className="timeline-card"><span className="timeline-date">El comienzo</span><h3>Acá va su primer recuerdo.</h3><p>La fecha en que se conocieron, una primera cita, o ese instante que todavía te hace sonreír.</p><span className="content-tag"><Sparkles size={12} /> espacio para personalizar</span></div>
                <span className="timeline-count">recuerdo 01</span>
                <span className="timeline-empty-follow">El resto de su historia<br />lo escribís vos.</span>
              </article>
            )}
          </div>
          <div className="timeline-signoff"><span className="tiny-line" /> y cada día, un capítulo nuevo <Heart size={13} /></div>
        </div>
      </section>

      <section className="wrapped-section section-wrap" id="wrapped" aria-labelledby="wrapped-title">
        <div className="wrapped-topline"><SectionEyebrow>03 — nosotros, en números</SectionEyebrow><span className="wrapped-year">EDICIÓN PARA DOS <Star size={13} /></span></div>
        <div className="wrapped-heading"><h2 id="wrapped-title">Nuestro <em>multiverso.</em></h2><p>Estadísticas muy serias<br className="desktop-only" /> sobre cosas nada serias.</p></div>
        <div className="wrapped-grid">
          <article className="stat-card stat-main"><span className="stat-kicker">MENSAJITOS EN TOTAL</span><strong>{capsuleData.wrapped.totalMessages?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-caption">cada uno, una forma de estar cerca</span><div className="stat-ornament" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div></article>
          <article className="stat-card stat-love"><span className="stat-kicker">UN CLÁSICO NUESTRO</span><Heart size={23} fill="currentColor" strokeWidth={1} /><strong>{capsuleData.wrapped.loveCount?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-caption">veces que nos dijimos “te quiero” (o te amo)</span></article>
          <article className="stat-card stat-words"><span className="stat-kicker">NUESTRO DICCIONARIO</span><div className="word-cloud">{capsuleData.wrapped.favoriteWords.length ? capsuleData.wrapped.favoriteWords.slice(0, 5).map((word, index) => <span key={word} className={`cloud-word cloud-word-${index}`}>{word}</span>) : <><span className="cloud-word cloud-word-0">[palabra]</span><span className="cloud-word cloud-word-1">[código]</span><span className="cloud-word cloud-word-2">[favorita]</span></>}</div><span className="stat-caption">las palabras que son solo nuestras</span></article>
          <article className="stat-card stat-days"><span className="stat-kicker">DÍAS ESCRIBIÉNDONOS</span><strong>{capsuleData.wrapped.daysTogether?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-caption">~{capsuleData.wrapped.messagesPerDay ?? "—"} mensajes por día. Imprescindible.</span></article>
          <article className="stat-card stat-night"><span className="stat-kicker">MADRUGADAS JUNTOS</span><Moon size={22} strokeWidth={1.2} /><strong>{capsuleData.wrapped.lateNightMessages?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-caption">mensajes entre las 0 y las 5</span></article>
          <article className="stat-card stat-extras"><div><span className="stat-kicker">STICKERS</span><strong>{capsuleData.wrapped.stickers?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-mini"><Sticker size={12} /> lenguaje oficial</span></div><div><span className="stat-kicker">TE EXTRAÑO</span><strong>{capsuleData.wrapped.missYouCount?.toLocaleString("es-AR") ?? "—"}</strong><span className="stat-mini"><Heart size={12} /> veces, mínimo</span></div></article>
        </div>
        <div className="wrapped-footnote"><LockKeyhole size={13} /><span>Este rincón se completa con datos reales de su exportación de WhatsApp.<br className="mobile-only" /> No hay estadísticas ni mensajes inventados.</span></div>
      </section>

      <section className="surprise-section" id="sorpresa" aria-labelledby="surprise-title">
        <div className="surprise-stars" aria-hidden="true"><span>✳</span><span>✳</span><span>·</span></div>
        <SectionEyebrow>04 — un pequeño azar</SectionEyebrow>
        <h2 id="surprise-title">¿Qué recuerdo <em>sale?</em></h2>
        <p>Tocá el botón. El destino (y tus recuerdos)<br /> se encargan del resto.</p>
        <div className="surprise-result" aria-live="polite">{surpriseIndex >= 0 && surprises[surpriseIndex] ? <>{surprises[surpriseIndex].date && <span className="surprise-result-date">{surprises[surpriseIndex].date}</span>}{surprises[surpriseIndex].image && <img src={surprises[surpriseIndex].image} alt={surprises[surpriseIndex].caption || surprises[surpriseIndex].title} />}<strong>{surprises[surpriseIndex].title}</strong><span>{surprises[surpriseIndex].story}</span></> : <><Heart size={22} strokeWidth={1.2} /><span>{surprises.length ? "Elegí una sorpresa para descubrir." : surpriseRequested ? "Todavía no hay recuerdos para sortear. Agregá uno real en lib/capsule-data.ts." : "Tus recuerdos aparecerán acá cuando los agregues."}</span></>}</div>
        <button className="surprise-button" onClick={revealSurprise} type="button"><Sparkles size={15} /> Sorprendeme <ArrowUpRight size={15} /></button>
        {!surprises.length && <span className="surprise-hint">Agregá recuerdos a lib/capsule-data.ts para activar la sorpresa.</span>}
      </section>

      <section className="letter-section" id="carta" aria-labelledby="letter-title">
        <div className="letter-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="letter-intro"><SectionEyebrow>05 — lo más importante, igual</SectionEyebrow><h2 id="letter-title">Bueno, esto<br /><em>sí va en serio.</em></h2></div>
        <div className={`envelope-wrap ${letterOpen ? "is-open" : ""}`}>
          <div className="letter-paper" aria-live="polite"><span className="letter-date">para vos, con amor</span><div className="letter-content">{letterOpen ? <><h3>Mi amor,</h3><p>{capsuleData.letter}</p><p className="letter-signature">Con todo mi amor,<br /><span>Tomi</span></p></> : <div className="letter-teaser"><Mail size={22} strokeWidth={1.2} /><span>Hay una carta<br />esperándote.</span></div>}</div></div>
          <button className="envelope" type="button" onClick={() => setLetterOpen((open) => !open)} aria-label={letterOpen ? "Cerrar la carta" : "Abrir la carta"} aria-expanded={letterOpen}><span className="envelope-back" /><span className="envelope-flap" /><span className="envelope-front" /><span className="envelope-seal"><Heart size={17} fill="currentColor" /></span></button>
        </div>
        <button className="letter-open-link" type="button" onClick={() => setLetterOpen((open) => !open)}>{letterOpen ? "Cerrar la carta" : "Abrir mi carta"} <ArrowUpRight size={14} /></button>
        <p className="letter-closing">{capsuleData.closing}</p>
      </section>
      <footer className="site-footer"><a className="wordmark" href="#inicio"><span className="wordmark-heart"><Heart size={13} fill="currentColor" /></span> para vos, siempre</a><span>Hecha a mano, con amor.</span><a href="#inicio" className="back-top">volver arriba ↑</a></footer>
    </main>
  )
}
