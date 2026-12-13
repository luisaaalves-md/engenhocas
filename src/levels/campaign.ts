import type { CampaignLevel } from '../engine/types';
import { CAMPAIGN_PART_1 } from './campaignPart1';
import { CAMPAIGN_PART_2 } from './campaignPart2';
import { CAMPAIGN_PART_3 } from './campaignPart3';
import { CAMPAIGN_PART_4 } from './campaignPart4';
import { CAMPAIGN_PART_5 } from './campaignPart5';
import { CAMPAIGN_PART_6 } from './campaignPart6';
import { CAMPAIGN_PART_7 } from './campaignPart7';
import { CAMPAIGN_PART_8 } from './campaignPart8';

export const CAMPAIGN_LEVELS: CampaignLevel[] = [
  ...CAMPAIGN_PART_1,
  ...CAMPAIGN_PART_2,
  ...CAMPAIGN_PART_3,
  ...CAMPAIGN_PART_4,
  ...CAMPAIGN_PART_5,
  ...CAMPAIGN_PART_6,
  ...CAMPAIGN_PART_7,
  ...CAMPAIGN_PART_8,
];
