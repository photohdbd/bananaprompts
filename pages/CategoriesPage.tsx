
import React from 'react';
import { Category, Prompt } from '../types';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

interface CategoriesPageProps {
  prompts: Prompt[];
}

const CategoriesPage: React.FC<CategoriesPageProps> = ({ prompts }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold mb-12 tracking-tight">Browse by Category</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.values(Category).map((cat) => {
          const count = prompts.filter(p => p.category === cat).length;
          return (
            <Link 
              key={cat}
              to={`/?category=${cat}`}
              className="clean-card group p-8 rounded-3xl flex items-center justify-between hover:border-yellow-400 transition-all"
            >
              <div>
                <h3 className="text-xl font-bold mb-1">{cat}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{count} Items</p>
              </div>
              <div className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CategoriesPage;
