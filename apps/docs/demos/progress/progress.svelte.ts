export const ProgressBasic = `<script lang="ts">
  import { Progress } from "@polyui/svelte/progress"
</script>

<div class="flex flex-col gap-4 w-full max-w-sm">
  <Progress value={25} />
  <Progress value={50} />
  <Progress value={75} />
  <Progress value={100} />
</div>`

export const ProgressDifferentValues = `<script lang="ts">
  import { Progress } from "@polyui/svelte/progress"
</script>

<div class="flex flex-col gap-4 w-full max-w-sm">
  <Progress value={0} />
  <Progress value={25} />
  <Progress value={50} />
  <Progress value={75} />
  <Progress value={100} />
</div>`

export const ProgressWithLabel = `<script lang="ts">
  import { Progress } from "@polyui/svelte/progress"

  const steps = [
    { label: "Step 1", value: 100 },
    { label: "Step 2", value: 60 },
    { label: "Step 3", value: 20 },
  ]
</script>

<div class="flex flex-col gap-5 w-full max-w-sm">
  {#each steps as step}
    <div>
      <div class="flex justify-between mb-1.5 text-sm">
        <span>{step.label}</span>
        <span class="text-muted-foreground">{step.value}%</span>
      </div>
      <Progress value={step.value} />
    </div>
  {/each}
</div>`
