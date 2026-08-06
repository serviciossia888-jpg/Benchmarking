export type AlgorithmType = 'sicp_1_9' | 'sicp_1_10' | 'sicp_1_11' | 'sicp_1_12' | 'sicp_1_13' | 'clrs_2_3_1' | 'clrs_2_3_2' | 'clrs_2_3_4';

export interface MetricsTracker {
  recursiveCalls: number;
  comparisons: number;
  swapsAndMutations: number;
  maxStackDepth: number;
  currentStackDepth: number;
  heapAllocationsCount: number;
  heapBytesAllocated: number;
}

export interface IterationResult {
  runIndex: number;
  latencyNs: number;
  latencyMs: number;
  metrics: MetricsTracker;
}

export interface StatisticalSummary {
  meanMs: number;
  medianMs: number;
  stdDevMs: number;
  p90Ms: number;
  p99Ms: number;
  minMs: number;
  maxMs: number;
  throughputOpsPerSec: number;
}

export interface BenchmarkResult {
  algorithmId: string;
  algorithmName: string;
  variantName: string; // e.g. "Recursive O(a)" vs "Iterative O(1)"
  category: 'SICP' | 'CLRS';
  inputSize: number;
  warmupIterations: number;
  totalRuns: number;
  iterations: IterationResult[];
  summary: StatisticalSummary;
  avgMetrics: MetricsTracker;
  timestamp: string;
}

export interface AlgorithmVariant {
  id: string;
  name: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
  mojoCodeSnippet: string;
  isRecursive: boolean;
}

export interface AlgorithmDefinition {
  id: AlgorithmType;
  title: string;
  section: string;
  source: string;
  objective: string;
  variants: AlgorithmVariant[];
  defaultInputSizes: number[];
}

export interface TheoreticalSection {
  id: string;
  title: string;
  bookSection: string;
  objective: string;
  items: TheoreticalItem[];
}

export interface TheoreticalItem {
  id: string;
  title: string;
  type: 'comparative_analysis' | 'theoretical_analysis' | 'algorithm_spec' | 'mathematical_proof';
  objective: string;
  details?: string;
  codeSnippets?: { language: string; code: string; label: string }[];
  processes?: Array<{
    name: string;
    language: string;
    code: string;
    trace: string;
    spaceComplexity: string;
    description: string;
  }>;
  formula?: string;
  proof?: {
    baseCase: string;
    inductiveStep: string;
    conclusion: string;
  };
  pseudocode?: string[];
}
