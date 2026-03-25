import ModernPro from './ModernPro';
import MinimalElite from './MinimalElite';
import CreativeGrid from './CreativeGrid';
import TimelinePro from './TimelinePro';
import CardBased from './CardBased';
import DarkElite from './DarkElite';
import ExecutivePro from './ExecutivePro';
import TechFocus from './TechFocus';
import ElegantSplit from './ElegantSplit';
import BoldCreative from './BoldCreative';
import CompactATS from './CompactATS';
import InfographicPro from './InfographicPro';
import ProfessionalATS from './ProfessionalATS';

export const templateMap = {
  modernPro: ModernPro,
  minimalElite: MinimalElite,
  creativeGrid: CreativeGrid,
  timelinePro: TimelinePro,
  cardBased: CardBased,
  darkElite: DarkElite,
  executivePro: ExecutivePro,
  techFocus: TechFocus,
  elegantSplit: ElegantSplit,
  boldCreative: BoldCreative,
  compactATS: CompactATS,
  infographicPro: InfographicPro,
  professionalATS: ProfessionalATS,
};

export const templateMeta = [
  { id: 'modernPro',     name: 'Modern Pro',      tag: 'Sidebar',    color: '#6366f1' },
  { id: 'minimalElite',  name: 'Minimal Elite',   tag: 'ATS',        color: '#0ea5e9' },
  { id: 'creativeGrid',  name: 'Creative Grid',   tag: 'Grid',       color: '#10b981' },
  { id: 'timelinePro',   name: 'Timeline Pro',    tag: 'Timeline',   color: '#f59e0b' },
  { id: 'cardBased',     name: 'Card Based',      tag: 'Cards',      color: '#8b5cf6' },
  { id: 'darkElite',     name: 'Dark Elite',      tag: 'Dark',       color: '#ef4444' },
  { id: 'executivePro',  name: 'Executive Pro',   tag: 'Classic',    color: '#1e40af' },
  { id: 'techFocus',     name: 'Tech Focus',      tag: 'Developer',  color: '#06b6d4' },
  { id: 'elegantSplit',  name: 'Elegant Split',   tag: 'Sidebar',    color: '#ec4899' },
  { id: 'boldCreative',  name: 'Bold Creative',   tag: 'Creative',   color: '#f97316' },
  { id: 'compactATS',    name: 'Compact ATS',     tag: 'ATS Safe',   color: '#374151' },
  { id: 'professionalATS', name: 'Professional ATS', tag: 'ATS Safe', color: '#1e293b' },
  { id: 'infographicPro',name: 'Infographic Pro', tag: 'Visual',     color: '#7c3aed' },
];
