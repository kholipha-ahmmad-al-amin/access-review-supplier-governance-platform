export class ReviewError extends Error { constructor(code, message) { super(message); this.code = code; } }
const role = (actor, required) => { if (actor.role !== required) throw new ReviewError('FORBIDDEN', 'The actor is not authorized for this supplier access review transition.'); };
export function createReviewRegistry() {
  const campaigns = new Map(); const audit = [];
  const log = (action, id, actor) => audit.push({ id: `AUD-${audit.length + 1}`, action, campaignId: id, actor });
  const get = id => { const campaign = campaigns.get(id); if (!campaign) throw new ReviewError('NOT_FOUND', 'The supplier access review campaign was not found.'); return campaign; };
  return {
    launch(actor, input) { role(actor, 'access-governor'); if (!/^REV-[A-Z0-9]{3,}$/.test(input.id || '') || !input.supplier || !input.subjectId) throw new ReviewError('VALIDATION', 'Identifier, supplier, and subject are required.'); if (campaigns.has(input.id)) throw new ReviewError('CONFLICT', 'The supplier access review campaign already exists.'); const campaign = { id: input.id, supplier: input.supplier, subjectId: input.subjectId, state: 'open' }; campaigns.set(campaign.id, campaign); log('review.launched', campaign.id, actor.id); return { ...campaign }; },
    certify(actor, id, evidence) { role(actor, 'access-reviewer'); const campaign = get(id); if (campaign.state !== 'open') throw new ReviewError('CONFLICT', 'Only open access reviews can certify.'); if (!evidence || evidence.length < 25) throw new ReviewError('VALIDATION', 'Review evidence is required.'); campaign.state = 'certified'; log('review.certified', id, actor.id); return { ...campaign }; },
    remediate(actor, id) { role(actor, 'access-operator'); const campaign = get(id); if (campaign.state !== 'open') throw new ReviewError('CONFLICT', 'Only open reviews can remediate access.'); campaign.state = 'remediated'; log('review.remediated', id, actor.id); return { ...campaign }; },
    close(actor, id, reason) { role(actor, 'access-governor'); const campaign = get(id); if (!['certified', 'remediated'].includes(campaign.state)) throw new ReviewError('CONFLICT', 'Only certified or remediated reviews can close.'); if (!reason || reason.length < 15) throw new ReviewError('VALIDATION', 'A detailed closure reason is required.'); campaign.state = 'closed'; log('review.closed', id, actor.id); return { ...campaign }; },
    count: () => campaigns.size,
    audit: () => audit.map(item => ({ ...item }))
  };
}
