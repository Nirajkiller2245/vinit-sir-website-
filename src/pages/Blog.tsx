import React, { useEffect } from 'react';
import { Header } from '../components/ui/header-3';
import { Footer } from '../components/FooterDemo';
import { Link, useLocation } from 'react-router-dom';
import { blogPostsData } from '../data/blogPosts';

export default function Blog() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111611] font-sans flex flex-col">
      <Header />
      <main className="flex-grow pt-32 px-6 flex flex-col items-center pb-24">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">Medical Blog & Services</h1>
        <p className="text-lg text-neutral-500 max-w-2xl text-center mb-16">
          Deep dives into our core services, mobility care, and orthopedic research.
        </p>

        <div className="w-full max-w-4xl flex flex-col gap-12 relative z-10">
          {blogPostsData.map((post) => (
            <article key={post.id} id={post.id} className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-neutral-100 flex flex-col md:flex-row group">
              <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden">
                <Link to={`/blog/${post.id}`}>
                  <img src={post.img} alt={post.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </Link>
              </div>
              <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-sm text-neutral-400 mb-4 font-medium">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                  <span className="text-[#0EA5E9]">{post.author}</span>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#111611] mb-4 tracking-tight group-hover:text-[#0EA5E9] transition-colors">{post.title}</h2>
                </Link>
                <p className="text-neutral-500 leading-relaxed font-medium mb-6">
                  {post.summary}
                </p>
                <Link to={`/blog/${post.id}`} className="mt-auto text-[#0EA5E9] font-bold text-sm tracking-widest uppercase self-start hover:text-[#0082e6] transition-colors border-b-2 border-transparent hover:border-[#0082e6] pb-1">
                  Read Full Article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
