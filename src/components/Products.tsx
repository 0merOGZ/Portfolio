import React, { useState } from 'react';
import { AppWindow, BadgeCheck, ChevronDown, Download, Gamepad2, Globe, Layers, MapPin, Phone, Rocket, ShieldCheck, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import SectionHeader from './SectionHeader';
import { products, Product, ProductCategory, ProductStatus } from '../data/products';

type Filter = 'all' | ProductCategory;

const statusStyle: Record<ProductStatus, string> = {
  released: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  beta: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  dev: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
  planned: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
  soon: 'bg-sky-500/20 text-sky-200 border-sky-400/40',
};

const categoryIcon: Record<ProductCategory, React.ReactNode> = {
  game: <Gamepad2 size={16} />,
  app: <AppWindow size={16} />,
  web: <Globe size={16} />,
};

const AppleIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.42c.62-.75 1.04-1.8 0.93-2.85-.9.04-2 .6-2.65 1.35-.58.66-1.09 1.73-.95 2.76 1.01.08 2.05-.51 2.67-1.26z" />
  </svg>
);

const PlayStoreIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.609 1.814L13.793 12 3.61 22.186c-.365-.367-.61-.955-.61-1.686V3.5c0-.731.245-1.32.609-1.686zm11.254 11.256l2.36 2.36-11.83 6.83 9.47-9.19zm0-2.14L5.393 1.74l11.83 6.83-2.36 2.36zm1.414 1.07l3.657 2.11c1.076.621 1.076 1.637 0 2.258l-3.657 2.11-2.417-2.417 2.417-2.06z" />
  </svg>
);

// Seçili sekmeye göre görseller: Uygulamalar/Web Siteleri sekmesinde o platformun görselleri,
// "Tümü"nde ortak görseller (yoksa ilk platformun görselleri) gösterilir.
const imagesFor = (product: Product, filter: 'all' | ProductCategory) => {
  if (filter !== 'all' && product.imagesByCategory?.[filter]) return product.imagesByCategory[filter];
  return product.images ?? Object.values(product.imagesByCategory ?? {})[0];
};

