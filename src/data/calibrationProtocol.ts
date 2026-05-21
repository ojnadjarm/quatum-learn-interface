/**
 * Hand-authored Axler calibration content — the 4-step protocol.
 *
 * Transcribed from PLAN.md § "Visualization framework > Per-chapter hero
 * visualization" and the source plan's "Calibration — not coverage" section.
 * Math expressions are stored as TeX strings (`\\( ... \\)` inline delimiters)
 * for `renderMath`. Static and typed — never parsed from markdown at runtime
 * (CLAUDE.md "What NOT to do").
 *
 * Steps 1-2 are exercise speed-passes across six Axler chapters; steps 3-4 are
 * binary cold-solve prompts. `heroVizId` names the Phase E `viz/concepts/*`
 * component to mount beside the exercise list.
 */

export interface AxlerExercise {
  id: string; // e.g. 'axler-1.B.3'
  label: string; // '1.B.3'
  prompt: string; // TeX-bearing string — `\\( ... \\)` inline delimiters
  conceptIds?: string[]; // links into viz/concepts
  estimatedMinutes: number;
}

export interface AxlerChapter {
  id: string; // 'ch-1', 'ch-5', etc.
  number: string;
  title: string;
  concept: string;
  /** Which `viz/concepts/*` component Phase E mounts as the hero viz. */
  heroVizId: string;
  exercises: readonly AxlerExercise[];
}

export interface CalibrationStep {
  id: 'step-1' | 'step-2' | 'step-3' | 'step-4';
  order: 1 | 2 | 3 | 4;
  title: string;
  rationale: string;
  chapters?: readonly AxlerChapter[]; // steps 1-2
  binaryPrompt?: string; // steps 3-4
  timeboxMinutes: number;
}

const CH_1: AxlerChapter = {
  id: 'ch-1',
  number: '1',
  title: 'VECTOR SPACES',
  concept: 'Vector spaces, span, linear independence',
  heroVizId: 'VectorSpaceDemo',
  exercises: [
    {
      id: 'axler-1.B.2',
      label: '1.B.2',
      prompt:
        'Suppose \\(a \\in \\mathbf{F}\\), \\(v \\in V\\), and \\(av = 0\\). Prove that \\(a = 0\\) or \\(v = 0\\).',
      conceptIds: ['vector-space'],
      estimatedMinutes: 8,
    },
    {
      id: 'axler-1.C.1',
      label: '1.C.1',
      prompt:
        'Determine whether \\(\\{(x_1,x_2,x_3) \\in \\mathbf{F}^3 : x_1 + 2x_2 + 3x_3 = 0\\}\\) is a subspace of \\(\\mathbf{F}^3\\).',
      conceptIds: ['vector-space', 'span'],
      estimatedMinutes: 9,
    },
    {
      id: 'axler-1.C.10',
      label: '1.C.10',
      prompt:
        'Suppose \\(U\\) and \\(W\\) are subspaces of \\(V\\). Prove that \\(U + W = W\\) if and only if \\(U \\subseteq W\\).',
      conceptIds: ['span'],
      estimatedMinutes: 10,
    },
  ],
};

const CH_2: AxlerChapter = {
  id: 'ch-2',
  number: '2',
  title: 'FINITE-DIMENSIONAL SPACES',
  concept: 'Bases, dimension, change of basis',
  heroVizId: 'BasisChangeDemo',
  exercises: [
    {
      id: 'axler-2.A.4',
      label: '2.A.4',
      prompt: 'Show that the list \\((1,2), (3,5)\\) spans \\(\\mathbf{F}^2\\).',
      conceptIds: ['basis'],
      estimatedMinutes: 7,
    },
    {
      id: 'axler-2.B.3',
      label: '2.B.3',
      prompt:
        'Show that the list \\((1,2,3), (4,5,8), (9,6,7)\\) is a basis of \\(\\mathbf{F}^3\\).',
      conceptIds: ['basis'],
      estimatedMinutes: 9,
    },
    {
      id: 'axler-2.C.1',
      label: '2.C.1',
      prompt:
        'Suppose \\(V\\) is finite-dimensional and \\(U\\) is a subspace of \\(V\\) with \\(\\dim U = \\dim V\\). Prove that \\(U = V\\).',
      conceptIds: ['basis', 'dimension'],
      estimatedMinutes: 10,
    },
  ],
};

