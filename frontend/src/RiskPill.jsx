/*
 * RiskPill.jsx - Version 2.0 redesign (2026-12-09): risk levels shown as a small "pill" badge
 * with an icon AND a word, so the meaning never depends on color alone.
 *
 * It only DISPLAYS levels the app already computes:
 *  - RiskPill: the next-week risk / What-If level from the backend (High, Medium, Low, Unknown).
 *  - InspectionPill: the result of the inspection rule (backend indices.py), in a few words.
 */
import { Icon } from './Icons.jsx';

const RISK = {
  High: { tone: 'high', icon: 'alert' },
  Medium: { tone: 'medium', icon: 'eye' },
  Low: { tone: 'low', icon: 'check' },
};

export function RiskPill({ level, prefix = '' }) {
  const look = RISK[level] || { tone: 'unknown', icon: 'help' };
  return (
    <span className={`risk-pill risk-${look.tone}`}>
      <Icon name={look.icon} size={16} />
      {prefix}{level || 'Unknown'}
    </span>
  );
}

// The analysis' inspection result as a pill. Words come from the same statuses the
// inspection card already shows (see Results.jsx).
export function InspectionPill({ inspection }) {
  if (inspection.status === 'may_warrant_inspection') {
    const words = inspection.scope === 'whole_field' ? 'Inspect: Most of Field' : 'Inspect: Some Areas';
    return (
      <span className="risk-pill risk-high">
        <Icon name="alert" size={16} /> {words}
      </span>
    );
  }
  if (inspection.status === 'no_area_stands_out') {
    return (
      <span className="risk-pill risk-low">
        <Icon name="check" size={16} /> No Area Stands Out
      </span>
    );
  }
  return (
    <span className="risk-pill risk-unknown">
      <Icon name="help" size={16} /> Not Enough Clear Data
    </span>
  );
}
