"use client";

export const Eyebrow = ({ children, tone = "gold" }) => (
  <div
    className="f-mono inline-flex items-center gap-2 fs-11 tr-18 uppercase"
    style={{ color: tone === "gold" ? "var(--gold)" : "var(--rule-soft)" }}
  >
    <span className="w-4 h-px" style={{ background: "currentColor" }} />
    {children}
  </div>
);

export const Tag = ({ children, active = false, onClick, tone = "rule" }) => {
  const toneColor = tone === "gold" ? "var(--gold)" : tone === "pine" ? "var(--pine)" : "var(--rule)";
  return (
    <button
      type="button"
      onClick={onClick}
      className="f-mono fs-11 tracking-wide uppercase px-2.5 py-1 rounded-full border transition-colors"
      style={{
        borderColor: active ? toneColor : "var(--paper-3)",
        background: active ? toneColor : "transparent",
        color: active ? "var(--paper)" : "var(--muted-onpaper)",
        cursor: onClick ? "pointer" : "default",
      }}
    >
      {children}
    </button>
  );
};

export const CardIndex = ({ n, total, small = false }) => (
  <div className={`card-index ${small ? "opacity-70" : ""}`} style={{ color: "var(--gold)" }}>
    {String(n).padStart(2, "0")}
    <span style={{ opacity: 0.5 }}>/{String(total).padStart(2, "0")}</span>
  </div>
);

export const ProgressRing = ({ value, size = 72, strokeWidth = 6, color = "var(--gold)", track = "rgba(255,255,255,.14)", children }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, value));
  const offset = circumference - (clamped / 100) * circumference;
  return (
    <div className="relative inline-flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset .7s cubic-bezier(.4,.2,.2,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
};

export const PrimaryButton = ({ children, onClick, icon: Icon, type = "button", disabled = false, className = "" }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`f-body inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    style={{ background: "var(--gold)", color: "var(--ink)", boxShadow: disabled ? "none" : "0 10px 24px -8px var(--gold-glow)" }}
  >
    {children}
    {Icon && <Icon className="w-4 h-4" />}
  </button>
);

export const GhostButton = ({ children, onClick, icon: Icon, className = "", tone = "onpaper" }) => (
  <button
    type="button"
    onClick={onClick}
    className={`f-body inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-colors ${className}`}
    style={{
      borderColor: tone === "onpaper" ? "var(--ink-text)" : "var(--muted-onink)",
      color: tone === "onpaper" ? "var(--ink-text)" : "var(--paper)",
      background: "transparent",
    }}
  >
    {children}
    {Icon && <Icon className="w-4 h-4" />}
  </button>
);

export const SectionHeader = ({ eyebrow, title, description, icon: Icon }) => (
  <div className="rc-fade-up mb-8 md:mb-10">
    <Eyebrow>{eyebrow}</Eyebrow>
    <div className="flex items-start gap-4 mt-3">
      {Icon && (
        <div
          className="hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl flex-shrink-0 mt-1"
          style={{ background: "var(--ink-3)", color: "var(--gold)" }}
        >
          <Icon className="w-6 h-6" />
        </div>
      )}
      <div>
        <h1 className="f-display text-3xl md:text-4xl font-semibold leading-tight" style={{ color: "var(--paper)" }}>
          {title}
        </h1>
        {description && (
          <p className="f-body fs-15 md:text-base mt-2 max-w-2xl leading-relaxed" style={{ color: "var(--muted-onink)" }}>
            {description}
          </p>
        )}
      </div>
    </div>
  </div>
);