const CH_3: AxlerChapter = {
  id: 'ch-3',
  number: '3',
  title: 'LINEAR MAPS',
  concept: 'Null space, range, rank-nullity',
  heroVizId: 'LinearMapDemo',
  exercises: [
    {
      id: 'axler-3.A.4',
      label: '3.A.4',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V, W)\\) and \\(v_1, \\ldots, v_m \\in V\\) such that \\(Tv_1, \\ldots, Tv_m\\) is linearly independent in \\(W\\). Prove \\(v_1, \\ldots, v_m\\) is linearly independent.',
      conceptIds: ['linear-map'],
      estimatedMinutes: 9,
    },
    {
      id: 'axler-3.B.5',
      label: '3.B.5',
      prompt:
        'Suppose \\(V\\) and \\(W\\) are finite-dimensional with \\(2 \\le \\dim V \\le \\dim W\\). Show that \\(\\{T \\in \\mathcal{L}(V, W) : T \\text{ is not injective}\\}\\) is not a subspace of \\(\\mathcal{L}(V, W)\\).',
      conceptIds: ['linear-map', 'rank-nullity'],
      estimatedMinutes: 11,
    },
    {
      id: 'axler-3.C.2',
      label: '3.C.2',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V, W)\\). Prove that \\(T\\) is injective if and only if \\(\\dim \\operatorname{null} T = 0\\).',
      conceptIds: ['rank-nullity'],
      estimatedMinutes: 10,
    },
  ],
};

const CH_5: AxlerChapter = {
  id: 'ch-5',
  number: '5',
  title: 'EIGENVALUES & EIGENVECTORS',
  concept: 'Invariant subspaces, eigenvalues, eigenvectors',
  heroVizId: 'EigenvalueDemo',
  exercises: [
    {
      id: 'axler-5.A.3',
      label: '5.A.3',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V)\\) and \\(\\dim V = n\\). Prove that \\(T\\) has at most \\(n\\) distinct eigenvalues.',
      conceptIds: ['eigenvalue'],
      estimatedMinutes: 9,
    },
    {
      id: 'axler-5.B.4',
      label: '5.B.4',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V)\\) is invertible. Prove that \\(\\lambda\\) is an eigenvalue of \\(T\\) if and only if \\(\\frac{1}{\\lambda}\\) is an eigenvalue of \\(T^{-1}\\).',
      conceptIds: ['eigenvalue', 'invariant-subspace'],
      estimatedMinutes: 10,
    },
    {
      id: 'axler-5.C.3',
      label: '5.C.3',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V)\\) and \\(U\\) is a subspace of \\(V\\) invariant under \\(T\\). Prove that \\(U\\) is invariant under \\(p(T)\\) for every polynomial \\(p\\).',
      conceptIds: ['invariant-subspace'],
      estimatedMinutes: 11,
    },
  ],
};

const CH_6: AxlerChapter = {
  id: 'ch-6',
  number: '6',
  title: 'INNER PRODUCT SPACES',
  concept: 'Inner products, orthogonality, Gram-Schmidt',
  heroVizId: 'GramSchmidtDemo',
  exercises: [
    {
      id: 'axler-6.A.6',
      label: '6.A.6',
      prompt:
        'Suppose \\(u, v \\in V\\). Prove that \\(\\langle u, v \\rangle = 0\\) if and only if \\(\\lVert u \\rVert \\le \\lVert u + av \\rVert\\) for all \\(a \\in \\mathbf{F}\\).',
      conceptIds: ['inner-product', 'orthogonality'],
      estimatedMinutes: 11,
    },
    {
      id: 'axler-6.B.3',
      label: '6.B.3',
      prompt:
        'Suppose \\(e_1, \\ldots, e_m\\) is an orthonormal list in \\(V\\) and \\(v \\in V\\). Prove that \\(\\lVert v \\rVert^2 = \\lvert \\langle v, e_1 \\rangle \\rvert^2 + \\cdots + \\lvert \\langle v, e_m \\rangle \\rvert^2\\) iff \\(v \\in \\operatorname{span}(e_1, \\ldots, e_m)\\).',
      conceptIds: ['orthogonality', 'gram-schmidt'],
      estimatedMinutes: 12,
    },
    {
      id: 'axler-6.C.4',
      label: '6.C.4',
      prompt:
        'Suppose \\(U\\) is a subspace of a finite-dimensional \\(V\\). Prove that \\((U^{\\perp})^{\\perp} = U\\).',
      conceptIds: ['orthogonality'],
      estimatedMinutes: 10,
    },
  ],
};

