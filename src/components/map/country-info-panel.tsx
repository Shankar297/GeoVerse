import React from 'react';
import { X, Globe, MapPin, Users, Maximize2, Languages, Coins, Compass, ArrowRight } from 'lucide-react';
import { Country } from '../../types/geography';
import { WORLD_COUNTRIES } from '../../data/world/countriesData';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

export interface CountryInfoPanelProps {
  country: Country | null;
  onClose: () => void;
  onSelectCountry: (country: Country) => void;
}

export const CountryInfoPanel: React.FC<CountryInfoPanelProps> = ({
  country,
  onClose,
  onSelectCountry,
}) => {
  if (!country) return null;

  const neighbors = WORLD_COUNTRIES.filter((c) => country.neighborIds?.includes(c.id));

  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6 max-h-[80vh] overflow-y-auto">
      {/* Header with Flag, Name & Close */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-4xl" role="img" aria-label={country.name}>
            {country.flagEmoji}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="cyan">{country.continent}</Badge>
              <span className="text-xs font-mono text-slate-400">{country.code}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">{country.name}</h2>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Key Stats Grid */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Capital
          </div>
          <div className="font-bold text-slate-100 text-sm">{country.capital}</div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Users className="w-3.5 h-3.5 text-amber-400" /> Population
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {(country.population / 1000000).toFixed(1)} Million
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Maximize2 className="w-3.5 h-3.5 text-emerald-400" /> Total Area
          </div>
          <div className="font-bold text-slate-100 text-sm font-mono">
            {country.areaSqKm.toLocaleString()} sq km
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-slate-400 flex items-center gap-1 mb-1">
            <Coins className="w-3.5 h-3.5 text-purple-400" /> Currency
          </div>
          <div className="font-bold text-slate-100 text-xs truncate">
            {country.currencies[0]}
          </div>
        </div>
      </div>

      {/* Languages */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
          <Languages className="w-3.5 h-3.5 text-cyan-400" /> Official Languages
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {country.languages.map((lang, idx) => (
            <Badge key={idx} variant="slate">
              {lang}
            </Badge>
          ))}
        </div>
      </div>

      {/* Major Geographic Features */}
      {country.majorFeatures && country.majorFeatures.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-emerald-400" /> Major Geographic Features
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {country.majorFeatures.map((feat, idx) => (
              <Badge key={idx} variant="emerald">
                {feat}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Neighboring Countries */}
      {neighbors.length > 0 && (
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Neighboring Nations ({neighbors.length})
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {neighbors.map((n) => (
              <button
                key={n.id}
                onClick={() => onSelectCountry(n)}
                className="flex items-center justify-between p-2 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-xs text-left transition-colors group"
              >
                <span className="flex items-center gap-1.5 text-slate-200 group-hover:text-cyan-300 font-medium">
                  <span>{n.flagEmoji}</span>
                  <span>{n.name}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="pt-2 border-t border-slate-800">
        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={() => {
            if (country.id === 'IND') {
              window.location.href = '/india';
            }
          }}
        >
          <Globe className="w-4 h-4 mr-1" /> Explore {country.name} Deeply
        </Button>
      </div>
    </div>
  );
};
