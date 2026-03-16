<script>
  export let label;
  export let value;
  export let onChange;
  export let min = 0;
  export let max = 1;
  export let step = 0.01;
  export let color = "#e8a64e";

  $: pct = ((value - min) / (max - min)) * 100;
</script>

<div class="flex flex-col items-center gap-1 min-w-[64px]">
  <div class="relative w-[52px] h-[52px]">
    <svg viewBox="0 0 52 52" class="w-[52px] h-[52px]">
      <circle
        cx="26" cy="26" r="22"
        fill="none" stroke="#2a2a2a" stroke-width="3"
        stroke-dasharray={`${138 * 0.75} ${138 * 0.25}`}
        stroke-dashoffset="-17"
        stroke-linecap="round"
      />
      <circle
        cx="26" cy="26" r="22"
        fill="none" stroke={color} stroke-width="3"
        stroke-dasharray={`${138 * 0.75 * pct / 100} ${138 - 138 * 0.75 * pct / 100}`}
        stroke-dashoffset="-17"
        stroke-linecap="round"
      />
    </svg>
    <div class="absolute inset-0 flex items-center justify-center text-[11px] text-dub-text font-mono font-bold">
      {typeof value === 'number' ? (value > 10 ? value.toFixed(0) : value.toFixed(2)) : value}
    </div>
  </div>
  <input
    type="range"
    {min} {max} {step}
    {value}
    on:change={(e) => onChange(+e.currentTarget.value)}
    class="w-14 h-1 opacity-70"
    style="accent-color: {color}"
  />
  <span class="text-[9px] text-dub-muted uppercase tracking-wider text-center">{label}</span>
</div>

<style>
  input[type="range"] {
    accent-color: var(--accent);
  }
</style>
