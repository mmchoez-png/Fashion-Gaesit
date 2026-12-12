import { BLOG_ARTICLES, type BlogArticle } from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { ArrowUpRight } from 'lucide-react';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export function BlogSection({ onSelectArticle }: BlogSectionProps) {
  return (
    <section id="asesoria" className="py-16 lg:py-20 bg-[#FFF8F4] border-t border-[#B88A43]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <p className="text-[13px] font-semibold text-[#B88A43] tracking-wide mb-2">
            Guías de Estilo &amp; Cuidado Textil
          </p>
          <h2
            className="font-editorial text-[#750C24] font-semibold leading-tight text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)' }}
          >
            Asesoría de Imagen para Cuerpos Reales
          </h2>
          <div className="w-20 h-1 bg-[#B88A43] mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#B88A43]/40 shadow-sm flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] bg-[#F3D9DF]/40 overflow-hidden border-b border-[#B88A43]/20">
                  <ResilientImage
                    src={article.image}
                    alt={article.title}
                    fallbackTitle={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-[#B88A43] mb-2.5">
                    <span>{article.category}</span>
                    <span aria-hidden="true" className="text-[#B88A43]">·</span>
                    <span className="text-[#292329]/65">{article.readTime}</span>
                  </div>

                  <h3 className="font-editorial text-[22px] font-bold text-[#292329] leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-[14px] text-[#292329]/75 leading-relaxed mt-2.5">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#750C24] hover:text-[#5C081B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#750C24] rounded"
                >
                  <span>Leer guía completa</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B88A43]" strokeWidth={2} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
