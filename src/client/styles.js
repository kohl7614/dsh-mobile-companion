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
.dshmc-zpage { display: flex; flex-direction: column; box-sizing: border-box; height: 100%; min-height: 0; padding: 28px clamp(20px, 4vw, 48px) 0; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); }
.dshmc-zstack { display: flex; flex-direction: column; flex: 1; min-height: 0; width: 100%; max-width: 900px; margin: 0 auto; }
.dshmc-zhead { display: flex; align-items: center; justify-content: space-between; flex: none; gap: 12px; min-width: 0; padding-top: 4px; }
.dshmc-ztitle { margin: 0; font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.01em; }
.dshmc-ztabs { display: flex; align-items: center; flex: none; gap: 3px; box-sizing: border-box; width: 100%; margin-top: 14px; margin-bottom: 12px; padding: 3px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 999px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-ztab { appearance: none; flex: 1; min-width: 0; min-height: 32px; padding: 4px 12px; border: 0; border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
.dshmc-ztab[aria-pressed="true"] { background: var(--dsw-alias-label-primary); color: var(--dsw-alias-bg-base); font-weight: 500; }
.dshmc-ztab:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zscroll { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow-y: auto; padding: 2px 0 calc(28px + env(safe-area-inset-bottom, 0px)); overscroll-behavior: contain; }
.dshmc-zscroll-wrap { position: relative; display: flex; flex: 1; flex-direction: column; min-height: 0; }
.dshmc-zjump { position: absolute; left: 50%; bottom: 12px; z-index: 1; transform: translateX(-50%); box-shadow: 0 2px 8px color-mix(in srgb, var(--dsw-alias-bg-base) 55%, transparent); }
.dshmc-ztoolbar { display: flex; align-items: center; justify-content: space-between; flex: none; gap: 12px; margin-bottom: 10px; }
.dshmc-zbadge { display: inline-flex; align-items: center; min-height: 22px; padding: 1px 9px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 999px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstatus { display: inline-flex; align-items: center; flex: none; gap: 5px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstatus-subtle { font-size: 11px; line-height: 16px; }
.dshmc-zdot { display: inline-block; flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-idle-primary); }
.dshmc-zstatus-running .dshmc-zdot { background: var(--dsw-alias-brand-primary); }
.dshmc-zstatus-completed .dshmc-zdot { background: var(--dsw-alias-state-success-primary); }
.dshmc-zstatus-error .dshmc-zdot { background: var(--dsw-alias-state-error-primary); }
.dshmc-zstatus-waiting .dshmc-zdot { background: var(--dsw-alias-state-warn-primary); }
.dshmc-zstatus-idle .dshmc-zdot, .dshmc-zstatus-unknown .dshmc-zdot { background: var(--dsw-alias-state-idle-primary); }
.dshmc-zlist { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-zrow { appearance: none; display: flex; flex-direction: column; gap: 8px; width: 100%; min-width: 0; padding: 12px 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dshmc-zrow:active { background: var(--dsw-alias-bg-layer-2); }
.dshmc-zrow:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
@media (hover: hover) { .dshmc-zrow:hover { background: var(--dsw-alias-bg-layer-2); } }
.dshmc-zrow-top, .dshmc-zrow-bottom { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-width: 0; }
.dshmc-zrow-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; line-height: 22px; font-weight: 500; }
.dshmc-zrow-workspace { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zrow-time { flex: none; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: nowrap; }
.dshmc-zstate { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: 24px 0; color: var(--dsw-alias-label-secondary); font-size: 13px; line-height: 20px; }
.dshmc-zstate p { margin: 0; }
.dshmc-zbanner { margin: 0 0 10px; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-state-error-primary); border-radius: 8px; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.dshmc-ztruncated { margin: 0 0 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zmessages { display: flex; flex-direction: column; min-width: 0; }
.dshmc-zmessage { display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 14px 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zmessage:first-child { border-top: 0; padding-top: 2px; }
.dshmc-zmsg-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.dshmc-zrole { font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: 0.02em; }
.dshmc-zrole-user { color: var(--dsw-alias-brand-primary); }
.dshmc-zrole-assistant { color: var(--dsw-alias-label-primary); }
.dshmc-zrole-unknown { color: var(--dsw-alias-label-secondary); }
.dshmc-zmsg-time { flex: none; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; white-space: nowrap; }
.dshmc-zmsg-blocks { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-ztext { white-space: pre-wrap; overflow-wrap: anywhere; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 21px; }
.dshmc-zreason { padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-zreason > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
.dshmc-zreason > .dshmc-ztext { margin-top: 8px; color: var(--dsw-alias-label-secondary); }
.dshmc-ztool { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-ztool-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-width: 0; }
.dshmc-ztool-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 18px; font-weight: 600; }
.dshmc-ztool-title { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-ztool-detail { min-width: 0; }
.dshmc-ztool-detail > summary { cursor: pointer; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-ztool-pre { margin: 6px 0 0; box-sizing: border-box; max-height: 280px; overflow: auto; padding: 8px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 11px; line-height: 17px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zerror { display: flex; flex-direction: column; gap: 4px; padding: 10px; border: 0.5px solid var(--dsw-alias-state-error-primary); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-state-error-primary); }
.dshmc-zerror-name { font-size: 12px; line-height: 18px; font-weight: 600; }
.dshmc-zerror-message { font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zhint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zdetail-head { display: flex; flex-direction: column; flex: none; gap: 6px; min-width: 0; padding-top: 4px; padding-bottom: 14px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zdetail-errors { display: flex; flex: none; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 0 0; }
.dshmc-zdetail-errors .dshmc-zbanner { margin: 0; }
.dshmc-zdetail-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.dshmc-zback { appearance: none; display: inline-flex; align-items: center; gap: 4px; min-height: 32px; margin-left: -8px; padding: 4px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
.dshmc-zback:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zdetail-title-row { display: flex; align-items: flex-start; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dshmc-zdetail-title { flex: 1; min-width: 0; margin: 0; font-size: 18px; line-height: 26px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zmeta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; min-width: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
.dshmc-zmeta-item { overflow-wrap: anywhere; }
.dshmc-zworkspace { color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 17px; overflow-wrap: anywhere; }
.dshmc-button-danger { color: var(--dsw-alias-state-error-primary); }
.dshmc-zdetail-actions { display: flex; align-items: center; flex: none; gap: 6px; min-width: 0; }
.dshmc-zphone-notice { margin: 0 0 12px; }
.dshmc-zstatus-cancelled .dshmc-zdot { background: var(--dsw-alias-state-idle-primary); }
.dshmc-zform { display: flex; flex-direction: column; gap: 16px; min-width: 0; max-width: 680px; padding: 6px 0 24px; }
.dshmc-zfield { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dshmc-zlabel { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; font-weight: 500; }
.dshmc-zinput, .dshmc-zselect, .dshmc-ztextarea { box-sizing: border-box; width: 100%; min-width: 0; padding: 8px 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; line-height: 20px; }
.dshmc-zselect { min-height: 36px; }
.dshmc-ztextarea { min-height: 96px; resize: vertical; }
.dshmc-zinput:focus-visible, .dshmc-zselect:focus-visible, .dshmc-ztextarea:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
.dshmc-zinput:disabled, .dshmc-zselect:disabled, .dshmc-ztextarea:disabled { opacity: 0.5; }
.dshmc-zform-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
.dshmc-zcard { display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 14px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
.dshmc-zcard-attention { border-color: var(--dsw-alias-state-warn-primary); }
.dshmc-zcard-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; min-width: 0; }
.dshmc-zcard-head > div { min-width: 0; }
.dshmc-zcard-kicker { display: block; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 16px; font-weight: 500; letter-spacing: 0.04em; }
.dshmc-zcard-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zcard-text { margin: 0; color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 20px; white-space: pre-wrap; overflow-wrap: anywhere; }
.dshmc-zcard-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; }
.dshmc-zoptions { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.dshmc-zoption-button { appearance: none; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; width: 100%; min-width: 0; padding: 10px 12px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 10px; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font: inherit; text-align: left; cursor: pointer; }
.dshmc-zoption-button:disabled { opacity: 0.5; cursor: default; }
.dshmc-zoption-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
@media (hover: hover) { .dshmc-zoption-button:not(:disabled):hover { background: var(--dsw-alias-bg-layer-2); } }
.dshmc-zoption-label { font-size: 13px; line-height: 20px; font-weight: 500; }
.dshmc-zoption-note { color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dshmc-zoption-deny .dshmc-zoption-label { color: var(--dsw-alias-state-error-primary); }
.dshmc-zquestion { display: flex; flex-direction: column; gap: 8px; min-width: 0; margin: 0; padding: 10px 0; border: 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.dshmc-zquestion:first-child { padding-top: 0; border-top: 0; }
.dshmc-zquestion-head { display: flex; flex-direction: column; gap: 2px; width: 100%; min-width: 0; padding: 0; }
.dshmc-zquestion-title { font-size: 13px; line-height: 20px; font-weight: 600; overflow-wrap: anywhere; }
.dshmc-zquestion-option { display: flex; align-items: flex-start; gap: 8px; min-width: 0; padding: 8px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-base); }
.dshmc-zquestion-option input { flex: none; margin: 2px 0 0; accent-color: var(--dsw-alias-brand-primary); }
.dshmc-zquestion-option-text { display: flex; flex: 1; flex-direction: column; gap: 2px; min-width: 0; }
.dshmc-zquestion-option-label { cursor: pointer; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
.dshmc-zerrnote { margin: 0; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
.dshmc-zscroll > .dshmc-zcard { margin-bottom: 12px; }
.dshmc-zcomposer { display: flex; flex: none; flex-direction: column; gap: 8px; min-width: 0; padding: 10px 0 calc(10px + env(safe-area-inset-bottom, 0px)); border-top: 0.5px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); }
.dshmc-zcomposer .dshmc-zbanner { margin: 0; }
.dshmc-zcomposer-row { display: flex; align-items: flex-end; gap: 8px; min-width: 0; }
.dshmc-zcomposer .dshmc-ztextarea { flex: 1; min-height: 40px; max-height: 140px; resize: none; }
.dshmc-zcomposer .dshmc-button { flex: none; }
@media (max-width: 767px) { .dshmc-zpage { padding-left: 18px; padding-right: 18px; } .dshmc-ztitle { font-size: 19px; } }
@media (pointer: coarse) {
  .dshmc-button, .dshmc-zback, .dshmc-ztab { min-height: 44px; }
  .dshmc-zoption-button, .dshmc-zquestion-option { min-height: 44px; }
  .dshmc-switch::before { content: ""; position: absolute; inset: -10px -6px; }
  .dshmc-zinput, .dshmc-zselect, .dshmc-ztextarea { font-size: 16px; line-height: 24px; }
}
`
