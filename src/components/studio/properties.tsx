import { useEffect, useState } from "react";
import {
  Copy,
  Crosshair,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Unlock,
} from "lucide-react";
import { CollapseButton } from "@/components/studio/collapse-button";
import { ClassIcon, ShapeIcon } from "@/components/studio/class-icon";
import { cn } from "@/lib/cn";
import {
  MATERIALS,
  SHAPES,
  STUDIO_COLORS,
  type MaterialKind,
  type SceneObject,
  type ShapeKind,
  type Vec3,
} from "@/lib/studio/scene-types";
import { parentName, SERVICE_BY_ID } from "@/lib/studio/services";
import { useStudio } from "@/lib/studio/store";

export function Properties() {
  const selectedId = useStudio((state) => state.selectedId);
  const selectedObject = useStudio((state) =>
    state.objects.find((o) => o.id === selectedId),
  );

  if (selectedObject) {
    return <ObjectProperties obj={selectedObject} />;
  }

  const service = SERVICE_BY_ID.get(selectedId) ?? SERVICE_BY_ID.get("workspace");
  if (!service) return null;

  return <ServiceProperties serviceId={service.id} />;
}

function ObjectProperties({ obj }: { obj: SceneObject }) {
  const updateObject = useStudio((state) => state.updateObject);
  const renameObject = useStudio((state) => state.renameObject);
  const duplicateObject = useStudio((state) => state.duplicateObject);
  const deleteObject = useStudio((state) => state.deleteObject);
  const focusObject = useStudio((state) => state.focusObject);
  const resetObjectTransform = useStudio((state) => state.resetObjectTransform);

  const [nameDraft, setNameDraft] = useState(obj.name);
  useEffect(() => setNameDraft(obj.name), [obj.id, obj.name]);

  const commitName = () => {
    const ok = renameObject(obj.id, nameDraft);
    if (!ok) setNameDraft(obj.name);
  };

  const setVec = (field: "position" | "size" | "rotation", axis: 0 | 1 | 2, val: number) => {
    const next: Vec3 = [...obj[field]] as Vec3;
    next[axis] = val;
    updateObject(obj.id, { [field]: next }, { recordHistory: true });
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-9 shrink-0 items-center gap-1.5 border-b border-line pl-2.5">
        <span
          className="size-2.5 shrink-0 rounded-full border border-white/25"
          style={{ backgroundColor: obj.color }}
        />
        <ShapeIcon shape={obj.shape} className="size-3.5 shrink-0 text-accent-text" />
        <h2 className="min-w-0 flex-1 truncate text-xs font-semibold text-fg">{obj.name}</h2>
        <CollapseButton panel="properties" />
      </header>

      {/* Quick touch actions */}
      <div className="grid shrink-0 grid-cols-5 border-b border-line bg-bg/50">
        <QuickAction label="Duplicate" onClick={() => duplicateObject(obj.id)}>
          <Copy className="size-3.5" aria-hidden="true" />
        </QuickAction>
        <QuickAction label="Focus camera" onClick={() => focusObject(obj.id)}>
          <Crosshair className="size-3.5" aria-hidden="true" />
        </QuickAction>
        <QuickAction label="Reset position" onClick={() => resetObjectTransform(obj.id)}>
          <RotateCcw className="size-3.5" aria-hidden="true" />
        </QuickAction>
        <QuickAction
          label={obj.locked ? "Unlock" : "Lock"}
          active={obj.locked}
          onClick={() =>
            updateObject(
              obj.id,
              { locked: !obj.locked },
              {
                recordHistory: true,
                logMessage: `${obj.locked ? "Unlocked" : "Locked"} "${obj.name}".`,
              },
            )
          }
        >
          {obj.locked ? <Lock className="size-3.5 text-amber-400" aria-hidden="true" /> : <Unlock className="size-3.5" aria-hidden="true" />}
        </QuickAction>
        <QuickAction
          label="Delete"
          danger
          onClick={() => deleteObject(obj.id)}
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
        </QuickAction>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4">
        <Section title="Data">
          <FieldRow label="Name">
            <input
              value={nameDraft}
              maxLength={48}
              aria-label="Object name"
              onChange={(event) => setNameDraft(event.target.value)}
              onBlur={commitName}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.currentTarget.blur();
                } else if (event.key === "Escape") {
                  setNameDraft(obj.name);
                  event.currentTarget.blur();
                }
              }}
              className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
            />
          </FieldRow>
          <FieldRow label="Shape">
            <select
              aria-label="Object shape"
              value={obj.shape}
              onChange={(event) =>
                updateObject(
                  obj.id,
                  { shape: event.target.value as ShapeKind },
                  { recordHistory: true, logMessage: `Changed "${obj.name}" to ${event.target.value}.` },
                )
              }
              className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
            >
              {SHAPES.map((shape) => (
                <option key={shape} value={shape}>
                  {shape}
                </option>
              ))}
            </select>
          </FieldRow>
          <FieldRow label="Parent">
            <span className="truncate font-mono text-xs text-muted">Workspace</span>
          </FieldRow>
        </Section>

        <Section title="Transform">
          <Vec3Row
            label="Position"
            value={obj.position}
            step={0.5}
            min={-512}
            max={512}
            onChange={(axis, val) => setVec("position", axis, val)}
          />
          <Vec3Row
            label="Size"
            value={obj.size}
            step={0.25}
            min={0.1}
            max={256}
            onChange={(axis, val) => setVec("size", axis, val)}
          />
          <Vec3Row
            label="Rotation"
            value={obj.rotation}
            step={15}
            min={-3600}
            max={3600}
            unit="°"
            onChange={(axis, val) => setVec("rotation", axis, val)}
          />
        </Section>

        <Section title="Appearance">
          <FieldRow label="Color">
            <div className="flex w-full items-center gap-1.5">
              <label className="relative flex h-8 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded border border-line">
                <input
                  type="color"
                  aria-label="Object color"
                  value={obj.color}
                  onChange={(event) =>
                    updateObject(obj.id, { color: event.target.value }, { recordHistory: false })
                  }
                  onBlur={() => updateObject(obj.id, { color: obj.color }, { recordHistory: true })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
                <span className="size-full" style={{ backgroundColor: obj.color }} />
              </label>
              <span className="font-mono text-xs text-muted uppercase select-all">{obj.color}</span>
            </div>
          </FieldRow>

          {/* One-tap color swatches */}
          <div className="grid grid-cols-8 gap-1 px-2.5 pb-2">
            {STUDIO_COLORS.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                aria-label={swatch.name}
                title={swatch.name}
                className={cn(
                  "aspect-square rounded border transition-transform active:scale-95",
                  obj.color.toLowerCase() === swatch.hex.toLowerCase()
                    ? "border-white ring-1 ring-accent"
                    : "border-white/15",
                )}
                style={{ backgroundColor: swatch.hex }}
                onClick={() =>
                  updateObject(obj.id, { color: swatch.hex }, { recordHistory: true })
                }
              />
            ))}
          </div>

          <FieldRow label="Material">
            <select
              aria-label="Object material"
              value={obj.material}
              onChange={(event) =>
                updateObject(
                  obj.id,
                  { material: event.target.value as MaterialKind },
                  {
                    recordHistory: true,
                    logMessage: `Set "${obj.name}" material to ${event.target.value}.`,
                  },
                )
              }
              className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
            >
              {MATERIALS.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>
          </FieldRow>

          <FieldRow label="Opacity">
            <div className="flex w-full items-center gap-2">
              <input
                type="range"
                aria-label="Transparency"
                min={0}
                max={1}
                step={0.05}
                value={obj.transparency}
                onChange={(event) =>
                  updateObject(
                    obj.id,
                    { transparency: Number(event.target.value) },
                    { recordHistory: false },
                  )
                }
                onPointerUp={() =>
                  updateObject(obj.id, { transparency: obj.transparency }, { recordHistory: true })
                }
                className="h-6 min-w-0 flex-1 accent-accent"
              />
              <span className="w-8 shrink-0 text-right font-mono text-[11px] text-muted tabular-nums">
                {Math.round(obj.transparency * 100)}%
              </span>
            </div>
          </FieldRow>
        </Section>

        <Section title="Behavior">
          <ToggleRow
            label="Visible"
            checked={obj.visible}
            onChange={(visible) => updateObject(obj.id, { visible }, { recordHistory: true })}
          />
          <ToggleRow
            label="Anchored"
            checked={obj.anchored}
            onChange={(anchored) => updateObject(obj.id, { anchored }, { recordHistory: true })}
          />
          <ToggleRow
            label="CanCollide"
            checked={obj.canCollide}
            onChange={(canCollide) => updateObject(obj.id, { canCollide }, { recordHistory: true })}
          />
          <ToggleRow
            label="CastShadow"
            checked={obj.castShadow}
            onChange={(castShadow) => updateObject(obj.id, { castShadow }, { recordHistory: true })}
          />
          <ToggleRow
            label="Locked"
            checked={obj.locked}
            onChange={(locked) => updateObject(obj.id, { locked }, { recordHistory: true })}
          />
        </Section>
      </div>
    </div>
  );
}

