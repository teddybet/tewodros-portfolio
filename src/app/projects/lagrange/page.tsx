"use client";

import { useEffect, useMemo, useState } from "react";
import { compile } from "mathjs";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type FunctionKey = "sin" | "exp" | "runge" | "custom";

type Node = {
  x: number;
  y: number;
};

function evaluateBuiltInFunction(
  type: Exclude<FunctionKey, "custom">,
  x: number,
) {
  if (type === "sin") return Math.sin(x);
  if (type === "exp") return Math.exp(x);

  return 1 / (1 + 25 * x * x);
}

function lagrangeBasisValue(
  x: number,
  basisIndex: number,
  nodes: Node[],
) {
  let basis = 1;

  for (let j = 0; j < nodes.length; j++) {
    if (j !== basisIndex) {
      basis *=
        (x - nodes[j].x) /
        (nodes[basisIndex].x - nodes[j].x);
    }
  }

  return basis;
}

function lagrangeValue(x: number, nodes: Node[]) {
  let result = 0;

  for (let i = 0; i < nodes.length; i++) {
    result +=
      nodes[i].y *
      lagrangeBasisValue(x, i, nodes);
  }

  return result;
}

function multiplyByLinear(
  coefficients: number[],
  constant: number,
) {
  const result = new Array(
    coefficients.length + 1,
  ).fill(0);

  for (let i = 0; i < coefficients.length; i++) {
    result[i] += coefficients[i] * constant;
    result[i + 1] += coefficients[i];
  }

  return result;
}

function getPolynomialCoefficients(nodes: Node[]) {
  if (nodes.length === 0) return [];

  const result = new Array(nodes.length).fill(0);

  for (let i = 0; i < nodes.length; i++) {
    let basisCoefficients = [1];
    let denominator = 1;

    for (let j = 0; j < nodes.length; j++) {
      if (i === j) continue;

      basisCoefficients = multiplyByLinear(
        basisCoefficients,
        -nodes[j].x,
      );

      denominator *=
        nodes[i].x - nodes[j].x;
    }

    const scale = nodes[i].y / denominator;

    for (
      let k = 0;
      k < basisCoefficients.length;
      k++
    ) {
      result[k] +=
        basisCoefficients[k] * scale;
    }
  }

  return result;
}

function formatNumber(value: number) {
  const cleaned =
    Math.abs(value) < 1e-10 ? 0 : value;

  const abs = Math.abs(cleaned);

  if (
    abs !== 0 &&
    (abs >= 10000 || abs < 0.0001)
  ) {
    return cleaned.toExponential(4);
  }

  return Number(cleaned.toFixed(6)).toString();
}

function formatPolynomial(coefficients: number[]) {
  if (coefficients.length === 0) {
    return "Undefined";
  }

  const terms: string[] = [];

  for (
    let power = coefficients.length - 1;
    power >= 0;
    power--
  ) {
    let coefficient = coefficients[power];

    if (Math.abs(coefficient) < 1e-9) {
      continue;
    }

    const isNegative = coefficient < 0;

    coefficient = Math.abs(coefficient);

    let variablePart = "";

    if (power === 1) {
      variablePart = "x";
    } else if (power > 1) {
      variablePart = `x^${power}`;
    }

    let coefficientPart = "";

    if (
      power === 0 ||
      Math.abs(coefficient - 1) > 1e-9
    ) {
      coefficientPart =
        formatNumber(coefficient);
    }

    const term =
      power === 0
        ? coefficientPart
        : `${coefficientPart}${variablePart}`;

    if (terms.length === 0) {
      terms.push(
        isNegative ? `-${term}` : term,
      );
    } else {
      terms.push(
        isNegative
          ? ` - ${term}`
          : ` + ${term}`,
      );
    }
  }

  return terms.length > 0
    ? terms.join("")
    : "0";
}

