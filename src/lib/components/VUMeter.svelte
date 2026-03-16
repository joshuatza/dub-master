<script>
  export let level = 0;
  export let color = "#e8a64e";
</script>

<div class="w-1.5 h-10 bg-dub-bg rounded overflow-hidden flex flex-col-reverse border border-dub-border">
  <div
    class="w-full transition-all duration-100 rounded"
    style="height: {Math.min(level * 100, 100)}%; background-color: {level > 0.85 ? '#e84e4e' : color}"
  ></div>
</div>
