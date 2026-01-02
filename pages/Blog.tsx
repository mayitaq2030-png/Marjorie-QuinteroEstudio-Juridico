
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <div className="bg-[#f8f9fc] dark:bg-navy min-h-screen">
      <section className="py-24 bg-white dark:bg-navy-light border-b border-slate-100 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
           <div className="max-w-3xl">
             <span className="text-accent-gold text-xs font-bold uppercase tracking-widest mb-4 block">Actualidad Jurídica</span>
             <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Análisis Legal Profundo</h1>
             <p className="text-xl text-slate-500 dark:text-slate-400 font-light leading-relaxed">Perspectivas expertas y novedades regulatorias para tomar decisiones informadas en un entorno corporativo complejo.</p>
           </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Featured Post */}
          <div className="mb-20 rounded-sm bg-white dark:bg-navy-light luxury-shadow overflow-hidden flex flex-col lg:flex-row h-full">
            <div className="lg:w-1/2 aspect-video lg:aspect-auto">
              <img src={BLOG_POSTS[0].image} className="w-full h-full object-cover" />
            </div>
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <div className="flex gap-4 mb-6">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-widest">Artículo Destacado</span>
                <span className="text-xs text-slate-500">{BLOG_POSTS[0].date}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 hover:text-primary transition-colors cursor-pointer">{BLOG_POSTS[0].title}</h2>
              <p className="text-slate-500 dark:text-slate-400 font-light mb-8 leading-relaxed">{BLOG_POSTS[0].summary}</p>
              <div className="flex items-center gap-4">
                <img src={BLOG_POSTS[0].authorImage} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest">{BLOG_POSTS[0].author}</p>
                  <p className="text-[10px] text-slate-500">{BLOG_POSTS[0].authorRole}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {BLOG_POSTS.slice(1).map((post) => (
              <article key={post.id} className="group bg-white dark:bg-navy-light border border-slate-100 dark:border-slate-800 luxury-shadow luxury-hover flex flex-col h-full">
                <div className="aspect-video overflow-hidden">
                  <img src={post.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-8 flex flex-col grow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-accent-gold text-xs font-bold uppercase tracking-widest">{post.category}</span>
                    <span className="text-[10px] text-slate-500 uppercase">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-4 group-hover:text-primary transition-colors cursor-pointer">{post.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-light mb-8 grow">{post.summary}</p>
                  <button className="text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent-gold">Leer Más →</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