export default function LagrangePage() {
  const [selectedFunction, setSelectedFunction] =
    useState<FunctionKey>("sin");

  const [customFunction, setCustomFunction] =
    useState("sin(x) + 0.2*x^2");

  const [customFunctionError, setCustomFunctionError] =
    useState("");

  const [a, setA] = useState(-5);
  const [b, setB] = useState(5);
  const [degree, setDegree] = useState(4);

  const [showFunction, setShowFunction] =
    useState(true);

  const [showPolynomial, setShowPolynomial] =
    useState(true);

  const [showPoints, setShowPoints] =
    useState(true);

  const [showBasis, setShowBasis] =
    useState(false);

  const [selectedBasis, setSelectedBasis] =
    useState(0);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const validInterval =
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    a < b;

  const compiledCustomFunction = useMemo(() => {
    if (selectedFunction !== "custom") {
      return null;
    }

    try {
      const expression = compile(customFunction);

      const testValue = expression.evaluate({
        x: 0,
      });

      if (
        typeof testValue !== "number" ||
        !Number.isFinite(testValue)
      ) {
        return null;
      }

      return expression;
    } catch {
      return null;
    }
  }, [customFunction, selectedFunction]);

  useEffect(() => {
    if (selectedFunction !== "custom") {
      setCustomFunctionError("");
      return;
    }

    if (!customFunction.trim()) {
      setCustomFunctionError(
        "Enter a mathematical expression.",
      );
      return;
    }

    try {
      const expression = compile(customFunction);

      const testPoints = [-1, 0, 1];

      for (const x of testPoints) {
        const value = expression.evaluate({ x });

        if (
          typeof value !== "number" ||
          !Number.isFinite(value)
        ) {
          throw new Error();
        }
      }

      setCustomFunctionError("");
    } catch {
      setCustomFunctionError(
        "Invalid function. Try an expression such as sin(x), cos(x), x^2, or exp(-x^2).",
      );
    }
  }, [customFunction, selectedFunction]);

  function evaluateSelectedFunction(x: number) {
    if (selectedFunction !== "custom") {
      return evaluateBuiltInFunction(
        selectedFunction,
        x,
      );
    }

    if (!compiledCustomFunction) {
      return NaN;
    }

    try {
      const value =
        compiledCustomFunction.evaluate({ x });

      return typeof value === "number"
        ? value
        : NaN;
    } catch {
      return NaN;
    }
  }

  const customFunctionValid =
    selectedFunction !== "custom" ||
    (compiledCustomFunction !== null &&
      customFunctionError === "");

  const canCalculate =
    validInterval &&
    customFunctionValid;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setDegree((currentDegree) => {
        if (currentDegree >= 10) {
          setIsPlaying(false);
          return 10;
        }

        const nextDegree =
          currentDegree + 1;

        setSelectedBasis((currentBasis) =>
          Math.min(
            currentBasis,
            nextDegree,
          ),
        );

        return nextDegree;
      });
    }, 900);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const nodes = useMemo(() => {
    if (!canCalculate) return [];

    const result: Node[] = [];
    const step = (b - a) / degree;

    for (let i = 0; i <= degree; i++) {
      const x = a + i * step;
      const y = evaluateSelectedFunction(x);

      if (!Number.isFinite(y)) {
        return [];
      }

      result.push({
        x,
        y,
      });
    }

    return result;
  }, [
    a,
    b,
    degree,
    selectedFunction,
    customFunction,
    canCalculate,
  ]);

  const chartData = useMemo(() => {
    if (
      !canCalculate ||
      nodes.length === 0
    ) {
      return [];
    }

    const points = 400;
    const result = [];

    for (let i = 0; i <= points; i++) {
      const x =
        a + ((b - a) * i) / points;

      const actual =
        evaluateSelectedFunction(x);

      if (!Number.isFinite(actual)) {
        continue;
      }

      const interpolated =
        lagrangeValue(x, nodes);

      const error =
        Math.abs(
          actual - interpolated,
        );

      const basis =
        lagrangeBasisValue(
          x,
          selectedBasis,
          nodes,
        );

      result.push({
        x,
        actual,
        interpolated,
        error,
        basis,
      });
    }

    return result;
  }, [
    a,
    b,
    nodes,
    selectedFunction,
    customFunction,
    selectedBasis,
    canCalculate,
  ]);

  const maxErrorPoint = useMemo(() => {
    if (chartData.length === 0) {
      return null;
    }

    return chartData.reduce(
      (largest, point) =>
        point.error >
        largest.error
          ? point
          : largest,
    );
  }, [chartData]);

  const maxError =
    maxErrorPoint?.error ?? 0;

  const polynomialCoefficients =
    useMemo(
      () =>
        getPolynomialCoefficients(nodes),
      [nodes],
    );

  const polynomialFormula =
    useMemo(
      () =>
        formatPolynomial(
          polynomialCoefficients,
        ),
      [polynomialCoefficients],
    );

  function handleDegreeChange(
    newDegree: number,
  ) {
    setDegree(newDegree);

    if (selectedBasis > newDegree) {
      setSelectedBasis(newDegree);
    }
  }

  function handlePlayAnimation() {
    if (!canCalculate) return;

    setDegree(1);
    setSelectedBasis(0);
    setIsPlaying(true);
  }

  function handleReset() {
    setIsPlaying(false);

    setSelectedFunction("sin");
    setCustomFunction(
      "sin(x) + 0.2*x^2",
    );

    setA(-5);
    setB(5);
    setDegree(4);

    setShowFunction(true);
    setShowPolynomial(true);
    setShowPoints(true);
    setShowBasis(false);

    setSelectedBasis(0);
  }

  return (
    <main className="min-h-screen bg-black px-5 py-12 text-white xl:px-8">
      <div className="mx-auto max-w-[1800px]">
        {/* Back to portfolio */}
        <a
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-white"
        >
          ← Back to Portfolio
        </a>

        {/* Project heading */}
        <div className="mb-10">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
            Interactive Numerical Analysis
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Lagrange Interpolation Explorer
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">
            A browser-based implementation adapted from my original Maple
            Lagrange Interpolation Explorer, rebuilt in React and TypeScript so
            visitors can explore interpolation, basis functions, error
            behavior, and custom mathematical functions directly in the
            browser without requiring Maple.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)_360px]">
          {/* LEFT COLUMN */}
          <aside>
            <label className="mb-3 block text-sm font-medium text-zinc-300">
              Target Function
            </label>

            <select
              value={selectedFunction}
              onChange={(event) =>
                setSelectedFunction(
                  event.target.value as FunctionKey,
                )
              }
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-blue-400"
            >
              <option value="sin">
                sin(x)
              </option>

              <option value="exp">
                exp(x)
              </option>

              <option value="runge">
                1 / (1 + 25x²)
              </option>

              <option value="custom">
                Custom Function
              </option>
            </select>

            {selectedFunction === "custom" && (
              <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                <label
                  htmlFor="custom-function"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Enter f(x)
                </label>

                <input
                  id="custom-function"
                  type="text"
                  value={customFunction}
                  onChange={(event) =>
                    setCustomFunction(
                      event.target.value,
                    )
                  }
                  placeholder="e.g. sin(x) + x^2"
                  className={`mt-3 w-full rounded-lg border bg-zinc-950 px-4 py-3 font-mono text-sm text-white outline-none ${
                    customFunctionError
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-zinc-800 focus:border-blue-400"
                  }`}
                />

                {customFunctionError ? (
                  <p className="mt-3 text-xs leading-5 text-red-400">
                    {customFunctionError}
                  </p>
                ) : (
                  <p className="mt-3 text-xs leading-5 text-zinc-500">
                    Examples: sin(x), cos(x), x^2, exp(-x^2), sqrt(x + 5)
                  </p>
                )}
              </div>
            )}

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-3 block text-sm text-zinc-300">
                  Interval Start
                </label>

                <input
                  type="number"
                  value={a}
                  onChange={(event) =>
                    setA(
                      Number(
                        event.target.value,
                      ),
                    )
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-zinc-300">
                  Interval End
                </label>

                <input
                  type="number"
                  value={b}
                  onChange={(event) =>
                    setB(
                      Number(
                        event.target.value,
                      ),
                    )
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 outline-none focus:border-blue-400"
                />
              </div>
            </div>

            {!validInterval && (
              <p className="mt-3 text-sm text-red-400">
                Start must be smaller than end.
              </p>
            )}

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm text-zinc-300">
                  Polynomial Degree
                </p>

                <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1 text-sm text-blue-400">
                  n = {degree}
                </span>
              </div>

              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={degree}
                onChange={(event) =>
                  handleDegreeChange(
                    Number(
                      event.target.value,
                    ),
                  )
                }
                className="w-full accent-blue-500"
              />

              <div className="mt-2 flex justify-between text-xs text-zinc-600">
                <span>1</span>
                <span>10</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                onClick={handlePlayAnimation}
                disabled={
                  isPlaying ||
                  !canCalculate
                }
                className="rounded-lg bg-blue-500 px-4 py-3 text-sm font-medium transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPlaying
                  ? "Playing..."
                  : "▶ Play Animation"}
              </button>

              <button
                onClick={handleReset}
                className="rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-300 hover:border-zinc-700 hover:text-white"
              >
                Reset Defaults
              </button>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-sm font-medium text-zinc-300">
                Display Options
              </p>

              <div className="space-y-3">
                {[
                  {
                    label: "Show f(x)",
                    value: showFunction,
                    set: setShowFunction,
                  },
                  {
                    label: "Show Pₙ(x)",
                    value: showPolynomial,
                    set: setShowPolynomial,
                  },
                  {
                    label: "Show Points",
                    value: showPoints,
                    set: setShowPoints,
                  },
                  {
                    label: "Show Basis",
                    value: showBasis,
                    set: setShowBasis,
                  },
                ].map((item) => (
                  <label
                    key={item.label}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-900 bg-zinc-950/60 px-4 py-3"
                  >
                    <span className="text-sm text-zinc-300">
                      {item.label}
                    </span>

                    <input
                      type="checkbox"
                      checked={item.value}
                      onChange={(event) =>
                        item.set(
                          event.target.checked,
                        )
                      }
                      className="h-4 w-4 accent-blue-500"
                    />
                  </label>
                ))}
              </div>
            </div>

            {showBasis && (
              <div className="mt-6 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
                <label className="text-sm text-zinc-300">
                  Lagrange Basis Function
                </label>

                <select
                  value={selectedBasis}
                  onChange={(event) =>
                    setSelectedBasis(
                      Number(
                        event.target.value,
                      ),
                    )
                  }
                  className="mt-3 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3"
                >
                  {Array.from(
                    {
                      length:
                        degree + 1,
                    },
                    (_, index) => (
                      <option
                        key={index}
                        value={index}
                      >
                        L{index}(x)
                      </option>
                    ),
                  )}
                </select>
              </div>
            )}

            <div className="mt-8 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-5">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    canCalculate
                      ? "bg-emerald-400"
                      : "bg-red-400"
                  }`}
                />

                <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                  Status
                </p>
              </div>

              <p className="mt-4 text-sm leading-6 text-zinc-300">
                {canCalculate
                  ? `Ready · ${degree + 1} equally spaced interpolation nodes`
                  : selectedFunction ===
                      "custom" &&
                    !customFunctionValid
                    ? "Enter a valid custom function"
                    : "Invalid interpolation interval"}
              </p>

              <div className="mt-5 border-t border-zinc-900 pt-5">
                <p className="text-sm text-zinc-500">
                  Maximum absolute error
                </p>

                <p className="mt-1 text-2xl font-semibold">
                  {canCalculate &&
                  chartData.length > 0
                    ? maxError.toExponential(4)
                    : "—"}
                </p>

                {maxErrorPoint && (
                  <p className="mt-2 text-xs text-zinc-600">
                    Near x ={" "}
                    {maxErrorPoint.x.toFixed(4)}
                  </p>
                )}
              </div>
            </div>
          </aside>

          {/* CENTER COLUMN */}
          <section className="space-y-6">
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                Live Visualization
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                f(x) vs. Pₙ(x)
              </h2>

              <div className="mt-6 h-[460px]">
                {canCalculate &&
                chartData.length > 0 ? (
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <LineChart
                      data={chartData}
                    >
                      <CartesianGrid
                        stroke="#27272a"
                        strokeDasharray="3 3"
                      />

                      <XAxis
                        dataKey="x"
                        type="number"
                        domain={[a, b]}
                        stroke="#71717a"
                        tickFormatter={(value) =>
                          Number(
                            value,
                          ).toFixed(1)
                        }
                      />

                      <YAxis
                        stroke="#71717a"
                        width={70}
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            "#09090b",
                          border:
                            "1px solid #27272a",
                          borderRadius:
                            "8px",
                        }}
                      />

                      <Legend />

                      {showFunction && (
                        <Line
                          type="linear"
                          dataKey="actual"
                          name="f(x)"
                          stroke="#60a5fa"
                          strokeWidth={2.5}
                          dot={false}
                          isAnimationActive={false}
                        />
                      )}

                      {showPolynomial && (
                        <Line
                          type="linear"
                          dataKey="interpolated"
                          name="Pₙ(x)"
                          stroke="#f59e0b"
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive={false}
                        />
                      )}

                      {showBasis && (
                        <Line
                          type="linear"
                          dataKey="basis"
                          name={`L${selectedBasis}(x)`}
                          stroke="#34d399"
                          strokeWidth={2}
                          dot={false}
                          strokeDasharray="6 4"
                          isAnimationActive={false}
                        />
                      )}

                      {showPoints &&
                        nodes.map(
                          (
                            node,
                            index,
                          ) => (
                            <ReferenceDot
                              key={index}
                              x={node.x}
                              y={node.y}
                              r={4}
                              fill="#ffffff"
                              stroke="#18181b"
                            />
                          ),
                        )}
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center px-6 text-center text-sm text-zinc-500">
                    {selectedFunction ===
                      "custom"
                      ? "Enter a valid custom function to display the interpolation."
                      : "Enter a valid interval."}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                Error Analysis
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                |f(x) − Pₙ(x)|
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Absolute interpolation error across the selected interval.
              </p>

              <div className="mt-6 h-[360px]">
                {canCalculate &&
                chartData.length > 0 ? (
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <LineChart
                      data={chartData}
                    >
                      <CartesianGrid
                        stroke="#27272a"
                        strokeDasharray="3 3"
                      />

                      <XAxis
                        dataKey="x"
                        type="number"
                        domain={[a, b]}
                        stroke="#71717a"
                        tickFormatter={(value) =>
                          Number(
                            value,
                          ).toFixed(1)
                        }
                      />

                      <YAxis
                        stroke="#71717a"
                        width={85}
                        tickFormatter={(value) =>
                          Number(
                            value,
                          ).toExponential(1)
                        }
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            "#09090b",
                          border:
                            "1px solid #27272a",
                          borderRadius:
                            "8px",
                        }}
                      />

                      <Line
                        type="linear"
                        dataKey="error"
                        name="Absolute Error"
                        stroke="#a78bfa"
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />

                      {maxErrorPoint && (
                        <ReferenceDot
                          x={maxErrorPoint.x}
                          y={maxErrorPoint.error}
                          r={5}
                          fill="#ffffff"
                          stroke="#a78bfa"
                          strokeWidth={2}
                        />
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                    Error analysis unavailable.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN */}
          <aside className="space-y-5">
            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                Interpolating Polynomial
              </p>

              <h2 className="mt-2 text-2xl font-semibold">
                P{degree}(x)
              </h2>

              {selectedFunction === "custom" && (
                <div className="mt-5 rounded-lg border border-zinc-900 bg-black/50 px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.16em] text-zinc-600">
                    Target Function
                  </p>

                  <p className="mt-2 break-words font-mono text-sm text-blue-400">
                    f(x) ={" "}
                    {customFunction || "—"}
                  </p>
                </div>
              )}

              <div className="mt-6 rounded-xl border border-zinc-800 bg-black p-5">
                <p className="break-words font-mono text-sm leading-7 text-amber-300">
                  {canCalculate &&
                  nodes.length > 0
                    ? `P${degree}(x) = ${polynomialFormula}`
                    : "Polynomial unavailable"}
                </p>
              </div>

              <p className="mt-6 text-sm font-medium text-zinc-300">
                Lagrange form
              </p>

              <p className="mt-3 font-mono text-sm leading-7 text-zinc-500">
                Pₙ(x) = Σ yᵢ Lᵢ(x)
              </p>

              <p className="mt-2 font-mono text-sm leading-7 text-zinc-500">
                Lᵢ(x) = Π (x − xⱼ) / (xᵢ − xⱼ), j ≠ i
              </p>

              <div className="mt-6 border-t border-zinc-900 pt-5">
                <p className="text-sm leading-6 text-zinc-500">
                  The polynomial is recalculated automatically whenever the
                  target function, interval, or degree changes.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6">
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                💡 What to Try
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-6 text-zinc-400">
                <li>
                  • Increase the polynomial degree.
                </li>

                <li>
                  • Try a different target function.
                </li>

                <li>
                  • Select Custom Function and enter your own expression.
                </li>

                <li>
                  • Try{" "}
                  <span className="font-mono text-zinc-300">
                    cos(x) + x/3
                  </span>
                  .
                </li>

                <li>
                  • Try{" "}
                  <span className="font-mono text-zinc-300">
                    exp(-x^2)
                  </span>
                  .
                </li>

                <li>
                  • Enable “Show Basis” to explore Lᵢ(x).
                </li>

                <li>
                  • Use the animation to observe convergence and error behavior.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}