const CH_7: AxlerChapter = {
  id: 'ch-7',
  number: '7',
  title: 'OPERATORS ON IP SPACES',
  concept: 'Adjoints, spectral theorem, SVD',
  heroVizId: 'SpectralTheoremDemo',
  exercises: [
    {
      id: 'axler-7.A.4',
      label: '7.A.4',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V)\\) and \\(U\\) is a subspace of \\(V\\) invariant under \\(T\\). Prove that \\(U^{\\perp}\\) is invariant under \\(T^{*}\\).',
      conceptIds: ['adjoint'],
      estimatedMinutes: 11,
    },
    {
      id: 'axler-7.B.6',
      label: '7.B.6',
      prompt:
        'Prove that a normal operator on a complex inner product space is self-adjoint if and only if all of its eigenvalues are real.',
      conceptIds: ['spectral-theorem'],
      estimatedMinutes: 12,
    },
    {
      id: 'axler-7.E.3',
      label: '7.E.3',
      prompt:
        'Suppose \\(T \\in \\mathcal{L}(V)\\). Prove that the singular values of \\(T\\) equal the eigenvalues of \\(\\sqrt{T^{*}T}\\), each repeated according to multiplicity.',
      conceptIds: ['svd', 'spectral-theorem'],
      estimatedMinutes: 13,
    },
  ],
};

export const calibrationProtocol: readonly CalibrationStep[] = [
  {
    id: 'step-1',
    order: 1,
    title: 'SPEED-PASS · AXLER CH 1-3',
    rationale:
      'Vector spaces, finite-dim, linear maps. Do the exercises only — no reading. 90-min timebox per chapter. Tag each CLEAN / HOLD / FAIL.',
    chapters: [CH_1, CH_2, CH_3],
    timeboxMinutes: 90,
  },
  {
    id: 'step-2',
    order: 2,
    title: 'SPEED-PASS · AXLER CH 5-7',
    rationale:
      'Eigenvalues, inner products, operators + spectral theorem. Same protocol, same tagging. This is where Phase 1 priority gets decided.',
    chapters: [CH_5, CH_6, CH_7],
    timeboxMinutes: 90,
  },
  {
    id: 'step-3',
    order: 3,
    title: 'REPRODUCE · N&C BOX 2.2',
    rationale:
      'Reproduce the Spectral Decomposition Theorem (Nielsen & Chuang Box 2.2) from memory on paper. No peeking. Binary outcome.',
    binaryPrompt:
      'Reproduce the statement and proof sketch of the Spectral Decomposition Theorem from memory. Did the reproduction hold up against the source?',
    timeboxMinutes: 30,
  },
  {
    id: 'step-4',
    order: 4,
    title: 'COLD-SOLVE · QC201 TOPIC',
    rationale:
      'Pick one exercise from QC201 syllabus topics (density matrix, tensor product, Bloch sphere) and solve it cold — no references.',
    binaryPrompt:
      'Solve one QC201-syllabus exercise cold (density matrix / tensor product / Bloch sphere). Did the cold solve land?',
    timeboxMinutes: 30,
  },
];

/** Flat list of every exercise-bearing chapter across steps 1-2. */
export const calibrationChapters: readonly AxlerChapter[] = calibrationProtocol
  .flatMap((s) => s.chapters ?? [])
  .slice();

/** Look up a chapter by id. */
export function findChapter(chapterId: string): AxlerChapter | undefined {
  return calibrationChapters.find((c) => c.id === chapterId);
}

/** Total exercise count across all calibration chapters. */
export const totalCalibrationExercises = calibrationChapters.reduce(
  (n, c) => n + c.exercises.length,
  0,
);
