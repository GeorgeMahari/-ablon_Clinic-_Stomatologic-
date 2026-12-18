import React from 'react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../constants';
import { Calendar, ArrowRight } from 'lucide-react';

export const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Blog Stomatologic</h2>
            <p className="text-lg text-slate-600">
              Sfaturi utile și noutăți din lumea stomatologiei pentru a-ți menține zâmbetul sănătos.
            </p>
          </div>
          <button className="mt-8 md:mt-0 inline-flex items-center text-primary font-bold hover:underline">
            Vezi toate articolele
            <ArrowRight className="ml-2" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-16/10 rounded-3xl placeholder-box mb-6 overflow-hidden group-hover:shadow-xl transition-all">
                Imagine articole
              </div>
              <div className="flex items-center text-slate-400 text-sm mb-3">
                <Calendar size={16} className="mr-2" />
                {post.date}
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-600 mb-6 line-clamp-2">{post.excerpt}</p>
              <button className="inline-flex items-center text-slate-900 font-bold group-hover:text-primary transition-colors">
                Citește mai mult
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
