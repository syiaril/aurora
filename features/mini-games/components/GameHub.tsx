'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GAMES_LIST } from '../constants/gamesData';
import { GameId } from '../types';
import { CheckCircle2, Play } from 'lucide-react';
import { containerVariants, itemVariants } from '../animations/gameVariants';

interface GameHubProps {
  completedGames: Record<GameId, boolean>;
  onSelectGame: (id: GameId) => void;
}

export function GameHub({ completedGames, onSelectGame }: GameHubProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center">
      {/* Intro details */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-xl mb-12"
      >
        <h3 className="text-xl md:text-2xl text-white font-light tracking-wide mb-4">
          A Moment of Play
        </h3>
        <p className="text-sm text-white/50 leading-relaxed font-light">
          Take a small break to interact with our story. Play these light challenges to unlock the next chapter of our journey.
        </p>
      </motion.div>

      {/* Grid of games */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
      >
        {GAMES_LIST.map((game) => {
          const Icon = game.icon;
          const isCompleted = completedGames[game.id as GameId];

          return (
            <motion.div
              key={game.id}
              variants={itemVariants}
              className={`relative rounded-3xl p-6 md:p-8 border bg-[#18181B]/40 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between min-h-[220px] group ${
                isCompleted
                  ? 'border-[#FF4D8D]/30 shadow-[0_0_20px_rgba(255,77,141,0.05)]'
                  : 'border-white/5 hover:border-white/15'
              }`}
            >
              {/* Top Row: Icon + Status */}
              <div className="flex items-start justify-between w-full mb-4">
                <div className="p-3.5 rounded-2xl bg-white/5 text-[#FF4D8D]/80 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                {isCompleted && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed</span>
                  </div>
                )}
              </div>

              {/* Title & Description */}
              <div className="mb-6">
                <h4 className="text-lg text-white font-light mb-2 group-hover:text-[#FF4D8D] transition-colors">
                  {game.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/40 leading-relaxed font-light">
                  {game.description}
                </p>
              </div>

              {/* Action row */}
              <div className="flex items-center justify-between w-full pt-4 border-t border-white/5">
                <span className="text-xs text-white/30 font-light">
                  Est. time: {game.estimatedTime}
                </span>

                <button
                  onClick={() => onSelectGame(game.id as GameId)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D8D]/50 ${
                    isCompleted
                      ? 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                      : 'bg-[#FF4D8D] hover:bg-[#FF4D8D]/90 text-white'
                  }`}
                  aria-label={`Start ${game.title}`}
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isCompleted ? 'Play Again' : 'Start'}</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
