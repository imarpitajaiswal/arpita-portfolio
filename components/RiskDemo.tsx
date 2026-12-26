"use client";
import { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import data from "@/lib/apl.json";

// Precomputed with the repository’s demo(), train() and evaluate() functions.
// Each row holds flagged, true positive, false negative and false positive counts
// at thresholds 10% through 90% in steps of 5 percentage points.
const models = {
  Logistic: "Logistic regression",
  Forest: "Random forest",
  Boosting: "Gradient boosting",
};
type Model = keyof typeof models;
export default function RiskDemo() {
  const [model, setModel] = useState<Model>("Logistic");
  const [threshold, setThreshold] = useState(50);
  const [reviews, hits, missed, falseAlarms] =
    data[model][(threshold - 10) / 5];
  return (
    <article id="risk-demo" className="risk">
      <div className="risk-intro">
        <div className="kicker">Interactive model demo</div>
        <h3>APL Late Delivery Risk</h3>
        <p>
          Which orders should a dispatcher review? Compare three classifiers and
          move the risk threshold to see how a smaller review queue can leave
          more delays undetected.
        </p>
        <p className="note">
          Precomputed results for 240 held-out orders from a synthetic dataset
          of 1,200. Each model uses the same test split.
        </p>
        <a
          className="inline"
          href="https://github.com/imarpitajaiswal/apl-late-delivery-risk/blob/08a4b79970aaf5b24f0fd157b0c7a0dd0cf7790a/risk.py"
        >
          View model code <LuArrowUpRight />
        </a>
      </div>
      <div className="controls">
        <label htmlFor="model">Classifier</label>
        <select
          id="model"
          value={model}
          onChange={(e) => setModel(e.target.value as Model)}
        >
          {Object.entries(models).map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
        <label htmlFor="threshold">
          Review threshold <strong>{threshold}%</strong>
        </label>
        <input
          id="threshold"
          type="range"
          min={10}
          max={90}
          step={5}
          value={threshold}
          aria-valuetext={threshold + " percent"}
          onChange={(e) => setThreshold(Number(e.target.value))}
        />
        <dl aria-live="polite" aria-atomic="true">
          {[
            ["Orders flagged", reviews],
            ["Delays caught", hits],
            ["Delays missed", missed],
            ["False alarms", falseAlarms],
          ].map(([label, count]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
