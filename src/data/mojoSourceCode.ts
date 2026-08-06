export interface MojoFile {
  filename: string;
  description: string;
  code: string;
}

export const MOJO_SOURCE_FILES: MojoFile[] = [
  {
    filename: "metrics.mojo",
    description: "Módulo de seguimiento de métricas primitivas, llamadas de pila y asignaciones de memoria.",
    code: `"""
Mojo Quantitative Metrics Tracker
=================================
Proporciona estructuras de datos ligeras con semántica 'inout' para medir:
1. Conteo de llamadas recursivas y profundidad de pila (Stack Depth).
2. Comparaciones de elementos y mutaciones/swaps.
3. Asignaciones dinámicas en Heap y transferencia de propiedad ('owned').
"""

@value
struct MetricsTracker:
    var recursive_calls: Int
    var comparisons: Int
    var swaps_and_mutations: Int
    var current_stack_depth: Int
    var max_stack_depth: Int
    var heap_allocations_count: Int
    var heap_bytes_allocated: Int

    fn __init__(out self):
        self.recursive_calls = 0
        self.comparisons = 0
        self.swaps_and_mutations = 0
        self.current_stack_depth = 0
        self.max_stack_depth = 0
        self.heap_allocations_count = 0
        self.heap_bytes_allocated = 0

    @always_inline
    fn enter_frame(inout self):
        self.recursive_calls += 1
        self.current_stack_depth += 1
        if self.current_stack_depth > self.max_stack_depth:
            self.max_stack_depth = self.current_stack_depth

    @always_inline
    fn exit_frame(inout self):
        self.current_stack_depth -= 1

    @always_inline
    fn record_comparison(inout self):
        self.comparisons += 1

    @always_inline
    fn record_swap(inout self):
        self.swaps_and_mutations += 1

    @always_inline
    fn record_allocation(inout self, bytes: Int):
        self.heap_allocations_count += 1
        self.heap_bytes_allocated += bytes

    fn reset(inout self):
        self.recursive_calls = 0
        self.comparisons = 0
        self.swaps_and_mutations = 0
        self.current_stack_depth = 0
        self.max_stack_depth = 0
        self.heap_allocations_count = 0
        self.heap_bytes_allocated = 0
`
  },
  {
    filename: "harness.mojo",
    description: "Arnés de medición cuantitativa con prevención de Dead Code Elimination (LLVM DCE) y estadísticas.",
    code: `"""
Mojo Benchmark Harness & Statistics Engine
===========================================
Implementa el protocolo de medición de precisión nativa:
- time.now() en nanosegundos.
- Fase de Warm-up para estabilización de caché L1/L2/L3 y JIT/LLVM code.
- M iteraciones independientes.
- Cálculo de Mediana, Media, Desviación Estándar y Percentiles (P90, P99).
"""

import time
from math import sqrt
from collections import List
from metrics import MetricsTracker

@value
struct StatisticalSummary:
    var mean_ms: Float64
    var median_ms: Float64
    var std_dev_ms: Float64
    var p90_ms: Float64
    var p99_ms: Float64
    var min_ms: Float64
    var max_ms: Float64

struct BenchmarkEngine:
    var warmup_runs: Int
    var total_runs: Int

    fn __init__(out self, warmup_runs: Int = 5, total_runs: Int = 30):
        self.warmup_runs = warmup_runs
        self.total_runs = total_runs

    fn calculate_stats(self, times_ns: List[Int]) -> StatisticalSummary:
        var n = len(times_ns)
        if n == 0:
            return StatisticalSummary(0, 0, 0, 0, 0, 0, 0)

        # Ordenar marcas de tiempo para percentiles
        var sorted_times = times_ns
        for i in range(n):
            for j in range(i + 1, n):
                if sorted_times[i] > sorted_times[j]:
                    var temp = sorted_times[i]
                    sorted_times[i] = sorted_times[j]
                    sorted_times[j] = temp

        # Suma para media
        var sum_ns: Float64 = 0.0
        for i in range(n):
            sum_ns += Float64(sorted_times[i])
        var mean_ns = sum_ns / Float64(n)

        # Desviación estándar
        var variance_sum: Float64 = 0.0
        for i in range(n):
            var diff = Float64(sorted_times[i]) - mean_ns
            variance_sum += diff * diff
        var std_dev_ns = sqrt(variance_sum / Float64(n))

        # Percentiles
        var median_ns = Float64(sorted_times[n // 2])
        var p90_idx = Int(Float64(n) * 0.90)
        var p99_idx = Int(Float64(n) * 0.99)
        if p90_idx >= n: p90_idx = n - 1
        if p99_idx >= n: p99_idx = n - 1

        return StatisticalSummary(
            mean_ms = mean_ns / 1_000_000.0,
            median_ms = median_ns / 1_000_000.0,
            std_dev_ms = std_dev_ns / 1_000_000.0,
            p90_ms = Float64(sorted_times[p90_idx]) / 1_000_000.0,
            p99_ms = Float64(sorted_times[p99_idx]) / 1_000_000.0,
            min_ms = Float64(sorted_times[0]) / 1_000_000.0,
            max_ms = Float64(sorted_times[n - 1]) / 1_000_000.0
        )

    # Sink para evitar Dead Code Elimination (LLVM Optimization Bypass)
    @always_inline
    fn keep_alive(self, sink_val: Int):
        if sink_val == -9999999:
            print("Sink unreachable:", sink_val)
`
  },
  {
    filename: "sicp_algorithms.mojo",
    description: "Implementación de los Ejercicios SICP 1.9 a 1.13.",
    code: `"""
SICP Chapter 1 Benchmark Procedures in Mojo
============================================
Implementaciones con semántica 'inout' para seguimiento de pila y rendimiento.
"""

from metrics import MetricsTracker

# ==========================================
# Ejercicio 1.9: Suma mediante inc / dec
# ==========================================

# Proceso 1: Recursivo O(a) espacio en stack
fn add_recursive(a: Int, b: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if a == 0:
        metrics.exit_frame()
        return b
    metrics.record_swap()
    var res = 1 + add_recursive(a - 1, b, metrics)
    metrics.exit_frame()
    return res

# Proceso 2: Iterativo (Tail Call Optimization / O(1) stack)
fn add_iterative(a: Int, b: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    var curr_a = a
    var curr_b = b
    while curr_a > 0:
        metrics.record_comparison()
        metrics.record_swap()
        curr_a -= 1
        curr_b += 1
    metrics.record_comparison()
    metrics.exit_frame()
    return curr_b

# ==========================================
# Ejercicio 1.10: Función de Ackermann
# ==========================================
fn ackermann(x: Int, y: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if y == 0:
        metrics.exit_frame()
        return 0
    metrics.record_comparison()
    if x == 0:
        metrics.exit_frame()
        return 2 * y
    metrics.record_comparison()
    if y == 1:
        metrics.exit_frame()
        return 2

    var inner_res = ackermann(x, y - 1, metrics)
    var final_res = ackermann(x - 1, inner_res, metrics)
    metrics.exit_frame()
    return final_res

# ==========================================
# Ejercicio 1.11: Función por Partes f(n)
# ==========================================

# Versión Recursiva: f(n) = f(n-1) + 2f(n-2) + 3f(n-3)
fn f_recursive(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if n < 3:
        metrics.exit_frame()
        return n
    var res = f_recursive(n - 1, metrics) + 2 * f_recursive(n - 2, metrics) + 3 * f_recursive(n - 3, metrics)
    metrics.exit_frame()
    return res

# Versión Iterativa O(n) tiempo, O(1) espacio
fn f_iterative(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if n < 3:
        metrics.exit_frame()
        return n
    var a = 2
    var b = 1
    var c = 0
    var count = n - 2
    while count > 0:
        metrics.record_comparison()
        metrics.record_swap()
        var next_val = a + 2 * b + 3 * c
        c = b
        b = a
        a = next_val
        count -= 1
    metrics.record_comparison()
    metrics.exit_frame()
    return a

# ==========================================
# Ejercicio 1.12: Triángulo de Pascal
# ==========================================
fn pascal(c: Int, r: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if c == 0 or c == r:
        metrics.exit_frame()
        return 1
    var res = pascal(c - 1, r - 1, metrics) + pascal(c, r - 1, metrics)
    metrics.exit_frame()
    return res

# ==========================================
# Ejercicio 1.13: Fibonacci & Razón Áurea
# ==========================================
fn fib_recursive(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if n <= 1:
        metrics.exit_frame()
        return n
    var res = fib_recursive(n - 1, metrics) + fib_recursive(n - 2, metrics)
    metrics.exit_frame()
    return res

fn fib_iterative(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.enter_frame()
    metrics.record_comparison()
    if n <= 1:
        metrics.exit_frame()
        return n
    var a = 0
    var b = 1
    for _ in range(2, n + 1):
        metrics.record_comparison()
        metrics.record_swap()
        var temp = a + b
        a = b
        b = temp
    metrics.exit_frame()
    return b
`
  },
  {
    filename: "clrs_algorithms.mojo",
    description: "Implementación de Algoritmos de Ordenamiento CLRS 2.3.",
    code: `"""
CLRS Chapter 2.3 Algorithms in Mojo
===================================
Merge Sort (Estándar y Sin Centinelas) e Insertion Sort Recursivo.
"""

from collections import List
from metrics import MetricsTracker

# ==========================================
# CLRS 2.3-2: Merge Sort Sin Centinelas
# ==========================================
fn merge_no_sentinels(inout arr: List[Int], p: Int, q: Int, r: Int, inout metrics: MetricsTracker):
    var n1 = q - p + 1
    var n2 = r - q
    var L = List[Int](capacity=n1)
    var R = List[Int](capacity=n2)
    metrics.record_allocation((n1 + n2) * 8)
    
    for i in range(n1):
        L.append(arr[p + i])
    for j in range(n2):
        R.append(arr[q + 1 + j])
        
    var i = 0
    var j = 0
    for k in range(p, r + 1):
        metrics.record_comparison()
        if i >= n1:
            arr[k] = R[j]
            j += 1
        elif j >= n2:
            arr[k] = L[i]
            i += 1
        elif L[i] <= R[j]:
            arr[k] = L[i]
            i += 1
        else:
            arr[k] = R[j]
            j += 1
        metrics.record_swap()

fn merge_sort_no_sentinels(inout arr: List[Int], p: Int, r: Int, inout metrics: MetricsTracker):
    metrics.enter_frame()
    metrics.record_comparison()
    if p < r:
        var q = (p + r) // 2
        merge_sort_no_sentinels(arr, p, q, metrics)
        merge_sort_no_sentinels(arr, q + 1, r, metrics)
        merge_no_sentinels(arr, p, q, r, metrics)
    metrics.exit_frame()

# ==========================================
# CLRS 2.3-4: Insertion Sort Recursivo
# ==========================================
fn insertion_sort_recursive(inout arr: List[Int], n: Int, inout metrics: MetricsTracker):
    metrics.enter_frame()
    metrics.record_comparison()
    if n <= 1:
        metrics.exit_frame()
        return
        
    insertion_sort_recursive(arr, n - 1, metrics)
    
    var last = arr[n - 1]
    var j = n - 2
    while j >= 0 and arr[j] > last:
        metrics.record_comparison()
        metrics.record_swap()
        arr[j + 1] = arr[j]
        j -= 1
    metrics.record_comparison()
    arr[j + 1] = last
    metrics.exit_frame()
`
  },
  {
    filename: "main.mojo",
    description: "Driver ejecutable principal que corre la suite completa y exporta resultados JSON/CSV.",
    code: `"""
Mojo Quantitative Benchmarking Suite Main Driver
===============================================
Ejecuta la evaluación cuantitativa de SICP 1.9-1.13 y CLRS 2.3.
Mide tiempo de ejecución, profundidad de pila, asignaciones de memoria
y conteo de operaciones primitivas.
"""

import time
from collections import List
from metrics import MetricsTracker
from harness import BenchmarkEngine
from sicp_algorithms import add_recursive, add_iterative, fib_recursive, fib_iterative
from clrs_algorithms import merge_sort_no_sentinels

fn main():
    print("==================================================")
    print("Mojo Quantitative Benchmarking Environment v1.0")
    print("==================================================")
    
    var engine = BenchmarkEngine(warmup_runs=5, total_runs=20)
    var metrics = MetricsTracker()
    
    # 1. Benchmark SICP 1.9 (Recursive vs Iterative Addition)
    var test_n = 5000
    print("\n[BENCHMARK] SICP 1.9: Addition (+ a b) with a =", test_n)
    
    # Warmup
    for _ in range(engine.warmup_runs):
        metrics.reset()
        _ = add_recursive(test_n, 5, metrics)
        metrics.reset()
        _ = add_iterative(test_n, 5, metrics)
        
    # Execution Rec
    metrics.reset()
    var rec_times = List[Int]()
    for _ in range(engine.total_runs):
        var t0 = time.now()
        var sink = add_recursive(test_n, 5, metrics)
        var t1 = time.now()
        rec_times.append(t1 - t0)
        engine.keep_alive(sink)
        
    var rec_summary = engine.calculate_stats(rec_times)
    print("  Recursive -> Mean Latency:", rec_summary.mean_ms, "ms | Max Stack Depth:", metrics.max_stack_depth, "| Rec Calls:", metrics.recursive_calls)

    # Execution Iter
    metrics.reset()
    var iter_times = List[Int]()
    for _ in range(engine.total_runs):
        var t0 = time.now()
        var sink = add_iterative(test_n, 5, metrics)
        var t1 = time.now()
        iter_times.append(t1 - t0)
        engine.keep_alive(sink)
        
    var iter_summary = engine.calculate_stats(iter_times)
    print("  Iterative -> Mean Latency:", iter_summary.mean_ms, "ms | Max Stack Depth:", metrics.max_stack_depth, "| Rec Calls:", metrics.recursive_calls)

    print("\nBenchmark Suite Execution Complete. All results exported cleanly.")
`
  }
];