function ServiceProperties({ serviceId }: { serviceId: string }) {
  const service = SERVICE_BY_ID.get(serviceId);
  const objectCount = useStudio((state) => state.objects.length);
  const showGrid = useStudio((state) => state.showGrid);
  const toggleGrid = useStudio((state) => state.toggleGrid);
  const baseplateVisible = useStudio((state) => state.baseplateVisible);
  const baseplateColor = useStudio((state) => state.baseplateColor);
  const baseplateSize = useStudio((state) => state.baseplateSize);
  const setBaseplate = useStudio((state) => state.setBaseplate);
  const snap = useStudio((state) => state.snap);
  const setSnap = useStudio((state) => state.setSnap);
  const clockTime = useStudio((state) => state.clockTime);
  const setClockTime = useStudio((state) => state.setClockTime);
  const addObject = useStudio((state) => state.addObject);
  const focusObject = useStudio((state) => state.focusObject);

  if (!service) return null;

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex h-9 shrink-0 items-center gap-2 border-b border-line pl-2.5">
        <ClassIcon serviceClass={service.className} className="size-3.5 shrink-0 text-accent-text" />
        <h2 className="min-w-0 flex-1 truncate text-xs font-semibold text-fg">{service.name}</h2>
        <CollapseButton panel="properties" />
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-4">
        <Section title="Data">
          <FieldRow label="Name">
            <span className="truncate text-xs text-fg">{service.name}</span>
          </FieldRow>
          <FieldRow label="ClassName">
            <span className="truncate font-mono text-xs text-muted">{service.className}</span>
          </FieldRow>
          <FieldRow label="Parent">
            <span className="truncate font-mono text-xs text-muted">{parentName(service)}</span>
          </FieldRow>
        </Section>

        {service.id === "workspace" ? (
          <>
            <Section title="Baseplate & Grid">
              <ToggleRow
                label="Baseplate"
                checked={baseplateVisible}
                onChange={(visible) => setBaseplate({ visible })}
              />
              <ToggleRow label="Show Grid" checked={showGrid} onChange={toggleGrid} />
              <FieldRow label="Size">
                <select
                  aria-label="Baseplate size"
                  value={baseplateSize}
                  onChange={(event) => setBaseplate({ size: Number(event.target.value) })}
                  className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
                >
                  {[32, 64, 96, 128, 192, 256].map((sz) => (
                    <option key={sz} value={sz}>
                      {sz} × {sz}
                    </option>
                  ))}
                </select>
              </FieldRow>
              <FieldRow label="Color">
                <div className="flex items-center gap-2">
                  <label className="relative flex h-7 w-9 cursor-pointer overflow-hidden rounded border border-line">
                    <input
                      type="color"
                      aria-label="Baseplate color"
                      value={baseplateColor}
                      onChange={(event) => setBaseplate({ color: event.target.value })}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span className="size-full" style={{ backgroundColor: baseplateColor }} />
                  </label>
                  <span className="font-mono text-xs text-muted uppercase">{baseplateColor}</span>
                </div>
              </FieldRow>
            </Section>

            <Section title="Snapping">
              <ToggleRow
                label="Enabled"
                checked={snap.enabled}
                onChange={(enabled) => setSnap({ enabled })}
              />
              <FieldRow label="Move">
                <select
                  aria-label="Move snap step"
                  value={snap.moveStep}
                  onChange={(event) => setSnap({ moveStep: Number(event.target.value) })}
                  className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
                >
                  {[0.1, 0.25, 0.5, 1, 2, 4].map((step) => (
                    <option key={step} value={step}>
                      {step} studs
                    </option>
                  ))}
                </select>
              </FieldRow>
              <FieldRow label="Rotate">
                <select
                  aria-label="Rotate snap step"
                  value={snap.rotateStep}
                  onChange={(event) => setSnap({ rotateStep: Number(event.target.value) })}
                  className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
                >
                  {[1, 5, 15, 30, 45, 90].map((step) => (
                    <option key={step} value={step}>
                      {step}°
                    </option>
                  ))}
                </select>
              </FieldRow>
              <FieldRow label="Scale">
                <select
                  aria-label="Scale snap step"
                  value={snap.scaleStep}
                  onChange={(event) => setSnap({ scaleStep: Number(event.target.value) })}
                  className="h-8 w-full rounded border border-line bg-bg px-2 text-xs text-fg outline-none focus:border-accent"
                >
                  {[0.1, 0.25, 0.5, 1, 2].map((step) => (
                    <option key={step} value={step}>
                      {step} studs
                    </option>
                  ))}
                </select>
              </FieldRow>
            </Section>

            <div className="px-2.5 pt-3">
              <p className="mb-2 text-xs text-muted">
                {objectCount} {objectCount === 1 ? "object" : "objects"} in Workspace.
              </p>
              <button
                type="button"
                onClick={() => addObject("Part")}
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-accent-fg"
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Add Part
              </button>
            </div>
          </>
        ) : null}

        {service.id === "lighting" ? (
          <Section title="Atmosphere">
            <FieldRow label="ClockTime">
              <div className="flex w-full items-center gap-2">
                <input
                  type="range"
                  aria-label="Clock time"
                  min={0}
                  max={24}
                  step={0.25}
                  value={clockTime}
                  onChange={(event) => setClockTime(Number(event.target.value))}
                  className="h-6 min-w-0 flex-1 accent-accent"
                />
                <span className="w-11 shrink-0 text-right font-mono text-[11px] text-muted tabular-nums">
                  {formatClock(clockTime)}
                </span>
              </div>
            </FieldRow>
            <div className="grid grid-cols-4 gap-1 px-2.5 pt-1 pb-2">
              {[
                { label: "Dawn", t: 6.5 },
                { label: "Noon", t: 13 },
                { label: "Dusk", t: 18 },
                { label: "Night", t: 22.5 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setClockTime(p.t)}
                  className="h-8 rounded border border-line bg-bg text-[11px] font-medium text-muted hover:bg-raised hover:text-fg"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </Section>
        ) : null}

        {service.id === "camera" ? (
          <div className="px-2.5 pt-3">
            <button
              type="button"
              onClick={() => focusObject(null)}
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-raised px-3 text-xs font-medium text-fg"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              Reset camera view
            </button>
          </div>
        ) : null}

        <p className="px-2.5 pt-3 text-xs text-pretty text-muted">{service.summary}</p>
      </div>
    </div>
  );
}

function formatClock(hours: number): string {
  const normalized = ((hours % 24) + 24) % 24;
  const h = Math.floor(normalized);
  const m = Math.round((normalized - h) * 60) % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line">
      <h3 className="bg-bg/40 px-2.5 py-1.5 text-[10px] font-semibold tracking-wider text-faint uppercase">
        {title}
      </h3>
      <div className="flex flex-col gap-1.5 py-2">{children}</div>
    </section>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[4.25rem_1fr] items-center gap-2 px-2.5">
      <span className="truncate text-xs text-muted">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-8 w-full items-center justify-between px-2.5 text-left hover:bg-raised/40"
    >
      <span className="text-xs text-muted">{label}</span>
      <span
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors",
          checked ? "border-accent bg-accent" : "border-line bg-bg",
        )}
      >
        <span
          className={cn(
            "size-3.5 rounded-full bg-fg transition-transform",
            checked ? "translate-x-4.5 bg-accent-fg" : "translate-x-0.5 bg-muted",
          )}
        />
      </span>
    </button>
  );
}

