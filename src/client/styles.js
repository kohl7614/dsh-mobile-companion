export const styles = `
.dshmc-settings { display: flex; flex-direction: column; gap: 24px; min-width: 0; padding: 8px 0; color: var(--dsw-alias-label-primary); }
.dshmc-heading { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dshmc-title { margin: 0; font-size: 18px; line-height: 28px; font-weight: 500; }
.dshmc-description { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.dshmc-card { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-card-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.dshmc-note { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.dshmc-code { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.dshmc-row-between { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-button { appearance: none; display: inline-flex; align-items: center; justify-content: center; min-height: 32px; padding: 5px 12px; border: 1px solid transparent; border-radius: 8px; font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; background: transparent; color: var(--dsw-alias-label-primary); }
.dshmc-button:disabled { opacity: 0.5; cursor: default; }
.dshmc-button:focus-visible, .dshmc-switch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-button-filled { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); }
.dshmc-button-outline { border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); }
.dshmc-button-ghost { color: var(--dsw-alias-label-secondary); }
.dshmc-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; min-width: 0; }
.dshmc-qr-frame { display: inline-flex; padding: 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: #ffffff; }
.dshmc-qr { display: block; width: 220px; max-width: 100%; height: auto; }
.dshmc-error { color: var(--dsw-alias-state-error-primary); }
.dshmc-success { color: var(--dsw-alias-state-success-primary); }
.dshmc-warn { color: var(--dsw-alias-state-warn-primary); }
.dshmc-pairs { display: flex; flex-direction: column; gap: 0; min-width: 0; }
.dshmc-pair { display: flex; flex-direction: column; gap: 8px; padding: 12px 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-pair:first-child { padding-top: 0; border-top: 0; }
.dshmc-pair-code { font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: 0.12em; font-variant-numeric: tabular-nums; }
.dshmc-option { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; min-width: 0; }
.dshmc-option-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshmc-option-title { font-size: 13px; line-height: 20px; }
.dshmc-option-note { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
.dshmc-switch { appearance: none; position: relative; flex: none; width: 40px; height: 24px; padding: 2px; border: 0; border-radius: 999px; background: var(--dsw-alias-border-l2); cursor: pointer; transition: background 0.15s ease; }
.dshmc-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); }
.dshmc-switch:disabled { opacity: 0.5; cursor: default; }
.dshmc-switch-knob { display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--dsw-alias-bg-base); transform: translateX(0); transition: transform 0.15s ease; }
.dshmc-switch[aria-checked="true"] .dshmc-switch-knob { transform: translateX(16px); }
`
