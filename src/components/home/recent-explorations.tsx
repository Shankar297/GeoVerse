import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Map, Waves, Mountain, Globe, Clock, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { RECENT_EXPLORATIONS, RecentExplorationItem } from '../../data/homeData';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Map,
  Waves,
  Mountain,
  Globe,
};

export const RecentExplorations: React.FC = () => {
  return (
    <Card className="border-slate-800">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-cyan-400" /> Recent Explorations
          </CardTitle>
          <Link to="/explore" className="text-xs text-cyan-400 hover:underline font-mono">
            View All →
          </Link>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {RECENT_EXPLORATIONS.map((item: RecentExplorationItem) => {
          const Icon = ICON_MAP[item.iconName] || Compass;

          return (
            <Link key={item.id} to="/india" className="block group">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 group-hover:border-cyan-500/40 group-hover:bg-slate-900 transition-all">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                        {item.name}
                      </h4>
                      <Badge variant={item.badgeColor} className="text-[10px] py-0 px-1.5 capitalize">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-slate-400">{item.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                  <span>{item.visitedAt}</span>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
};
