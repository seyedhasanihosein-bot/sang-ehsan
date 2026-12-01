import { useEffect, useState } from 'react';
import { CONTACT_INFO, FALLBACK_STONE_IMAGE } from '../../../lib/constants';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { getLocalizedProductField } from './ProductCard';

const projects = [
  { title: 'residentialVilla', stones: 'lashtarAzna', image: '/images/stones/marble.svg' },
  { title: 'hotelLobby', stones: 'bookmatchMarble', image: '/images/stones/onyx-gold.svg' },
  { title: 'modernInterior', stones: 'travertineDehbid', image: '/images/stones/travertine-beige.svg' },
];

const image = (product) => product.mainImage || product.images?.[0] || FALLBACK_STONE_IMAGE;

export function StoneGallery({ products = [] }) {
  const { language, t } = useLanguage();
  const all = t('showroom.all');
  const [type, setType] = useState(all);
  const [color, setColor] = useState(all);
  const [finish, setFinish] = useState(all);
  const [application, setApplication] = useState(all);
  const [selected, setSelected] = useState(null);
  const [bookmatch, setBookmatch] = useState(false);
  useEffect(() => {
    setType(all); setColor(all); setFinish(all); setApplication(all);
  }, [all]);
  const options = (values) => [all, ...new Set(values.filter(Boolean))];
  const localized = (p, field) => getLocalizedProductField(p, language, field);
  const types = options(products.map((p) => localized(p, 'stoneType')));
  const colors = options(products.map((p) => String(localized(p, 'color') || '').split(/[،,]/)[0]));
  const uses = options(products.flatMap((p) => localized(p, 'applications') || []).slice(0, 30));
  const filtered = products.filter((p) => (type === all || localized(p, 'stoneType') === type)
    && (color === all || String(localized(p, 'color') || '').startsWith(color))
    && (finish === all || (localized(p, 'finishType') || []).includes(finish))
    && (application === all || (localized(p, 'applications') || []).includes(application)));
  const label = (p) => localized(p, 'name') || localized(p, 'title') || t('showroom.naturalStone');
  return <section className="section stone-showroom" id="slab-gallery"><div className="container">
    <div className="section-heading section-heading--stacked"><p className="section-kicker">{t('showroom.galleryTitle')}</p><h2>{t('showroom.galleryHeading')}</h2><p>{t('showroom.galleryDescription')}</p></div>
    <div className="stone-filters" aria-label={t('showroom.galleryTitle')}>
      {[[t('showroom.stoneType'), type, setType, types], [t('showroom.color'), color, setColor, colors], [t('showroom.finish'), finish, setFinish, options(['Polished', 'Leathered', 'Honed'])], [t('showroom.application'), application, setApplication, uses]].map(([name, value, setter, list]) => <label key={name}>{name}<select value={value} onChange={(e) => setter(e.target.value)}>{list.map((item) => <option key={item}>{item}</option>)}</select></label>)}
    </div>
    <div className="showroom-grid">{filtered.map((p) => <article className="showroom-card" key={p.id}><button className="showroom-card__image" onClick={() => setSelected(p)} aria-label={`${t('showroom.zoom')} ${label(p)}`}><img src={image(p)} loading="lazy" alt={`${label(p)}`} onError={(e) => { e.currentTarget.src = FALLBACK_STONE_IMAGE; }} /><span>{t('showroom.zoom')}</span></button><div className="showroom-card__body"><div><small>{localized(p, 'stoneType') || localized(p, 'category')}</small><h3>{label(p)}</h3></div><button className="button button--outline" onClick={() => setSelected(p)}>{t('showroom.viewDetails')}</button></div></article>)}</div>
    {!filtered.length && <p className="state-message">{t('showroom.empty')}</p>}
    {selected && <div className="stone-lightbox" role="dialog" aria-modal="true" aria-label={`${label(selected)}`} onClick={() => setSelected(null)}><button className="stone-lightbox__close" onClick={() => setSelected(null)} aria-label={t('showroom.close')}>×</button><div className={`stone-lightbox__preview ${bookmatch ? 'is-bookmatch' : ''}`} onClick={(e) => e.stopPropagation()}>{Array.from({ length: bookmatch ? 4 : 1 }, (_, i) => <img key={i} src={image(selected)} alt={`${label(selected)}`} style={{ transform: bookmatch && i % 2 ? 'scaleX(-1)' : undefined }} />)}</div><div className="stone-lightbox__actions"><strong>{label(selected)}</strong><button className="button button--outline" onClick={() => setBookmatch((v) => !v)}>{bookmatch ? t('showroom.singleSlab') : t('showroom.bookmatch')}</button></div></div>}
  </div></section>;
}

