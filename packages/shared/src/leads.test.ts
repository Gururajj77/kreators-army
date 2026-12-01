// (enq, 2026-12-01) The enquiry stages and the bulk constants: Archived is a stage like any other but sits outside the pipeline, Unarchive
// goes back to Contacted or New, and the bulk endpoint's limits.
import { describe, expect, it } from 'vitest';
import {
  ALL_LEAD_STAGES,
  isLeadStage,
  isPipelineStage,
  LEAD_BULK_ACTIONS,
  LEAD_BULK_MAX,
  LEAD_STAGE_LABELS,
  LEAD_STAGE_UNARCHIVED,
  LEAD_STAGES,
  leadStatusFor,
  unarchiveStageFor,
} from './admin.ts';

describe('lead stages', () => {
  it('Archived is a stage (last), not a pipeline stage, and reads as archived in the old status', () => {
    expect(ALL_LEAD_STAGES.at(-1)).toBe('archived');
    expect(ALL_LEAD_STAGES).toEqual([...LEAD_STAGES, 'archived']);
    expect(isLeadStage('archived')).toBe(true);
    expect(isPipelineStage('archived')).toBe(false);
    expect(leadStatusFor('archived')).toBe('archived');
    expect(LEAD_STAGE_LABELS.archived).toBe('Archived');
  });

  it('the "every stage but Archived" filter is not a stage itself', () => {
    expect(LEAD_STAGE_UNARCHIVED).toBe('unarchived');
    expect(isLeadStage(LEAD_STAGE_UNARCHIVED)).toBe(false);
  });

  it('Unarchive goes back to Contacted once contacted, else New', () => {
    expect(unarchiveStageFor({ contactedAt: '2026-11-30 10:00:00' })).toBe('contacted');
    expect(unarchiveStageFor({ contactedAt: null })).toBe('new');
    expect(unarchiveStageFor({ contactedAt: '' })).toBe('new');
  });

  it('the bulk endpoint: archive, unarchive and delete, at most 100 at once', () => {
    expect(LEAD_BULK_ACTIONS).toEqual(['archive', 'unarchive', 'delete']);
    expect(LEAD_BULK_MAX).toBe(100);
  });
});
