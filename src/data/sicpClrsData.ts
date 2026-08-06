import { AlgorithmDefinition, TheoreticalSection } from '../types/benchmark';

export const ALGORITHM_DEFINITIONS: AlgorithmDefinition[] = [
  {
    id: 'sicp_1_9',
    title: 'Ejercicio 1.9: Suma mediante inc y dec',
    section: 'SICP 1.2 - Procedures & Processes',
    source: 'SICP Capítulo 1',
    objective: 'Distinguir entre proceso recursivo (pila lineal O(a)) y proceso iterativo (espacio constante O(1)).',
    defaultInputSizes: [10, 100, 1000, 5000, 10000],
    variants: [
      {
        id: 'sicp_1_9_recursive',
        name: 'Proceso 1: Recursivo',
        description: 'Expansión diferida en la pila. Se acumulan llamadas `inc` pendientes.',
        timeComplexity: 'O(a)',
        spaceComplexity: 'O(a) en Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn add_recursive(a: Int, b: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_call()
    metrics.record_comparison()
    if a == 0:
        return b
    metrics.record_swap() # Stack frame allocation
    return 1 + add_recursive(a - 1, b, metrics)`
      },
      {
        id: 'sicp_1_9_iterative',
        name: 'Proceso 2: Iterativo (Tail-Recursive)',
        description: 'Evoluciona de forma plana, actualiza acumuladores a y b en estado constante.',
        timeComplexity: 'O(a)',
        spaceComplexity: 'O(1) en Stack Depth',
        isRecursive: false,
        mojoCodeSnippet: `fn add_iterative(a: Int, b: Int, inout metrics: MetricsTracker) -> Int:
    var curr_a = a
    var curr_b = b
    while curr_a > 0:
        metrics.record_comparison()
        metrics.record_swap()
        curr_a -= 1
        curr_b += 1
    metrics.record_comparison()
    return curr_b`
      }
    ]
  },
  {
    id: 'sicp_1_10',
    title: 'Ejercicio 1.10: Función de Ackermann',
    section: 'SICP 1.2 - Ackermann Function',
    source: 'SICP Capítulo 1',
    objective: 'Estudiar crecimiento hiper-exponencial y profundidad de pila no primitivamente recursiva.',
    defaultInputSizes: [1, 2, 3],
    variants: [
      {
        id: 'sicp_1_10_ackermann',
        name: 'Ackermann A(x, y)',
        description: 'Función de crecimiento extremo con llamadas recursivas anidadas profundas A(x-1, A(x, y-1)).',
        timeComplexity: 'Super-exponencial',
        spaceComplexity: 'O(A(x,y)) Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn ackermann(x: Int, y: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_call()
    metrics.record_comparison()
    if y == 0:
        return 0
    metrics.record_comparison()
    if x == 0:
        return 2 * y
    metrics.record_comparison()
    if y == 1:
        return 2
    
    # Anidación profunda
    var inner_res = ackermann(x, y - 1, metrics)
    return ackermann(x - 1, inner_res, metrics)`
      }
    ]
  },
  {
    id: 'sicp_1_11',
    title: 'Ejercicio 1.11: Función por Partes f(n)',
    section: 'SICP 1.2 - Partwise Defined Function',
    source: 'SICP Capítulo 1',
    objective: 'Comparar computación por árbol recursivo O(3^n) vs iterativo con acumuladores O(n).',
    defaultInputSizes: [5, 10, 15, 20, 25],
    variants: [
      {
        id: 'sicp_1_11_recursive',
        name: 'Versión Recursiva Tree-like',
        description: 'Árbol de llamadas de 3 ramas f(n-1) + 2f(n-2) + 3f(n-3). Redundancia masiva.',
        timeComplexity: 'O(3^n)',
        spaceComplexity: 'O(n) Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn f_recursive(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_call()
    metrics.record_comparison()
    if n < 3:
        return n
    return f_recursive(n - 1, metrics) + 2 * f_recursive(n - 2, metrics) + 3 * f_recursive(n - 3, metrics)`
      },
      {
        id: 'sicp_1_11_iterative',
        name: 'Versión Iterativa (State Machine)',
        description: 'Mantiene las últimas 3 variables de estado (a, b, c) iterando n-2 veces.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) Stack Depth',
        isRecursive: false,
        mojoCodeSnippet: `fn f_iterative(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_comparison()
    if n < 3:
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
    return a`
      }
    ]
  },
  {
    id: 'sicp_1_12',
    title: 'Ejercicio 1.12: Triángulo de Pascal',
    section: 'SICP 1.2 - Pascal Triangle Recursive',
    source: 'SICP Capítulo 1',
    objective: 'Evaluación recursiva sobre coordenadas de fila (r) y columna (c).',
    defaultInputSizes: [5, 10, 15, 20],
    variants: [
      {
        id: 'sicp_1_12_pascal',
        name: 'Pascal Tree (c, r)',
        description: 'Suma de los dos coeficientes directamente superiores (c-1, r-1) y (c, r-1).',
        timeComplexity: 'O(2^r)',
        spaceComplexity: 'O(r) Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn pascal(c: Int, r: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_call()
    metrics.record_comparison()
    if c == 0 or c == r:
        return 1
    return pascal(c - 1, r - 1, metrics) + pascal(c, r - 1, metrics)`
      }
    ]
  },
  {
    id: 'sicp_1_13',
    title: 'Ejercicio 1.13: Fibonacci & Razón Áurea (phi)',
    section: 'SICP 1.2 - Fibonacci & Golden Ratio',
    source: 'SICP Capítulo 1',
    objective: 'Demostrar y medir el crecimiento O(phi^n) vs cálculo en tiempo constante float/iterativo.',
    defaultInputSizes: [10, 20, 30, 35],
    variants: [
      {
        id: 'sicp_1_13_recursive',
        name: 'Fibonacci Tree Recursivo',
        description: 'Doble llamada recursiva f(n-1) + f(n-2) con tasa de crecimiento equivalente a phi^n.',
        timeComplexity: 'O(phi^n)',
        spaceComplexity: 'O(n) Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn fib_recursive(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_call()
    metrics.record_comparison()
    if n <= 1:
        return n
    return fib_recursive(n - 1, metrics) + fib_recursive(n - 2, metrics)`
      },
      {
        id: 'sicp_1_13_iterative',
        name: 'Fibonacci Iterativo O(n)',
        description: 'Desplazamiento de registros en 2 acumuladores sin asignaciones de pila.',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(1) Stack Depth',
        isRecursive: false,
        mojoCodeSnippet: `fn fib_iterative(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_comparison()
    if n <= 1:
        return n
    var a = 0
    var b = 1
    for _ in range(2, n + 1):
        metrics.record_comparison()
        metrics.record_swap()
        var temp = a + b
        a = b
        b = temp
    return b`
      },
      {
        id: 'sicp_1_13_phi_closed',
        name: 'Fórmula Cerrada Binet (phi^n / sqrt(5))',
        description: 'Cálculo analítico O(1) usando la razón áurea phi = (1 + sqrt(5)) / 2 en SIMD/Float64.',
        timeComplexity: 'O(1)',
        spaceComplexity: 'O(1) Stack Depth',
        isRecursive: false,
        mojoCodeSnippet: `fn fib_closed_form(n: Int, inout metrics: MetricsTracker) -> Int:
    metrics.record_swap()
    var phi = (1.0 + 2.23606797749979) / 2.0 # phi = (1 + sqrt(5))/2
    var psi = (1.0 - 2.23606797749979) / 2.0
    var val = (pow(phi, n) - pow(psi, n)) / 2.23606797749979
    return Int(round(val))`
      }
    ]
  },
  {
    id: 'clrs_2_3_1',
    title: 'Problema 2.3-1: Merge Sort Tradicional',
    section: 'CLRS 2.3 - Divide and Conquer',
    source: 'CLRS Capítulo 2',
    objective: 'Evaluar Merge Sort clásico dividiendo subarreglos y combinándolos.',
    defaultInputSizes: [8, 64, 512, 4096, 16384],
    variants: [
      {
        id: 'clrs_2_3_1_merge',
        name: 'Merge Sort Estándar',
        description: 'División recursiva en mitades y combinación balanceada Theta(n log n).',
        timeComplexity: 'Theta(n log n)',
        spaceComplexity: 'O(n) Heap / O(log n) Stack',
        isRecursive: true,
        mojoCodeSnippet: `fn merge_sort(inout arr: List[Int], p: Int, r: Int, inout metrics: MetricsTracker):
    metrics.record_call()
    metrics.record_comparison()
    if p < r:
        var q = (p + r) // 2
        merge_sort(arr, p, q, metrics)
        merge_sort(arr, q + 1, r, metrics)
        merge(arr, p, q, r, metrics)`
      }
    ]
  },
  {
    id: 'clrs_2_3_2',
    title: 'Problema 2.3-2: Merge Sort Sin Centinelas',
    section: 'CLRS 2.3 - Sentinel-Free Merge',
    source: 'CLRS Capítulo 2',
    objective: 'Sustituir centinelas inf con verificación explicita de límites i > n1 o j > n2 en Theta(n).',
    defaultInputSizes: [8, 64, 512, 4096, 16384],
    variants: [
      {
        id: 'clrs_2_3_2_no_sentinels',
        name: 'Merge Sin Centinelas (CLRS 2.3-2)',
        description: 'Copia directa deteniéndose cuando L o R se agotan, evitando desbordamientos.',
        timeComplexity: 'Theta(n)',
        spaceComplexity: 'O(n) Dynamic Allocations',
        isRecursive: true,
        mojoCodeSnippet: `fn merge_no_sentinels(inout arr: List[Int], p: Int, q: Int, r: Int, inout metrics: MetricsTracker):
    var n1 = q - p + 1
    var n2 = r - q
    var L = List[Int](capacity=n1)
    var R = List[Int](capacity=n2)
    metrics.record_allocation(n1 + n2)
    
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
        metrics.record_swap()`
      }
    ]
  },
  {
    id: 'clrs_2_3_4',
    title: 'Problema 2.3-4: Insertion Sort Recursivo',
    section: 'CLRS 2.3 - Recursive Insertion Sort',
    source: 'CLRS Capítulo 2',
    objective: 'Probar ecuación de recurrencia T(n) = T(n-1) + Theta(n) resultando en Theta(n^2).',
    defaultInputSizes: [8, 64, 256, 512, 1024],
    variants: [
      {
        id: 'clrs_2_3_4_insertion_rec',
        name: 'Insertion Sort Recursivo',
        description: 'Ordena recursivamente los primeros n-1 elementos e inserta el último elemento en posición.',
        timeComplexity: 'Theta(n^2)',
        spaceComplexity: 'O(n) Stack Depth',
        isRecursive: true,
        mojoCodeSnippet: `fn insertion_sort_rec(inout arr: List[Int], n: Int, inout metrics: MetricsTracker):
    metrics.record_call()
    metrics.record_comparison()
    if n <= 1:
        return
        
    insertion_sort_rec(arr, n - 1, metrics)
    
    var last = arr[n - 1]
    var j = n - 2
    while j >= 0 and arr[j] > last:
        metrics.record_comparison()
        metrics.record_swap()
        arr[j + 1] = arr[j]
        j -= 1
    metrics.record_comparison()
    arr[j + 1] = last`
      }
    ]
  }
];

export const THEORETICAL_SECTIONS: TheoreticalSection[] = [
  {
    id: 'sec-1',
    title: '1. Ejercicios SICP 1.9 al 1.13 (Análisis y Ejemplos Prácticos)',
    bookSection: 'Sección 1.2: Procedures and the Processes They Generate',
    objective: 'Enseñar a distinguir entre procesos recursivos e iterativos, así como órdenes de crecimiento (O).',
    items: [
      {
        id: 'Ejercicio 1.9',
        title: 'Análisis Comparativo de Suma (+ a b)',
        type: 'comparative_analysis',
        objective: 'Analizar dos formas de implementar la suma utilizando inc y dec.',
        processes: [
          {
            name: 'Proceso 1 (Recursivo)',
            language: 'Scheme / Mojo',
            code: '(define (+ a b)\n  (if (= a 0)\n      b\n      (inc (+ (dec a) b))))',
            trace: '(+ 4 5) -> (inc (+ 3 5)) -> (inc (inc (+ 2 5))) ... -> (inc (inc (inc (inc 5)))) -> 9',
            spaceComplexity: 'O(a) Stack Space',
            description: 'Se expande de forma diferida en la pila. La memoria consumida es directamente proporcional al parámetro a.'
          },
          {
            name: 'Proceso 2 (Iterativo)',
            language: 'Scheme / Mojo',
            code: '(define (+ a b)\n  (if (= a 0)\n      b\n      (+ (dec a) (inc b))))',
            trace: '(+ 4 5) -> (+ 3 6) -> (+ 2 7) -> (+ 1 8) -> (+ 0 9) -> 9',
            spaceComplexity: 'O(1) Stack Space',
            description: 'Evoluciona de forma plana sin operaciones pendientes acumuladas, ejecutándose en espacio constante.'
          }
        ]
      },
      {
        id: 'Ejercicio 1.10',
        title: 'Función de Ackermann',
        type: 'theoretical_analysis',
        objective: 'Estudiar una función que crece a un ritmo hiper-exponencial no primitivamente recursivo.',
        details: 'Demuestra cómo la anidación recursiva (ack x y) pasa de duplicar (2y), a potencias de 2 (2^y) y a torres de potencias (2^2^...^2). Cada llamada anidada consume un stack frame nativo.'
      },
      {
        id: 'Ejercicio 1.11',
        title: 'Función f(n) definida por partes',
        type: 'comparative_analysis',
        objective: 'Procedimiento recursivo O(2^n) vs iterativo O(n) para f(n) = f(n-1) + 2f(n-2) + 3f(n-3).',
        processes: [
          {
            name: 'Versión Recursiva',
            language: 'Scheme / Mojo',
            code: 'f(n) = n si n < 3, sino f(n-1) + 2f(n-2) + 3f(n-3)',
            trace: 'f(4) -> f(3) + 2f(2) + 3f(1) -> (f(2) + 2f(1) + 3f(0)) + 2(2) + 3(1) = 11',
            spaceComplexity: 'O(n) Stack Space / O(3^n) Time',
            description: 'Arbolamiento de subproblemas redundantes desproporcionado.'
          },
          {
            name: 'Versión Iterativa',
            language: 'Scheme / Mojo',
            code: 'Mantiene las 3 variables anteriores: a <- a + 2b + 3c, b <- a, c <- b',
            trace: 'Paso 0: (a=2, b=1, c=0) -> Paso 1: (a=4, b=2, c=1) -> Paso 2: (a=11, b=4, c=2)',
            spaceComplexity: 'O(1) Space / O(n) Time',
            description: 'Máquina de estados finitos que calcula f(n) secuencialmente en tiempo lineal.'
          }
        ]
      },
      {
        id: 'Ejercicio 1.12',
        title: 'Triángulo de Pascal',
        type: 'algorithm_spec',
        objective: 'Implementación recursiva sobre las coordenadas del triángulo (c, r).',
        details: 'Cada número es la suma de los dos elementos situados sobre él: pascal(c, r) = pascal(c-1, r-1) + pascal(c, r-1).'
      },
      {
        id: 'Ejercicio 1.13',
        title: 'Demostración de Fibonacci y la Razón Áurea',
        type: 'mathematical_proof',
        objective: 'Demostración inductiva de Fib_n ≈ (phi^n) / sqrt(5).',
        formula: 'Fib_n es el entero más cercano a (phi^n) / sqrt(5), donde phi = (1 + sqrt(5)) / 2',
        proof: {
          baseCase: 'Para n=0: Fib_0 = 0, (phi^0 - psi^0)/sqrt(5) = 0. Para n=1: Fib_1 = 1, (phi - psi)/sqrt(5) = 1.',
          inductiveStep: 'Se asume cierto para k y k-1. Para k+1: Fib_{k+1} = Fib_k + Fib_{k-1}. Dado que phi^2 = phi + 1 y psi^2 = psi + 1, se concluye Fib_{k+1} = (phi^{k+1} - psi^{k+1})/sqrt(5).',
          conclusion: 'Explica cuantitativamente por qué el árbol recursivo de Fibonacci crece a una tasa exponencial de O(phi^n).'
        }
      }
    ]
  },
  {
    id: 'sec-2',
    title: '2. Problemas de Algoritmos de Ordenamiento (CLRS 2.3)',
    bookSection: 'Capítulo 2: Getting Started (Section 2.3)',
    objective: 'Análisis de divide y vencerás, Merge Sort sin centinelas e inducción de recurrencias.',
    items: [
      {
        id: 'Problema 2.3-1',
        title: 'Merge Sort en A = [3, 41, 52, 26, 38, 57, 9, 49]',
        type: 'algorithm_spec',
        objective: 'Ilustración del proceso de división y mezcla.',
        details: 'Arreglos individuales -> Pares [3,41],[26,52],[38,57],[9,49] -> Subarreglos [3,26,41,52],[9,38,49,57] -> [3, 9, 26, 38, 41, 49, 52, 57].'
      },
      {
        id: 'Problema 2.3-2',
        title: 'Merge Sort sin Valores Centinela',
        type: 'algorithm_spec',
        objective: 'Reescritura de MERGE que se detiene cuando L o R se copian completamente.',
        pseudocode: [
          "MERGE(A, p, q, r)",
          "1. n1 = q - p + 1",
          "2. n2 = r - q",
          "3. crear nuevos arreglos L[1..n1] y R[1..n2]",
          "4. copiar subarreglos A[p..q] a L y A[q+1..r] a R",
          "5. i = 1, j = 1",
          "6. para k = p a r:",
          "7.     si i > n1 -> A[k] = R[j]; j++",
          "8.     sino si j > n2 -> A[k] = L[i]; i++",
          "9.     sino si L[i] <= R[j] -> A[k] = L[i]; i++",
          "10.    sino -> A[k] = R[j]; j++"
        ]
      },
      {
        id: 'Problema 2.3-3',
        title: 'Demostración por Inducción: T(n) = n lg(n)',
        type: 'mathematical_proof',
        objective: 'Probar T(n) = 2T(n/2) + n cuando n = 2^k.',
        proof: {
          baseCase: 'Para k=1 (n=2): T(2) = 2 * lg(2) = 2.',
          inductiveStep: 'Asumiendo T(2^k) = 2^k * k, probamos para k+1 (n = 2^(k+1)): T(2^(k+1)) = 2*T(2^k) + 2^(k+1) = 2*(2^k * k) + 2^(k+1) = 2^(k+1)*(k+1).',
          conclusion: 'Como lg(2^(k+1)) = k+1, la solución exacta a la recurrencia es T(n) = n lg(n).'
        }
      },
      {
        id: 'Problema 2.3-4',
        title: 'Insertion Sort Recursivo',
        type: 'theoretical_analysis',
        objective: 'Ecuación de recurrencia y peor caso Theta(n^2).',
        details: 'Ecuación: T(n) = Theta(1) si n <= 1, T(n) = T(n-1) + Theta(n) si n > 1. La resolución por sumatoria sum_{i=1}^n i produce Theta(n^2).'
      }
    ]
  }
];
