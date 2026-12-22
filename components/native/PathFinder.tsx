"use client";

// The home tool: pick the symptom you are seeing, and the matching repair
// path row appears in place — path name, when to use it, typical duration,
// status chip, source link and the date it was checked. Pure local filtering
// of the paths dataset the page already publishes (contract: symptom-paths /
// dataset-query, source "paths"); nothing leaves the browser.
//
// Words come from lib/ui-strings.ts via props; option labels are the three
// symptom phrases, and each option's value is derived from the dataset row
// itself so a copy edit can never desynchronize the matching.

import { useCallback, useState } from "react";
import { capabilityById, capabilityRunners } from "@/lib/capabilities";
import type { Dataset, DatasetRow } from "@/lib/capability-runtime";
import { formatMessage, type UiStrings } from "@/lib/ui-strings";

type ToolState = "idle" | "working" | "success" | "empty" | "error";

type Props = {
  dataset: Dataset;
  t: UiStrings;
  /** Extra classes for the section itself (e.g. the full-bleed hero band). */
  className?: string;
};

const CONTRACT_ID = "symptom-paths";

export default function PathFinder({ dataset, t, className }: Props) {
  const [state, setState] = useState<ToolState>("idle");
  const [symptom, setSymptom] = useState("");
  const [matched, setMatched] = useState<DatasetRow[] | null>(null);
  const [required, setRequired] = useState(false);

  const run = useCallback(
    async (symptom: string) => {
      // An empty needle is a valid query: dataset-query with no symptom
      // matches every published row, so the action always reaches a
      // terminal state (success or error), never back to idle.
      setState("working");
      const contract = capabilityById(CONTRACT_ID);
      const runner = capabilityRunners[CONTRACT_ID];
      try {
        const result = await runner(
          { symptom },
          { params: contract?.params ?? {}, dataset },
        );
        if (result.status === "success" && result.table && result.table.rows.length) {
          setMatched(result.table.rows);
          setState("success");
        } else if (result.status === "empty") {
          // Nothing matched: the contract's empty state lists every path.
          setMatched(dataset.rows);
          setState("empty");
        } else {
          setMatched(null);
          setState("error");
        }
      } catch {
        setMatched(null);
        setState("error");
      }
    },
    [dataset],
  );

  const hint = dataset.lastCheckedAt ? formatMessage(t.toolHint, { date: dataset.lastCheckedAt }) : "";
  // Option labels are the three symptom phrases; the value is the row's own
  // "when to use" text, so the filter always matches exactly that row.
  const optionLabels = [t.toolOption1Label, t.toolOption2Label, t.toolOption3Label];

  return (
    <section
      id="path-finder"
      className={className ? `ss-tool ${className}` : "ss-tool"}
      data-capability={CONTRACT_ID}
      data-operation="dataset-query"
      data-state={state}
      aria-label={t.toolRegionLabel}
    >
      <label className="ss-tool-label" htmlFor="symptom">
        {t.toolFieldLabel}
      </label>
      <select
        id="symptom"
        name="symptom"
        data-tool-input="symptom"
        value={symptom}
        onChange={(e) => {
          setSymptom(e.target.value);
          void run(e.target.value);
        }}
      >
        <option value="">{t.toolFieldPlaceholder}</option>
        {dataset.rows.map((row, i) => (
          <option key={row.recordKey ?? i} value={row.cells[1]}>
            {optionLabels[i] ?? row.cells[1]}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="btn btn-primary tool-run"
        data-jtbd-action="dataset-query"
        aria-busy={state === "working"}
        onClick={() => {
          setRequired(!symptom);
          void run(symptom);
        }}
      >
        {state === "working" ? t.toolWorkingLabel : t.toolRunLabel}
      </button>
      {required ? (
        <p className="ss-hint" data-hint="symptom-required" role="status">
          {t.toolRequiredHint}
        </p>
      ) : null}
      {hint ? <p className="ss-hint">{hint}</p> : null}
      <div
        aria-live="polite"
        data-tool-output=""
        data-state={matched && matched.length && state !== "working" ? "success" : "idle"}
      >
        {state === "error" ? (
          <p className="ss-hint" role="status">
            {t.toolDataError}
          </p>
        ) : null}
        {state === "empty" ? (
          <p className="ss-hint" role="status">
            {t.toolNoMatch}
          </p>
        ) : null}
        {matched && matched.length ? (
          <>
            <p className="ss-hint">{t.toolResultTitle}</p>
            {matched.map((row, i) => (
              <div className={`path-row${state === "working" ? "" : " shown"}`} key={row.recordKey ?? i}>
                <span className="pr-name">{row.cells[0]}</span>
                <div className="pr-meta">
                  <span>
                    {t.toolDurationLabel} {row.cells[2]}
                  </span>
                  <span className="chip">{row.cells[3]}</span>
                </div>
                <div className="pr-meta">
                  <span>
                    {t.toolWhenLabel} {row.cells[1]}
                  </span>
                  {row.sourceUrl ? (
                    <span>
                      {t.toolSourcePrefix}：
                      <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {t.toolSourceLinkText}
                      </a>
                    </span>
                  ) : null}
                  {row.observedAt ? (
                    <span>
                      {t.toolCheckedPrefix} {row.observedAt}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </>
        ) : null}
      </div>
    </section>
  );
}
