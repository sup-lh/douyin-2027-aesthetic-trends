import React from 'react';
import { TopNavDock } from './components/TopNavDock';
import { OverviewGallery } from './components/OverviewGallery';
import { PearCurtainStage } from './components/PearCurtainStage';
import { TopologyZoomStage } from './components/TopologyZoomStage';
import { AndreasMorphStage } from './components/AndreasMorphStage';
import { SebgFollowStage } from './components/SebgFollowStage';
import { PromptWorkbench } from './components/PromptWorkbench';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#F8F8F6] text-[#141518]">
      <TopNavDock />
      <main>
        <OverviewGallery />
        <PearCurtainStage />
        <TopologyZoomStage />
        <AndreasMorphStage />
        <SebgFollowStage />
        <PromptWorkbench />
      </main>
    </div>
  );
};

export default App;
