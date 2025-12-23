import React from 'react';

export enum Tab {
  PROMPT = 'PROMPT',
  WORKFLOW = 'WORKFLOW',
  GUIDE = 'GUIDE',
}

export interface ArtifactSection {
  id: Tab;
  title: string;
  description: string;
  icon: React.ReactNode;
}