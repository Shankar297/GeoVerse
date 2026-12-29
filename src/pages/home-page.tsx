import React from 'react';
import { PageContainer } from '../components/layout/page-container';
import { HeroGlobePreview } from '../components/home/hero-globe-preview';
import { UserStatsBanner } from '../components/home/user-stats-banner';
import { DailyChallengeCard } from '../components/home/daily-challenge-card';
import { CategoryGrid } from '../components/home/category-grid';
import { RecentExplorations } from '../components/home/recent-explorations';

export const HomePage: React.FC = () => {
  return (
    <PageContainer>
      {/* 1. Hero Section with Interactive Globe/Map Preview */}
      <div className="mb-8">
        <HeroGlobePreview />
      </div>

      {/* 2. User Progression & Streak Banner */}
      <UserStatsBanner />

      {/* 3. Daily Geography Challenge & Recent Explorations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-1">
          <DailyChallengeCard />
        </div>
        <div className="lg:col-span-2">
          <RecentExplorations />
        </div>
      </div>

      {/* 4. Domain Category Exploration Grid (8 Categories) */}
      <CategoryGrid />
    </PageContainer>
  );
};
