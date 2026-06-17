export const TabsDefault = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore">
    <TabsList>
      {#each tabs as tab}
        <TabsTrigger value={tab.value}>{tab.name}</TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsWithIcons = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"
  import { BookIcon, HeartIcon, GiftIcon } from "lucide-svelte"

  const tabs = [
    { name: "Explore", value: "explore", icon: BookIcon, content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", icon: HeartIcon, content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", icon: GiftIcon, content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList>
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="flex items-center gap-1 px-2.5 sm:px-3">
          <svelte:component this={tab.icon} />
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVertical = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="h-full">
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="w-full">{tab.name}</TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsWithBadge = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"
  import { Badge } from "@polyui/svelte/badge"

  const tabs = [
    { name: "Explore", value: "explore", count: 8, content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", count: 3, content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", count: 6, content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList>
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="flex items-center gap-1 px-2.5 sm:px-3">
          {tab.name}
          <Badge class="h-5 min-w-5 px-1 tabular-nums">{tab.count}</Badge>
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsSolidPills = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="data-active:bg-primary dark:data-active:bg-primary data-active:text-primary-foreground dark:data-active:text-primary-foreground dark:data-active:border-transparent"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsOutlinedPills = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background">
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="data-active:border-border data-active:shadow-none">
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsUnderline = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background rounded-none border-b p-0">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="bg-background data-active:border-primary dark:data-active:border-primary h-full rounded-none border-0 border-b-2 border-transparent data-active:shadow-none"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsSharp = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background rounded-none border-b p-0">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="bg-background data-active:border-primary dark:data-active:border-primary h-full rounded-none border-b-2 border-transparent data-active:shadow-none"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsLifted = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background justify-start rounded-none border-b p-0">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="bg-background border-b-border dark:data-active:bg-background data-active:border-border data-active:border-b-background h-full rounded-none rounded-t border border-transparent data-active:-mb-0.5 data-active:shadow-none dark:border-b-0 dark:data-active:-mb-0.5"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsCustom = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background gap-1">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="data-active:bg-primary dark:data-active:bg-primary data-active:text-primary-foreground dark:data-active:text-primary-foreground text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-300 hover:border dark:data-active:border-transparent"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsCustomUnderline = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" class="gap-4">
    <TabsList class="bg-background rounded-none border-b p-0">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="bg-background data-active:border-primary dark:data-active:border-primary data-active:text-foreground text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground hover:border-muted-foreground/30 h-full rounded-none border-0 border-b-2 border-transparent data-active:shadow-none"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVerticalUnderline = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="bg-background h-full rounded-none border-l p-0">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="bg-background data-active:border-primary dark:data-active:border-primary h-full w-full justify-start rounded-none border-0 border-l-2 border-transparent data-active:shadow-none"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVerticalSoft = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="bg-background h-full">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="data-active:bg-primary/20 data-active:text-primary dark:data-active:text-primary dark:data-active:bg-primary/20 w-full data-active:shadow-none dark:data-active:border-transparent"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVerticalSolid = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"

  const tabs = [
    { name: "Explore", value: "explore", content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="bg-background h-full">
      {#each tabs as tab}
        <TabsTrigger
          value={tab.value}
          class="data-active:bg-primary dark:data-active:bg-primary data-active:text-primary-foreground dark:data-active:text-primary-foreground w-full dark:data-active:border-transparent"
        >
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVerticalWithIcons = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"
  import { BookIcon, HeartIcon, GiftIcon } from "lucide-svelte"

  const tabs = [
    { name: "Explore", value: "explore", icon: BookIcon, content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", icon: HeartIcon, content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", icon: GiftIcon, content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="h-full">
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="flex w-full items-center justify-start gap-1.5 px-2.5 sm:px-3">
          <svelte:component this={tab.icon} />
          {tab.name}
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`

export const TabsVerticalWithBadge = `<script lang="ts">
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "@polyui/svelte/tabs"
  import { Badge } from "@polyui/svelte/badge"

  const tabs = [
    { name: "Explore", value: "explore", count: 8, content: "Discover fresh ideas, trending topics, and hidden gems curated just for you." },
    { name: "Favorites", value: "favorites", count: 3, content: "All your favorites are saved here. Revisit articles and moments you love." },
    { name: "Surprise", value: "surprise", count: 6, content: "Surprise! Here's something unexpected—a fun fact, a quirky tip, or a daily challenge." },
  ]
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="explore" orientation="vertical">
    <TabsList class="h-full gap-1.5">
      {#each tabs as tab}
        <TabsTrigger value={tab.value} class="flex w-full items-center justify-start gap-1.5 px-2.5 sm:px-3">
          {tab.name}
          <Badge class="h-5 min-w-5 px-1 tabular-nums">{tab.count}</Badge>
        </TabsTrigger>
      {/each}
    </TabsList>
    {#each tabs as tab}
      <TabsContent value={tab.value}>
        <p class="text-muted-foreground text-sm">{tab.content}</p>
      </TabsContent>
    {/each}
  </Tabs>
</div>`
