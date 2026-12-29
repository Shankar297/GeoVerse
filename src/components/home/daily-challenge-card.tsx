import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Coins, Clock, HelpCircle, CheckCircle2, ArrowRight, MapPin } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { CURRENT_DAILY_CHALLENGE } from '../../data/homeData';

export const DailyChallengeCard: React.FC = () => {
  const [showHint, setShowHint] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const challenge = CURRENT_DAILY_CHALLENGE;

  return (
    <Card className="relative overflow-hidden border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-slate-900/90 to-slate-950">
      <div className="absolute top-0 right-0 p-8 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 mb-1">
          <Badge variant="gold" className="gap-1 py-1">
            <Zap className="w-3.5 h-3.5 fill-amber-400" /> Daily Geography Challenge
          </Badge>
          <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{challenge.timeLeftHours}h Left</span>
          </div>
        </div>

        <CardTitle className="text-xl text-slate-100 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
          {challenge.title}
        </CardTitle>
        <CardDescription className="text-xs text-slate-300">
          {challenge.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* Rewards Row */}
        <div className="flex items-center gap-3 py-2 px-3 mb-4 rounded-xl bg-slate-950/70 border border-amber-500/20 w-fit">
          <span className="text-xs text-slate-400">Reward:</span>
          <Badge variant="cyan" className="font-mono text-xs gap-1">
            <Zap className="w-3 h-3 text-cyan-400" /> +{challenge.xpReward} XP
          </Badge>
          <Badge variant="gold" className="font-mono text-xs gap-1">
            <Coins className="w-3 h-3 text-amber-400" /> +{challenge.coinReward} Coins
          </Badge>
        </div>

        {/* Hint Box */}
        {showHint && (
          <div className="p-3 mb-4 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-300 animate-fadeIn">
            <span className="font-bold text-amber-400">💡 Hint:</span> {challenge.hint}
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <button
            onClick={() => setShowHint((prev) => !prev)}
            className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span>{showHint ? 'Hide Hint' : 'Need a Hint?'}</span>
          </button>

          <Link to="/india">
            <Button
              size="sm"
              variant={accepted ? 'accent' : 'primary'}
              onClick={() => setAccepted(true)}
            >
              {accepted ? (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-400" /> Locating on Map...
                </>
              ) : (
                <>
                  Accept Challenge <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
