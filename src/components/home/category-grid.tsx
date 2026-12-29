import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Map, Waves, Mountain, Building2, Trees, MapPin, Trophy, ArrowUpRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { HOME_CATEGORIES, HomeCategoryItem } from '../../data/homeData';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Globe,
  Map,
  Waves,
  Mountain,
  Building2,
  Trees,
  MapPin,
  Trophy,
};

export const CategoryGrid: React.FC = () => {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight font-display">
            Explore Categories
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select a domain laboratory to begin interactive discovery & learning
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {HOME_CATEGORIES.map((cat: HomeCategoryItem) => {
          const Icon = ICON_MAP[cat.iconName] || Globe;

          return (
            <Link key={cat.id} to={cat.route}>
              <Card
                className={`h-full flex flex-col justify-between group transition-all duration-300 bg-gradient-to-b ${cat.gradient} ${cat.borderColor} cursor-pointer hover:-translate-y-1`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" role="img" aria-label={cat.title}>
                        {cat.emoji}
                      </span>
                      <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <CardTitle className="text-lg text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {cat.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-slate-400 line-clamp-2 mt-1">
                    {cat.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-[11px] mb-1.5 font-mono">
                    <span className="text-slate-400">{cat.itemCount}</span>
                    <span className="text-cyan-400 font-semibold">{cat.masteryPercentage}% Mastered</span>
                  </div>

                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${cat.masteryPercentage}%` }}
                    />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
