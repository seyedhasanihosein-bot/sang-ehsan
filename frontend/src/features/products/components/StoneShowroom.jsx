import { useState } from 'react';
import { CONTACT_INFO, FALLBACK_STONE_IMAGE } from '../../../lib/constants';

const projects = [
  { title: 'ویلای مسکونی', location: 'نمونه چیدمان پروژه', stones: 'لاشتر و ازنا', designer: 'تصویر نمایشی؛ اطلاعات پروژه واقعی را جایگزین کنید', image: '/images/stones/marble.svg' },
  { title: 'لابی هتل', location: 'نمونه چیدمان پروژه', stones: 'مرمر بوک‌مچ', designer: 'تصویر نمایشی؛ اطلاعات پروژه واقعی را جایگزین کنید', image: '/images/stones/onyx-gold.svg' },
  { title: 'فضای داخلی معاصر', location: 'نمونه چیدمان پروژه', stones: 'تراورتن و دهبید', designer: 'تصویر نمایشی؛ اطلاعات پروژه واقعی را جایگزین کنید', image: '/images/stones/travertine-beige.svg' },
];

const label = (product) => product.name || product.title || 'سنگ طبیعی';
const image = (product) => product.mainImage || product.images?.[0] || FALLBACK_STONE_IMAGE;

export function StoneGallery({ products = [] }) {
  const [type, setType] = useState('همه');
  const [color, setColor] = useState('همه');
  const [finish, setFinish] = useState('همه');
  const [application, setApplication] = useState('همه');
  const [selected, setSelected] = useState(null);
  const [bookmatch, setBookmatch] = useState(false);
  const options = (values) => ['همه', ...new Set(values.filter(Boolean))];
  const types = options(products.map((p) => p.stoneType));
  const colors = options(products.map((p) => p.color?.split(/[،,]/)[0]));
  const uses = options(products.flatMap((p) => p.applications || []).slice(0, 30));
  const filtered = products.filter((p) => (type === 'همه' || p.stoneType === type)
    && (color === 'همه' || p.color?.startsWith(color))
    && (finish === 'همه' || p.englishFinishType?.includes(finish) || p.finishType?.includes(finish))
    && (application === 'همه' || p.applications?.includes(application)));
  return <section className="section stone-showroom" id="slab-gallery"><div className="container">
    <div className="section-heading section-heading--stacked"><p className="section-kicker">کتابخانه سنگ طبیعی</p><h2>اسلب متناسب با زبان معماری شما</h2><p>سطح سنگ‌ها را بر اساس جنس، رنگ، پرداخت و کاربرد پروژه بررسی کنید.</p></div>
    <div className="stone-filters" aria-label="فیلتر سنگ‌ها">
      {[['نوع سنگ', type, setType, types], ['رنگ', color, setColor, colors], ['پرداخت', finish, setFinish, options(['Polished', 'Leathered', 'Honed'])], ['کاربرد', application, setApplication, uses]].map(([name, value, setter, list]) => <label key={name}>{name}<select value={value} onChange={(e) => setter(e.target.value)}>{list.map((item) => <option key={item}>{item}</option>)}</select></label>)}
    </div>
    <div className="showroom-grid">{filtered.map((p) => <article className="showroom-card" key={p.id}><button className="showroom-card__image" onClick={() => setSelected(p)} aria-label={`مشاهده بافت ${label(p)}`}><img src={image(p)} loading="lazy" alt={`اسلب ${label(p)}`} onError={(e) => { e.currentTarget.src = FALLBACK_STONE_IMAGE; }} /><span>بزرگ‌نمایی بافت</span></button><div className="showroom-card__body"><div><small>{p.stoneType || p.category}</small><h3>{label(p)}</h3></div><button className="button button--outline" onClick={() => setSelected(p)}>مشاهده جزئیات</button></div></article>)}</div>
    {!filtered.length && <p className="state-message">سنگی با این فیلترها پیدا نشد.</p>}
    {selected && <div className="stone-lightbox" role="dialog" aria-modal="true" aria-label={`نمایش ${label(selected)}`} onClick={() => setSelected(null)}><button className="stone-lightbox__close" onClick={() => setSelected(null)} aria-label="بستن">×</button><div className={`stone-lightbox__preview ${bookmatch ? 'is-bookmatch' : ''}`} onClick={(e) => e.stopPropagation()}>{Array.from({ length: bookmatch ? 4 : 1 }, (_, i) => <img key={i} src={image(selected)} alt={`بافت ${label(selected)}`} style={{ transform: bookmatch && i % 2 ? 'scaleX(-1)' : undefined }} />)}</div><div className="stone-lightbox__actions"><strong>{label(selected)}</strong><button className="button button--outline" onClick={() => setBookmatch((v) => !v)}>{bookmatch ? 'نمای تک اسلب' : 'پیش‌نمایش بوک‌مچ چهار اسلب'}</button></div></div>}
  </div></section>;
}

