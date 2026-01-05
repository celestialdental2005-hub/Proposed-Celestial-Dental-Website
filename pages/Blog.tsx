
import React from 'react';

const Blog: React.FC = () => {
  const posts = [
    {
      title: "How to maintain your smile in Nairobi's weather",
      excerpt: "Expert advice on managing oral hygiene and the impact of local water sources on your teeth.",
      date: "Oct 24, 2024",
      image: "https://picsum.photos/id/1/600/400"
    },
    {
      title: "Orthodontics: Are braces right for you?",
      excerpt: "Everything you need to know about starting your braces journey at Celestial Dental Centre.",
      date: "Oct 15, 2024",
      image: "https://picsum.photos/id/20/600/400"
    },
    {
      title: "Why children dentistry matters from age 1",
      excerpt: "The importance of early dental visits and how we make it fun for your little ones.",
      date: "Oct 02, 2024",
      image: "https://picsum.photos/id/30/600/400"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-teal-900 mb-4">Dental Insights</h1>
        <p className="text-slate-500">The latest news, tips, and clinical updates from Celestial Dental.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {posts.map((post, i) => (
          <article key={i} className="glass rounded-[2rem] overflow-hidden border-white/60 hover:shadow-2xl transition-all cursor-pointer group">
            <div className="h-56 overflow-hidden">
               <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="p-8">
              <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">{post.date}</span>
              <h3 className="text-2xl font-bold text-slate-800 my-4 leading-tight hover:text-teal-600 transition-colors">{post.title}</h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">{post.excerpt}</p>
              <button className="font-bold text-teal-900 hover:text-teal-600 focus-visible:text-teal-600 outline-none">Read More →</button>
            </div>
          </article>
        ))}
      </div>
      
      <div className="mt-20 bg-yellow-500 rounded-[3rem] p-16 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-lg text-teal-900">
           <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
           <p className="font-medium opacity-80">Get dental tips and exclusive offers delivered directly to your inbox every month.</p>
        </div>
        <div className="flex w-full md:w-auto gap-4">
           <input 
             type="email" 
             placeholder="Enter your email" 
             className="bg-white border-none p-4 rounded-2xl w-full md:w-80 outline-none focus:ring-2 focus:ring-teal-800 text-slate-900 placeholder-slate-400" 
           />
           <button className="bg-teal-900 text-white font-bold px-8 py-4 rounded-2xl hover:bg-teal-800 transition-all focus-visible:ring-4 focus-visible:ring-teal-700">Join</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
