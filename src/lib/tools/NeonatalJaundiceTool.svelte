<script lang="ts">
  import BaseTool from '../BaseTool.svelte';
  import StepperInput from '../StepperInput.svelte';

  // Types
  interface Measurement {
    id: string;
    timestamp: string; // YYYY-MM-DDTHH:mm
    bilirubin: string; // µmol/L
  }

  interface JaundiceInput {
    dob: string; // YYYY-MM-DD
    tob: string; // HH:mm
    isTerm: boolean;
    pretermWeeks: number; // 23–37
    measurements: Measurement[];
  }

  interface EvaluatedPoint {
    id: string;
    index: number;
    ageHours: number;
    bilirubin: number;
    zone: 'below' | 'phototherapy' | 'exchange';
  }

  interface JaundiceOutput {
    hasValidResult: boolean;
    latestIndex: number;
    ageHours: number;
    latestBilirubin: number;
    phototherapyThreshold: number;
    exchangeThreshold: number;
    phototherapyDelta: number;
    exchangeDelta: number;
    zone: 'below' | 'phototherapy' | 'exchange';
    actionPlan: string[];
    points: EvaluatedPoint[];
  }

  const PRETERM_WEEKS = Array.from({ length: 15 }, (_, i) => 23 + i); // 23..37

  const defaultInput: JaundiceInput = {
    dob: '',
    tob: '',
    isTerm: true,
    pretermWeeks: 36,
    measurements: [{ id: 'm-1', timestamp: '', bilirubin: '' }],
  };

  const guidelineUrl = 'https://www.nice.org.uk/guidance/cg98';
  const guidelineLabel = 'NICE CG98: Jaundice in newborn babies under 28 days';

  const iconHtml = `
    <svg class="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
    </svg>
  `;

  /**
   * Build NICE CG98 piecewise-linear threshold points (straight ramp -> flat plateau)
   * - Term (>=38w): PT 100->350 at 96h; ET 100->450 at 42h
   * - Preterm (23-37w): PT 40->(GA*10 - 100) at 72h; ET 40->(GA*10) at 72h
   */
  function getThresholdCurves(isTerm: boolean, pretermWeeks: number) {
    if (isTerm) {
      return {
        pt: [
          { age: 0, value: 100 },
          { age: 96, value: 350 },
          { age: 168, value: 350 },
        ],
        et: [
          { age: 0, value: 100 },
          { age: 42, value: 450 },
          { age: 168, value: 450 },
        ],
      };
    }

    const ga = Math.min(37, Math.max(23, Math.round(pretermWeeks)));
    const etPlateau = ga * 10;
    const ptPlateau = etPlateau - 100;

    return {
      pt: [
        { age: 0, value: 40 },
        { age: 72, value: ptPlateau },
        { age: 168, value: ptPlateau },
      ],
      et: [
        { age: 0, value: 40 },
        { age: 72, value: etPlateau },
        { age: 168, value: etPlateau },
      ],
    };
  }

  // SVG chart coordinate system
  const CHART = {
    width: 600,
    height: 250,
    padLeft: 48,
    padRight: 20,
    padTop: 20,
    padBottom: 32,
    maxAge: 168,
    maxBili: 500,
  };

  function toX(ageHours: number): number {
    const clamped = Math.min(CHART.maxAge, Math.max(0, ageHours));
    const plotW = CHART.width - CHART.padLeft - CHART.padRight;
    return CHART.padLeft + (clamped / CHART.maxAge) * plotW;
  }

  function toY(bili: number): number {
    const clamped = Math.min(CHART.maxBili, Math.max(0, bili));
    const plotH = CHART.height - CHART.padTop - CHART.padBottom;
    return CHART.height - CHART.padBottom - (clamped / CHART.maxBili) * plotH;
  }

  function buildPolyline(points: ReadonlyArray<{ age: number; value: number }>): string {
    return points.map((p) => `${toX(p.age).toFixed(1)},${toY(p.value).toFixed(1)}`).join(' ');
  }

  function interpolateLine(
    points: ReadonlyArray<{ age: number; value: number }>,
    age: number
  ): number {
    if (age <= points[0].age) return points[0].value;
    if (age >= points[points.length - 1].age) return points[points.length - 1].value;

    let i = 0;
    while (i < points.length - 1 && points[i + 1].age <= age) {
      i++;
    }
    const p0 = points[i];
    const p1 = points[i + 1];
    const t = (age - p0.age) / (p1.age - p0.age);
    return p0.value + t * (p1.value - p0.value);
  }

  function interpolateThreshold(
    isTerm: boolean,
    pretermWeeks: number,
    age: number
  ): { phototherapy: number; exchange: number } {
    const curves = getThresholdCurves(isTerm, pretermWeeks);
    return {
      phototherapy: interpolateLine(curves.pt, age),
      exchange: interpolateLine(curves.et, age),
    };
  }

  function computeAgeHours(dob: string, tob: string, timestamp: string): number {
    if (!dob || !tob || !timestamp) return Number.NaN;
    const birth = new Date(`${dob}T${tob}:00`);
    const sample = new Date(timestamp);
    if (Number.isNaN(birth.getTime()) || Number.isNaN(sample.getTime())) return Number.NaN;
    return (sample.getTime() - birth.getTime()) / 3600000;
  }

  function formatLocalDatetime(d: Date): string {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  }

  function determineZone(
    bilirubin: number,
    thresholds: { phototherapy: number; exchange: number }
  ): 'below' | 'phototherapy' | 'exchange' {
    if (bilirubin >= thresholds.exchange) return 'exchange';
    if (bilirubin >= thresholds.phototherapy) return 'phototherapy';
    return 'below';
  }

  function buildActionPlan(
    zone: 'below' | 'phototherapy' | 'exchange',
    ageHours: number
  ): string[] {
    if (ageHours < 24 && zone === 'below') {
      return [
        'Visible jaundice at < 24 hours of age requires urgent clinical review',
        'Ensure adequate feeding and hydration',
        'Repeat serum bilirubin within 6 hours',
      ];
    }

    switch (zone) {
      case 'below':
        return [
          'Below phototherapy threshold — continue routine monitoring',
          'Ensure adequate feeding and hydration',
          ageHours >= 24
            ? 'Repeat bilirubin in 12–24 hours if clinically indicated'
            : 'Repeat bilirubin in 4–6 hours',
        ];
      case 'phototherapy':
        return [
          'Initiate phototherapy immediately',
          'Repeat serum bilirubin 4–6 hours after starting phototherapy',
          'Ensure adequate hydration and feeding support',
          'Investigate underlying cause (FBC, blood group, DAT/Coombs)',
        ];
      case 'exchange':
        return [
          'Urgent neonatal unit referral — prepare for exchange transfusion',
          'Start continuous multiple phototherapy immediately while awaiting transfer',
          'Ensure IV access, hydration, and send urgent blood group, DAT, and FBC',
        ];
    }
  }

  function validate(input: JaundiceInput): string[] {
    const errors: string[] = [];

    if (!input.dob) errors.push('Date of Birth is required');
    if (!input.tob) errors.push('Time of Birth is required');

    if (!input.isTerm && (input.pretermWeeks < 23 || input.pretermWeeks > 37)) {
      errors.push('Preterm gestation must be between 23 and 37 weeks');
    }

    if (input.measurements.length === 0) {
      errors.push('At least one bilirubin measurement is required');
      return errors;
    }

    input.measurements.forEach((m, i) => {
      const label = `Reading #${i + 1}`;
      if (!m.timestamp) {
        errors.push(`${label}: Sample date & time is required`);
      } else if (input.dob && input.tob) {
        const age = computeAgeHours(input.dob, input.tob, m.timestamp);
        if (Number.isNaN(age)) {
          errors.push(`${label}: Invalid sample date/time`);
        } else if (age < 0) {
          errors.push(`${label}: Sample date/time cannot be before birth`);
        }
      }

      const bili = Number(m.bilirubin);
      if (m.bilirubin === '' || Number.isNaN(bili) || bili <= 0) {
        errors.push(`${label}: Bilirubin must be greater than 0 µmol/L`);
      } else if (bili > 1000) {
        errors.push(`${label}: Bilirubin must be 1000 µmol/L or less`);
      }
    });

    return errors;
  }

  function compute(input: JaundiceInput): JaundiceOutput {
    const points: EvaluatedPoint[] = [];

    input.measurements.forEach((m, idx) => {
      const ageHours = computeAgeHours(input.dob, input.tob, m.timestamp);
      const bilirubin = Number(m.bilirubin);
      if (!Number.isNaN(ageHours) && ageHours >= 0 && !Number.isNaN(bilirubin) && bilirubin > 0) {
        const thresholds = interpolateThreshold(input.isTerm, input.pretermWeeks, ageHours);
        points.push({
          id: m.id,
          index: idx + 1,
          ageHours,
          bilirubin,
          zone: determineZone(bilirubin, thresholds),
        });
      }
    });

    if (points.length === 0) {
      return {
        hasValidResult: false,
        latestIndex: 0,
        ageHours: 0,
        latestBilirubin: 0,
        phototherapyThreshold: 0,
        exchangeThreshold: 0,
        phototherapyDelta: 0,
        exchangeDelta: 0,
        zone: 'below',
        actionPlan: [],
        points: [],
      };
    }

    const sorted = [...points].sort((a, b) => a.ageHours - b.ageHours);
    const latest = sorted[sorted.length - 1];
    const { phototherapy, exchange } = interpolateThreshold(
      input.isTerm,
      input.pretermWeeks,
      latest.ageHours
    );
    const zone = determineZone(latest.bilirubin, { phototherapy, exchange });

    return {
      hasValidResult: true,
      latestIndex: latest.index,
      ageHours: latest.ageHours,
      latestBilirubin: latest.bilirubin,
      phototherapyThreshold: phototherapy,
      exchangeThreshold: exchange,
      phototherapyDelta: latest.bilirubin - phototherapy,
      exchangeDelta: latest.bilirubin - exchange,
      zone,
      actionPlan: buildActionPlan(zone, latest.ageHours),
      points: sorted,
    };
  }

  function formatDelta(delta: number): string {
    const sign = delta >= 0 ? '+' : '';
    return `${sign}${delta.toFixed(0)} µmol/L`;
  }

  function getZoneBadge(zone: JaundiceOutput['zone']): { label: string; classes: string } {
    switch (zone) {
      case 'below':
        return { label: 'Below Phototherapy Threshold', classes: 'tone-success' };
      case 'phototherapy':
        return { label: 'Above Phototherapy Threshold', classes: 'tone-warning' };
      case 'exchange':
        return { label: 'Above Exchange Threshold', classes: 'tone-critical' };
    }
  }