function Vec3Row({
  label,
  value,
  step,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: Vec3;
  step: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (axis: 0 | 1 | 2, next: number) => void;
}) {
  const axes: { idx: 0 | 1 | 2; tag: string; tint: string }[] = [
    { idx: 0, tag: "X", tint: "text-red-400" },
    { idx: 1, tag: "Y", tint: "text-emerald-400" },
    { idx: 2, tag: "Z", tint: "text-sky-400" },
  ];

  return (
    <div className="px-2.5">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs text-muted">{label}</span>
        {unit ? <span className="font-mono text-[10px] text-faint">{unit}</span> : null}
      </div>
      <div className="grid grid-cols-3 gap-1">
        {axes.map(({ idx, tag, tint }) => (
          <NumericAxisInput
            key={tag}
            tag={tag}
            tint={tint}
            value={value[idx]}
            step={step}
            min={min}
            max={max}
            ariaLabel={`${label} ${tag}`}
            onCommit={(next) => onChange(idx, next)}
          />
        ))}
      </div>
    </div>
  );
}

function NumericAxisInput({
  tag,
  tint,
  value,
  step,
  min,
  max,
  ariaLabel,
  onCommit,
}: {
  tag: string;
  tint: string;
  value: number;
  step: number;
  min: number;
  max: number;
  ariaLabel: string;
  onCommit: (next: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(String(Number(value.toFixed(2))));
  }, [value, focused]);

  const commit = () => {
    const parsed = Number.parseFloat(draft);
    if (Number.isFinite(parsed)) {
      const clamped = Math.min(max, Math.max(min, parsed));
      if (clamped !== value) onCommit(clamped);
      setDraft(String(Number(clamped.toFixed(2))));
    } else {
      setDraft(String(Number(value.toFixed(2))));
    }
  };

  return (
    <label className="flex h-8 min-w-0 items-center gap-1 rounded border border-line bg-bg px-1.5 focus-within:border-accent">
      <span className={cn("font-mono text-[10px] font-semibold", tint)}>{tag}</span>
      <input
        type="number"
        inputMode="decimal"
        step={step}
        aria-label={ariaLabel}
        value={draft}
        onFocus={(event) => {
          setFocused(true);
          event.target.select();
        }}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          setFocused(false);
          commit();
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.currentTarget.blur();
          } else if (event.key === "Escape") {
            setDraft(String(Number(value.toFixed(2))));
            event.currentTarget.blur();
          }
        }}
        className="min-w-0 flex-1 bg-transparent font-mono text-[11px] text-fg outline-none tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
    </label>
  );
}

function QuickAction({
  label,
  danger,
  active,
  onClick,
  children,
}: {
  label: string;
  danger?: boolean;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "grid h-9 place-items-center border-r border-line last:border-r-0 transition-colors hover:bg-raised",
        danger ? "text-red-400 hover:text-red-300" : active ? "bg-raised text-fg" : "text-muted hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
