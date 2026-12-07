import type { CampaignLevel } from '../engine/types';
import { CAMPAIGN_PART_1 } from './campaignPart1';
import { CAMPAIGN_PART_2 } from './campaignPart2';
import { CAMPAIGN_PART_3 } from './campaignPart3';

export const CAMPAIGN_LEVELS: CampaignLevel[] = [
  ...CAMPAIGN_PART_1,
  ...CAMPAIGN_PART_2,
  ...CAMPAIGN_PART_3,
];
