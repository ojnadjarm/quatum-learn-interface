/**
 * Hand-authored phase metadata — the 5 locked-preview phases shown on the
 * Dashboard Phase Roadmap. Plain names per the Round-4 decision. Transcribed
 * from PLAN.md + the source plan's Phase 1-4 + Ramp sections. Static and typed
 * — never parsed from markdown at runtime (CLAUDE.md).
 */

export interface PhaseMeta {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4' | 'ramp';
  number: 1 | 2 | 3 | 4 | null;
  /** Display label, e.g. `PHASE 01` / `RAMP`. */
  display: string;
  /** Plain name, e.g. `LA MASTERY`. */
  name: string;
  oneLiner: string;
  hours: number;
  prereqs: string[];
  deliverables: string[];
  hook: string;
  /** MVP: every phase ships `locked` — unlock is gated on user approval. */
  status: 'locked' | 'preview' | 'open';
}

export const phases: readonly PhaseMeta[] = [
  {
    id: 'phase-1',
    number: 1,
    display: 'PHASE 01',
    name: 'LA MASTERY',
    oneLiner: 'Recognition to active mastery — Axler, calibration-adaptive.',
    hours: 90,
    prereqs: ['Calibration sealed'],
    deliverables: ['Proof notebooks per chapter', 'Interleaved-review block'],
    hook: 'Every 3D rotation hides a fixed axis. Find it without being told it is the eigenvector.',
    status: 'locked',
  },
  {
    id: 'phase-2',
    number: 2,
    display: 'PHASE 02',
    name: 'LA → QUANTUM',
    oneLiner: 'Same linear algebra, in physics notation — bra-ket, operators.',
    hours: 50,
    prereqs: ['Phase 1 sealed'],
    deliverables: ['Tensor-product notebook', 'Quantum-LA notebook'],
    hook: 'Bra-ket is just notation for linear functionals on inner-product spaces.',
    status: 'locked',
  },
  {
    id: 'phase-3',
    number: 3,
    display: 'PHASE 03',
    name: 'BRIDGE',
    oneLiner: 'Quantum information foundations — the capstone simulator.',
    hours: 40,
    prereqs: ['Phase 2 sealed'],
    deliverables: ['Quantum circuit simulator'],
    hook: 'Build the machine that runs the math you just proved.',
    status: 'locked',
  },
  {
    id: 'phase-4',
    number: 4,
    display: 'PHASE 04',
    name: 'DEPTH',
    oneLiner: 'Specialization — go deep on one quantum-information thread.',
    hours: 20,
    prereqs: ['Phase 3 sealed'],
    deliverables: ['Depth project per chosen thread'],
    hook: 'Pick the rabbit hole that itches. Follow it.',
    status: 'locked',
  },
  {
    id: 'ramp',
    number: null,
    display: 'RAMP',
    name: 'PRE-MASTER',
    oneLiner: 'Final ramp into the UB Master program.',
    hours: 10,
    prereqs: ['Phase 4 sealed'],
    deliverables: ['Admission-ready portfolio'],
    hook: 'Everything converges. The Master starts where this ends.',
    status: 'locked',
  },
];