export function StoneEstimator({ products = [] }) {
  const { language, t } = useLanguage();
  const spaces = ['roomFloor', 'lobbyWall', 'stairs', 'counter'];
  const [space, setSpace] = useState('roomFloor'); const [length, setLength] = useState(''); const [width, setWidth] = useState(''); const [stairs, setStairs] = useState(''); const [stone, setStone] = useState(products[0]?.id || '');
  const selected = products.find((p) => p.id === stone); const area = space === 'stairs' ? Number(stairs) * 0.32 : Number(length) * Number(width); const total = area ? area * 1.1 : 0;
  const label = (p) => getLocalizedProductField(p, language, 'name') || t('showroom.naturalStone');
  const message = `${t('showroom.estimateMessage')}\n${t('showroom.space')}: ${t(`showroom.${space}`)}\n${t('showroom.chooseStone')}: ${selected ? label(selected) : t('showroom.selecting')}\n${t('showroom.netArea')}: ${area.toFixed(2)} m²\n${t('showroom.recommendedWaste')}: ${total.toFixed(2)} m²`;
  const whatsapp = `https://wa.me/${CONTACT_INFO.whatsappPhone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  return <section className="section estimator-section" id="estimator"><div className="container estimator-layout"><div><p className="section-kicker">{t('showroom.estimateKicker')}</p><h2>{t('showroom.estimateTitle')}</h2><p>{t('showroom.estimateDescription')}</p></div><div className="estimator-card"><label>{t('showroom.space')}<select value={space} onChange={(e) => setSpace(e.target.value)}>{spaces.map((x) => <option key={x} value={x}>{t(`showroom.${x}`)}</option>)}</select></label>{space === 'stairs' ? <label>{t('showroom.stepCount')}<input type="number" min="0" value={stairs} onChange={(e) => setStairs(e.target.value)} /></label> : <div className="estimator-dimensions"><label>{t('showroom.length')}<input type="number" min="0" step="0.1" value={length} onChange={(e) => setLength(e.target.value)} /></label><label>{t('showroom.width')}<input type="number" min="0" step="0.1" value={width} onChange={(e) => setWidth(e.target.value)} /></label></div>}<label>{t('showroom.chooseStone')}<select value={stone} onChange={(e) => setStone(e.target.value)}>{products.map((p) => <option key={p.id} value={p.id}>{label(p)}</option>)}</select></label><div className="estimator-result"><span>{t('showroom.areaWithWaste')}</span><strong>{new Intl.NumberFormat(language === 'fa' ? 'fa-IR' : language === 'ar' ? 'ar-SA' : 'en-US', { maximumFractionDigits: 2 }).format(total)} m²</strong></div><a className="button button--primary" href={whatsapp} target="_blank" rel="noreferrer">{t('showroom.sendEstimate')}</a><small>{t('showroom.estimateDisclaimer')}</small></div></div></section>;
}

export function ProjectShowcase() {
  const { t } = useLanguage();
  return <section className="section section--charcoal"><div className="container"><div className="section-heading section-heading--stacked"><p className="section-kicker">{t('showroom.projectsKicker')}</p><h2>{t('showroom.projectsTitle')}</h2><p>{t('showroom.projectsDescription')}</p></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.title}><img src={project.image} loading="lazy" alt={t(`showroom.${project.title}`)} /><div><small>{t('showroom.sampleProject')}</small><h3>{t(`showroom.${project.title}`)}</h3><p>{t(`showroom.${project.stones}`)}</p><span>{t('showroom.sampleDisclaimer')}</span></div></article>)}</div></div></section>;
}