// Kart görseli: 9:16 dikey ekran görüntüleri dahil tüm formatlar kusursuz görünür
const ProductImages = ({ images, alt, fallback = '?' }: { images?: string[]; alt: string; fallback?: React.ReactNode }) => {
  const [active, setActive] = useState(0);
  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/40 via-slate-900 to-blue-900/40">
        <span className="font-display text-7xl font-bold bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent select-none">
          {fallback}
        </span>
      </div>
    );
  }
  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-950 flex items-center justify-center">
      {images.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 w-full h-full flex items-center justify-center transition-opacity duration-500 ${
            i === active ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {/* Arka plan bulanık ambiyans efekti */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-35 select-none pointer-events-none"
          />
          {/* Asıl net görsel */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="relative z-10 h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-md"
          />
        </div>
      ))}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2 px-2.5 py-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/10">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActive(i);
              }}
              aria-label={`${alt} ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active ? 'w-6 bg-emerald-400' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Products = () => {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const [openReference, setOpenReference] = useState<string | null>(null);

  const filters: { key: Filter; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: t.products.all, icon: <Layers size={16} /> },
    { key: 'game', label: t.products.games, icon: <Gamepad2 size={16} /> },
    { key: 'app', label: t.products.apps, icon: <AppWindow size={16} /> },
    { key: 'web', label: t.products.websites, icon: <Globe size={16} /> },
  ];

  // Birden fazla kategorideki ürün "Tümü"nde tek kez görünür
  const visible = filter === 'all' ? products : products.filter((p) => p.categories.includes(filter));
  const countOf = (key: Filter) => (key === 'all' ? products.length : products.filter((p) => p.categories.includes(key)).length);

  return (
    <section id="products" className="pt-32 pb-24 md:pt-36">
      <div className="container mx-auto px-6">
        <SectionHeader page="products" description={t.products.desc} />

        {/* Kategori filtresi */}
        {products.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                  filter === f.key
                    ? 'bg-gradient-to-r from-purple-500/30 to-blue-500/30 border-purple-400/50 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                {f.icon}
                {f.label}
                <span className="text-xs text-slate-400">{countOf(f.key)}</span>
              </button>
            ))}
          </div>
        )}

        {visible.length === 0 ? (
          /* Henüz ürün yoksa */
          <div className="card-glass max-w-xl mx-auto p-10 text-center">
            <div className="mx-auto mb-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 border border-white/10 flex items-center justify-center text-purple-200">
              <Rocket size={28} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-white mb-3">{t.products.emptyTitle}</h2>
            <p className="text-slate-400 leading-relaxed mb-6">{t.products.emptyDesc}</p>
            <div className="flex justify-center gap-3 text-slate-500">
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-sm">
                <Gamepad2 size={16} /> {t.products.games}
              </span>
              <span className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-sm">
                <AppWindow size={16} /> {t.products.apps}
              </span>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((product) => {
              const text = product.text[language];
              const hasStoreButtons = product.links?.appStore !== undefined || product.links?.playStore !== undefined;
              const hasPrivacyPolicy = Boolean(product.links?.privacyPolicy);

              return (
                <article key={product.id} className="group card-glass card-glass-hover hover:-translate-y-1 overflow-hidden flex flex-col">
                  <div className="relative overflow-hidden aspect-video bg-slate-900">
                    <ProductImages key={`${product.id}-${filter}`} images={imagesFor(product, filter)} alt={text.title} />
                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md z-20 ${statusStyle[product.status]}`}>
                      {t.products.status[product.status]}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3 gap-3">
                      <h3 className="font-display text-xl font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">
                        {product.gameName && (
                          <span className="text-slate-400 text-base font-medium mr-1.5">{t.products.gameName}:</span>
                        )}
                        {product.codeName && (
                          <span className="text-slate-400 text-base font-medium mr-1.5">{t.products.codeName}:</span>
                        )}
                        {text.title}
                      </h3>
                      <span className="flex items-center gap-1.5 text-slate-400 text-sm shrink-0">
                        {product.categories.map((c) => (
                          <span key={c}>{categoryIcon[c]}</span>
                        ))}
                        {product.year}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm mb-4 leading-relaxed">{text.description}</p>

                    {text.note && (
                      <p className="flex gap-2 text-emerald-200/90 text-xs leading-relaxed mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
                        <BadgeCheck size={16} className="shrink-0 text-emerald-400 mt-px" />
                        <span>{text.note}</span>
                      </p>
                    )}

                    {product.platforms.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-5">
                        {product.platforms.map((platform) => (
                          <span key={platform} className="bg-blue-500/15 text-blue-200 px-2 py-1 rounded-md text-xs font-medium">
                            {platform}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Aksiyon Butonları */}
                    <div className="mt-auto space-y-2.5">
                      {/* App Store ve Google Play Store Butonları */}
                      {hasStoreButtons && (
                        <div className="flex gap-2.5">
                          {product.links?.appStore !== undefined && (
                            <a
                              href={product.links.appStore || '#'}
                              target={product.links.appStore ? '_blank' : undefined}
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (!product.links?.appStore) {
                                  e.preventDefault();
                                  alert('Oyun App Store üzerinde yakında yayınlanacaktır.');
                                }
                              }}
                              className="flex items-center justify-center gap-2 flex-1 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-white/30 text-white py-2 px-3 rounded-lg font-medium transition-all duration-200 text-xs shadow-sm"
                            >
                              <AppleIcon className="w-4 h-4 text-white" />
                              <span>{t.products.links?.appStore || 'App Store'}</span>
                            </a>
                          )}
                          {product.links?.playStore !== undefined && (
                            <a
                              href={product.links.playStore || '#'}
                              target={product.links.playStore ? '_blank' : undefined}
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (!product.links?.playStore) {
                                  e.preventDefault();
                                  alert('Oyun Google Play Store üzerinde yakında yayınlanacaktır.');
                                }
                              }}
                              className="flex items-center justify-center gap-2 flex-1 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-white/30 text-white py-2 px-3 rounded-lg font-medium transition-all duration-200 text-xs shadow-sm"
                            >
                              <PlayStoreIcon className="w-4 h-4 text-emerald-400" />
                              <span>{t.products.links?.playStore || 'Google Play'}</span>
                            </a>
                          )}
                        </div>
                      )}

                      {/* Standart Mağaza / İndir / Web Butonları */}
                      {(product.links?.store || product.links?.download !== undefined || product.links?.web || product.links?.reference !== undefined || product.reference) && (
                        <div className="flex gap-2.5">
                          {product.links?.store && (
                            <a
                              href={product.links.store}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm"
                            >
                              <Store size={16} className="mr-2" />
                              {t.products.links.store}
                            </a>
                          )}
                          {product.links?.download !== undefined && (
                            <a
                              href={product.links.download || '#'}
                              target={product.links.download ? '_blank' : undefined}
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (!product.links?.download) {
                                  e.preventDefault();
                                  alert(t.products.links.comingSoon);
                                }
                              }}
                              className="flex items-center justify-center flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm"
                            >
                              <Download size={16} className="mr-2" />
                              {t.products.links.download}
                            </a>
                          )}
                          {product.links?.reference !== undefined && (
                            <a
                              href={product.links.reference || '#'}
                              target={product.links.reference ? '_blank' : undefined}
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (!product.links?.reference) {
                                  e.preventDefault();
                                  alert(t.products.links.comingSoon);
                                }
                              }}
                              className="flex items-center justify-center flex-1 border border-white/15 hover:border-purple-400 text-slate-300 hover:text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm"
                            >
                              <BadgeCheck size={16} className="mr-2" />
                              {t.products.links.reference}
                            </a>
                          )}
                          {product.reference && (
                            <button
                              type="button"
                              onClick={() => setOpenReference(openReference === product.id ? null : product.id)}
                              aria-expanded={openReference === product.id}
                              className={`flex items-center justify-center flex-1 border py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm ${
                                openReference === product.id
                                  ? 'border-emerald-400/60 text-white bg-emerald-500/10'
                                  : 'border-white/15 hover:border-purple-400 text-slate-300 hover:text-white'
                              }`}
                            >
                              <BadgeCheck size={16} className="mr-2" />
                              {t.products.links.reference}
                              <ChevronDown size={14} className={`ml-1.5 transition-transform duration-300 ${openReference === product.id ? 'rotate-180' : ''}`} />
                            </button>
                          )}
                          {product.links?.web && (
                            <a
                              href={product.links.web}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-center flex-1 border border-white/15 hover:border-purple-400 text-slate-300 hover:text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 text-sm"
                            >
                              <Globe size={16} className="mr-2" />
                              {t.products.links.web}
                            </a>
                          )}
                        </div>
                      )}

                      {/* Referans bilgi kutusu */}
                      {product.reference && openReference === product.id && (
                        <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.07] p-3.5 text-xs space-y-2">
                          <p className="font-semibold text-white text-sm">{product.reference.name}</p>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(product.reference.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex gap-2 text-slate-300 hover:text-white transition-colors"
                          >
                            <MapPin size={14} className="shrink-0 text-emerald-400 mt-px" />
                            <span>{product.reference.address}</span>
                          </a>
                          {product.reference.contacts.map((c) => (
                            <a
                              key={c.phone}
                              href={`tel:+90${c.phone.replace(/\D/g, '').replace(/^0/, '')}`}
                              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                            >
                              <Phone size={14} className="shrink-0 text-emerald-400" />
                              <span className="text-slate-400">
                                {c.role === 'business' ? t.products.links.referenceBusiness : t.products.links.referenceManager}:
                              </span>
                              <span className="font-medium">{c.phone}</span>
                            </a>
                          ))}
                        </div>
                      )}

                      {/* Gizlilik Sözleşmesi Butonu */}
                      {hasPrivacyPolicy && (
                        <Link
                          to={product.links!.privacyPolicy!}
                          className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg text-xs font-medium text-emerald-300 hover:text-emerald-100 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 hover:border-emerald-500/40 transition-all duration-200"
                        >
                          <ShieldCheck size={14} className="text-emerald-400" />
                          <span>{t.products.links?.privacyPolicy || 'Gizlilik Sözleşmesi'}</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