export function StoneEstimator({ products = [] }) {
  const [space, setSpace] = useState('کف واحد'); const [length, setLength] = useState(''); const [width, setWidth] = useState(''); const [stairs, setStairs] = useState(''); const [stone, setStone] = useState(products[0]?.id || '');
  const selected = products.find((p) => p.id === stone); const area = space === 'پله' ? Number(stairs) * 0.32 : Number(length) * Number(width); const total = area ? area * 1.1 : 0;
  const message = `درخواست برآورد سنگ\nفضا: ${space}\nسنگ: ${selected ? label(selected) : 'در حال انتخاب'}\nمتراژ خالص: ${area.toFixed(2)} متر مربع\nبا ۱۰٪ پرت پیشنهادی: ${total.toFixed(2)} متر مربع`;
  const whatsapp = `https://wa.me/${CONTACT_INFO.whatsappPhone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
  return <section className="section estimator-section" id="estimator"><div className="container estimator-layout"><div><p className="section-kicker">برآورد اولیه پروژه</p><h2>متراژ سنگ موردنیاز را حساب کنید</h2><p>برای برآورد دقیق قیمت و موجودی، مشخصات پروژه را برای کارشناس ما بفرستید.</p></div><div className="estimator-card"><label>فضا<select value={space} onChange={(e) => setSpace(e.target.value)}>{['کف واحد', 'دیوار لابی', 'پله', 'کانتر / میز'].map((x) => <option key={x}>{x}</option>)}</select></label>{space === 'پله' ? <label>تعداد کف پله<input type="number" min="0" value={stairs} onChange={(e) => setStairs(e.target.value)} placeholder="مثلاً ۱۶" /></label> : <div className="estimator-dimensions"><label>طول (متر)<input type="number" min="0" step="0.1" value={length} onChange={(e) => setLength(e.target.value)} placeholder="۵" /></label><label>عرض (متر)<input type="number" min="0" step="0.1" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="۴" /></label></div>}<label>انتخاب سنگ<select value={stone} onChange={(e) => setStone(e.target.value)}>{products.map((p) => <option key={p.id} value={p.id}>{label(p)}</option>)}</select></label><div className="estimator-result"><span>متراژ با ۱۰٪ پرت پیشنهادی</span><strong>{total.toLocaleString('fa-IR', { maximumFractionDigits: 2 })} متر مربع</strong></div><a className="button button--primary" href={whatsapp} target="_blank" rel="noreferrer">ارسال جزئیات برای کارشناس</a><small>این عدد برآورد اولیه است و جای اندازه‌گیری و تأیید نصاب را نمی‌گیرد.</small></div></div></section>;
}

export function ProjectShowcase() {
  return <section className="section section--charcoal"><div className="container"><div className="section-heading section-heading--stacked"><p className="section-kicker">از معدن تا معماری</p><h2>پروژه‌های اجراشده</h2><p>نمونه‌هایی از کاربرد سنگ طبیعی در فضاهای مسکونی و تجاری.</p></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.title}><img src={project.image} loading="lazy" alt={project.title} /><div><small>{project.location}</small><h3>{project.title}</h3><p>{project.stones}</p><span>{project.designer}</span></div></article>)}</div></div></section>;
}
