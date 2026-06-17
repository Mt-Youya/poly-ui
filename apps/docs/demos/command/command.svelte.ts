/**
 * Svelte SFC code strings — for docs site code display (not runtime)
 * Each named export corresponds to a demo section
 */

export const CommandBasic = `<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandSeparator,
    CommandShortcut,
  } from "@polyui/svelte/command"
</script>

<Command class="rounded-xl border shadow-sm max-w-sm">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Calculator</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem>
        Profile
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem>
        Settings
        <CommandShortcut>⌘S</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

export const CommandWithShortcuts = `<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandSeparator,
    CommandShortcut,
  } from "@polyui/svelte/command"
</script>

<Command class="rounded-xl border shadow-sm max-w-sm">
  <CommandInput placeholder="Search commands..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>
        New File
        <CommandShortcut>⌘N</CommandShortcut>
      </CommandItem>
      <CommandItem>
        Open File
        <CommandShortcut>⌘O</CommandShortcut>
      </CommandItem>
      <CommandItem>
        Save
        <CommandShortcut>⌘S</CommandShortcut>
      </CommandItem>
      <CommandItem>
        Find
        <CommandShortcut>⌘F</CommandShortcut>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Navigation">
      <CommandItem>
        Go to Line
        <CommandShortcut>⌃G</CommandShortcut>
      </CommandItem>
      <CommandItem>
        Go to Symbol
        <CommandShortcut>⌘⇧O</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

export const CommandGroups = `<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandSeparator,
  } from "@polyui/svelte/command"
</script>

<Command class="rounded-xl border shadow-sm max-w-sm">
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
      <CommandItem>Calculator</CommandItem>
      <CommandItem>Notes</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem>Profile</CommandItem>
      <CommandItem>Billing</CommandItem>
      <CommandItem>Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`

export const CommandWithDialog = `<script lang="ts">
  import {
    Command,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
  } from "@polyui/svelte/command"

  let open = $state(false)

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      open = !open
    }
  }
</script>

<svelte:window on:keydown={handleKeydown} />

<button onclick={() => (open = true)}>Open Command Palette</button>

{#if open}
  <div class="fixed inset-0 z-50 flex items-start justify-center pt-24" onclick={() => (open = false)}>
    <Command class="rounded-xl border shadow-sm w-full max-w-sm">
      <CommandInput placeholder="Search for a command..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Home</CommandItem>
          <CommandItem>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  </div>
{/if}`
