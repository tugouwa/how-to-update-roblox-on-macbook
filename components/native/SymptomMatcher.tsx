"use client";

// The /update-manually/ symptom matcher: the visitor picks the symptom they
// see, and the page answers in place with the likely cause and the section
// to follow. Pure local matching — nothing leaves the browser (the privacy
// note under the result says so). The next-step lines carry their own
// markdown links ([text](href)), rendered by the shared Inline renderer, so
// every answer points straight at the section, page or path that does the
// work; the /updates/ link closes the loop by checking the result.

import { useState } from "react";
import { Inline } from "@/components/native/blocks";
import type { UiStrings } from "@/lib/ui-strings";

type ToolState = "idle" | "success";

export default function SymptomMatcher({ t }: { t: UiStrings }) {
  const [symptom, setSymptom] = useState("");
  const [state, setState] = useState<ToolState>("idle");
  const [cause, setCause] = useState(0);
  const [required, setRequired] = useState(false);

  const optionLabels = [
    t.matcherOption1Label,
    t.matcherOption2Label,
    t.matcherOption3Label,
    t.matcherOption4Label,
  ];
  const causeSentences = [t.matcherCause1, t.matcherCause2, t.matcherCause3, t.matcherCause4];
  const nextSentences = [t.matcherNext1, t.matcherNext2, t.matcherNext3, t.matcherNext4];

  const run = (value: string) => {
    const index = optionLabels.indexOf(value);
    setRequired(index < 0);
    if (index < 0) {
      setState("idle");
      return;
    }
    setCause(index);
    setState("success");
  };

  return (
    <section id="symptom-tool" className="ss-tool" data-state={state} aria-label={t.matcherRegionLabel}>
      <label className="ss-tool-label" htmlFor="um-symptom">
        {t.matcherFieldLabel}
      </label>
      <select
        id="um-symptom"
        name="symptom"
        data-tool-input="symptom"
        value={symptom}
        onChange={(e) => {
          setSymptom(e.target.value);
          run(e.target.value);
        }}
      >
        <option value="">{t.matcherFieldPlaceholder}</option>
        {optionLabels.map((label, i) => (
          <option key={i} value={label}>
            {label}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="btn btn-primary tool-run"
        onClick={() => run(symptom)}
      >
        {t.matcherRunLabel}
      </button>
      {required ? (
        <p className="ss-hint" data-hint="symptom-required" role="status">
          {t.matcherRequiredHint}
        </p>
      ) : null}
      <div aria-live="polite" data-tool-output="" data-state={state}>
        {state === "success" ? (
          <div className="path-row shown">
            <p className="ss-hint">{t.matcherResultTitle}</p>
            <p>
              <strong>{t.matcherCausePrefix}：</strong>
              {causeSentences[cause]}
            </p>
            <p>
              <strong>{t.matcherNextPrefix}：</strong>
              <Inline text={nextSentences[cause]} />
            </p>
            <p>
              <a href="/updates/">{t.matcherVerifyLinkText}</a>
            </p>
            <p className="ss-hint">{t.matcherPrivacyNote}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