</script>

<BaseTool
  toolId="neonatal-jaundice"
  title="Neonatal Jaundice"
  toneClass="tone-yellow"
  icon={iconHtml}
  {defaultInput}
  {compute}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
>
  {#snippet children(
    input: JaundiceInput,
    output: JaundiceOutput,
    errors: string[],
    setInput: (key: keyof JaundiceInput, value: unknown) => void
  )}
    {@const curves = getThresholdCurves(input.isTerm, input.pretermWeeks)}
    {@const gestationLabel = input.isTerm ? '≥38 wks' : `${input.pretermWeeks} wks`}

    <div class="flex flex-col gap-5">
      <p class="text-caption opacity-80">
        NICE CG98 treatment threshold nomogram &amp; action guidance
      </p>

      <!-- Native Date & Time of Birth -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="flex flex-col gap-1.5">
          <label for="jaundice-dob" class="font-medium text-body">Date of Birth</label>
          <input
            id="jaundice-dob"
            type="date"
            value={input.dob}
            oninput={(e) => setInput('dob', (e.currentTarget as HTMLInputElement).value)}
            class="input-base touch-target w-full"
          />
        </div>
        <div class="flex flex-col gap-1.5">
          <label for="jaundice-tob" class="font-medium text-body">Time of Birth</label>
          <input
            id="jaundice-tob"
            type="time"
            value={input.tob}
            oninput={(e) => setInput('tob', (e.currentTarget as HTMLInputElement).value)}
            class="input-base touch-target w-full"
          />
        </div>
      </div>

      <!-- Gestation Selector (Term >=38w or Preterm 23–37w) -->
      <fieldset class="flex flex-col gap-2">
        <legend class="font-medium text-body mb-1">Gestation at Birth</legend>
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            class="btn-base justify-center {input.isTerm
              ? 'accent-yellow font-semibold shadow-xs'
              : 'bg-white/70'}"
            aria-pressed={input.isTerm}
            onclick={() => setInput('isTerm', true)}
          >
            Term (≥ 38 wks)
          </button>
          <button
            type="button"
            class="btn-base justify-center {!input.isTerm
              ? 'accent-yellow font-semibold shadow-xs'
              : 'bg-white/70'}"
            aria-pressed={!input.isTerm}
            onclick={() => setInput('isTerm', false)}
          >
            Preterm (23–37 wks)
          </button>
        </div>

        {#if !input.isTerm}
          <div class="flex items-center justify-between gap-3 rounded-2xl bg-white/75 px-3.5 py-2.5 border border-black/5 mt-1">
            <label for="preterm-weeks" class="text-body font-medium">
              Completed Weeks
            </label>
            <select
              id="preterm-weeks"
              value={input.pretermWeeks}
              onchange={(e) =>
                setInput('pretermWeeks', Number((e.currentTarget as HTMLSelectElement).value))}
              class="input-base font-display font-semibold py-1.5 px-3"
            >
              {#each PRETERM_WEEKS as wk (wk)}
                <option value={wk}>{wk} weeks</option>
              {/each}
            </select>
          </div>
        {/if}
      </fieldset>

      <!-- Bilirubin Measurements -->
      <div class="flex flex-col gap-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="font-medium text-body">Bilirubin Measurements</span>
          <button
            type="button"
            onclick={() =>
              setInput('measurements', [
                ...input.measurements,
                { id: crypto.randomUUID(), timestamp: '', bilirubin: '' },
              ])}
            class="btn-base text-sm accent-yellow"
          >
            + Add Reading
          </button>
        </div>

        <div class="flex flex-col gap-3">
          {#each input.measurements as measurement, index (measurement.id)}
            <div class="rounded-2xl bg-white/75 p-3 border border-black/5 flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold uppercase tracking-wide opacity-70">
                  Reading #{index + 1}
                </span>
                <div class="flex items-center gap-1.5">
                  <button
                    type="button"
                    onclick={() =>
                      setInput(
                        'measurements',
                        input.measurements.map((m) =>
                          m.id === measurement.id
                            ? { ...m, timestamp: formatLocalDatetime(new Date()) }
                            : m
                        )
                      )}
                    class="text-xs px-2 py-1 rounded-lg bg-black/5 hover:bg-black/10 font-medium"
                  >
                    Now
                  </button>
                  {#if input.measurements.length > 1}
                    <button
                      type="button"
                      onclick={() =>
                        setInput(
                          'measurements',
                          input.measurements.filter((m) => m.id !== measurement.id)
                        )}
                      class="text-xs px-2 py-1 rounded-lg tone-warning font-medium"
                      aria-label="Remove reading #{index + 1}"
                    >
                      Remove
                    </button>
                  {/if}
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                <div class="flex flex-col gap-1">
                  <label for="ts-{measurement.id}" class="text-caption opacity-75">
                    Sample Date &amp; Time
                  </label>
                  <input
                    id="ts-{measurement.id}"
                    type="datetime-local"
                    value={measurement.timestamp}
                    oninput={(e) => {
                      const val = (e.currentTarget as HTMLInputElement).value;
                      setInput(
                        'measurements',
                        input.measurements.map((m) =>
                          m.id === measurement.id ? { ...m, timestamp: val } : m
                        )
                      );
                    }}
                    class="input-base w-full"
                  />
                </div>

                <div class="flex flex-col gap-1">
                  <label for="bili-{measurement.id}" class="text-caption opacity-75">
                    Bilirubin (µmol/L)
                  </label>
                  <StepperInput
                    id="bili-{measurement.id}"
                    size="sm"
                    ariaLabel="Bilirubin in micromoles per litre for reading {index + 1}"
                    allowDecimal={false}
                    value={measurement.bilirubin}
                    step={10}
                    min={10}
                    max={1000}
                    placeholder="e.g. 240"
                    onChange={(val) =>
                      setInput(
                        'measurements',
                        input.measurements.map((m) =>
                          m.id === measurement.id ? { ...m, bilirubin: val } : m
                        )
                      )}
                  />
                </div>
              </div>
            </div>
          {/each}
        </div>
      </div>

      <!-- Nomogram Chart (Linear Ramp -> Flat Plateau) -->
      <div class="rounded-2xl bg-white/90 p-3 border border-white shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
          <span class="text-xs font-semibold uppercase tracking-wide opacity-70">
            NICE CG98 Nomogram ({gestationLabel})
          </span>
          <div class="flex items-center gap-3 text-xs">
            <span class="flex items-center gap-1">
              <span class="inline-block w-3 h-0.5 bg-amber-600"></span> Phototherapy
            </span>
            <span class="flex items-center gap-1">
              <span class="inline-block w-3 h-0.5 bg-red-600"></span> Exchange
            </span>
          </div>
        </div>

        <svg
          viewBox="0 0 {CHART.width} {CHART.height}"
          class="w-full h-auto block"
          role="img"
          aria-label="NICE CG98 bilirubin threshold chart for {gestationLabel}"
        >
          <!-- Horizontal gridlines & Y-axis labels -->
          {#each [0, 100, 200, 300, 400, 500] as tickY (tickY)}
            <line
              x1={CHART.padLeft}
              y1={toY(tickY)}
              x2={CHART.width - CHART.padRight}
              y2={toY(tickY)}
              stroke="#e5e7eb"
              stroke-width="1"
            />
            <text
              x={CHART.padLeft - 6}
              y={toY(tickY) + 3}
              font-size="10"
              text-anchor="end"
              fill="#6b7280"
            >
              {tickY}
            </text>
          {/each}

          <!-- Vertical gridlines & X-axis labels -->
          {#each [0, 24, 48, 72, 96, 120, 144, 168] as tickX (tickX)}
            <line
              x1={toX(tickX)}
              y1={CHART.padTop}
              x2={toX(tickX)}
              y2={CHART.height - CHART.padBottom}
              stroke="#e5e7eb"
              stroke-width="1"
            />
            <text
              x={toX(tickX)}
              y={CHART.height - CHART.padBottom + 14}
              font-size="10"
              text-anchor="middle"
              fill="#6b7280"
            >
              {tickX}h
            </text>
          {/each}

          <!-- Axes -->
          <line
            x1={CHART.padLeft}
            y1={CHART.height - CHART.padBottom}
            x2={CHART.width - CHART.padRight}
            y2={CHART.height - CHART.padBottom}
            stroke="#9ca3af"
            stroke-width="1.2"
          />
          <line
            x1={CHART.padLeft}
            y1={CHART.padTop}
            x2={CHART.padLeft}
            y2={CHART.height - CHART.padBottom}
            stroke="#9ca3af"
            stroke-width="1.2"
          />

          <!-- Phototherapy Line -->
          <polyline
            points={buildPolyline(curves.pt)}
            fill="none"
            stroke="#d97706"
            stroke-width="2.2"
            stroke-dasharray="5 3"
          />

          <!-- Exchange Transfusion Line -->
          <polyline
            points={buildPolyline(curves.et)}
            fill="none"
            stroke="#dc2626"
            stroke-width="2.2"
          />

          <!-- Trajectory Line Connecting Patient Points -->
          {#if output.points.length > 1}
            <polyline
              points={output.points.map((p) => `${toX(p.ageHours)},${toY(p.bilirubin)}`).join(' ')}
              fill="none"
              stroke="#1f2937"
              stroke-width="1.5"
            />
          {/if}

          <!-- Plotted Measurement Points -->
          {#each output.points as pt, i (pt.id)}
            {@const isLatest = i === output.points.length - 1}
            <circle
              cx={toX(pt.ageHours)}
              cy={toY(pt.bilirubin)}
              r={isLatest ? 6 : 4.5}
              fill={pt.zone === 'exchange'
                ? '#dc2626'
                : pt.zone === 'phototherapy'
                  ? '#d97706'
                  : '#16a34a'}
              stroke="white"
              stroke-width="2"
            />
            <text
              x={toX(pt.ageHours)}
              y={toY(pt.bilirubin) - 9}
              font-size="10"
              font-weight="600"
              text-anchor="middle"
              fill="#111827"
            >
              #{pt.index}
            </text>
          {/each}
        </svg>
      </div>

      <!-- Results & Action Plan -->
      {#if output.hasValidResult && errors.length === 0}
        {@const badge = getZoneBadge(output.zone)}
        <div class="flex flex-col gap-3" role="status" aria-live="polite">
          <!-- Zone Banner -->
          <div class="rounded-2xl p-4 text-center {badge.classes}">
            <div class="font-display text-lg font-bold">{badge.label}</div>
            <p class="text-caption mt-0.5 opacity-90">
              Reading #{output.latestIndex}: <strong>{output.latestBilirubin} µmol/L</strong> at 
              <strong>{output.ageHours.toFixed(1)} hrs</strong> ({gestationLabel})
            </p>
          </div>

          <!-- Threshold Deltas -->
          <div class="grid grid-cols-2 gap-3">
            <div class="rounded-2xl bg-white/85 p-3.5 text-center border border-white shadow-xs">
              <div class="text-xs font-medium uppercase tracking-wide opacity-65">
                vs Phototherapy ({Math.round(output.phototherapyThreshold)})
              </div>
              <div class="font-display text-xl font-semibold mt-0.5">
                {formatDelta(output.phototherapyDelta)}
              </div>
            </div>

            <div class="rounded-2xl bg-white/85 p-3.5 text-center border border-white shadow-xs">
              <div class="text-xs font-medium uppercase tracking-wide opacity-65">
                vs Exchange ({Math.round(output.exchangeThreshold)})
              </div>
              <div class="font-display text-xl font-semibold mt-0.5">
                {formatDelta(output.exchangeDelta)}
              </div>
            </div>
          </div>

          <!-- Action Plan -->
          <div class="rounded-2xl bg-white/85 p-4 border border-white shadow-xs">
            <h3 class="text-xs font-semibold uppercase tracking-wide opacity-70 mb-2">
              Recommended Action Plan
            </h3>
            <ul class="list-disc list-inside text-body space-y-1">
              {#each output.actionPlan as step (step)}
                <li>{step}</li>
              {/each}
            </ul>
          </div>
        </div>
      {:else if errors.length === 0}
        <div class="rounded-2xl bg-white/50 p-4 text-center border border-white/60">
          <p class="text-body opacity-75">
            Enter birth date/time and a bilirubin reading to plot on the nomogram
          </p>
        </div>
      {/if}

      <!-- Guideline Reference -->
      <footer
        class="pt-4 border-t flex items-center justify-center gap-2 text-caption opacity-70"
        style="border-color: rgba(0, 0, 0, 0.08);"
      >
        <span>Guideline:</span>
        <a
          href={guidelineUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:no-underline"
        >
          {guidelineLabel}
        </a>
      </footer>
    </div>
  {/snippet}
</BaseTool>
