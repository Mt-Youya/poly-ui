// @ts-nocheck — docs display only, not run in Next.js React environment
import { Alert, AlertTitle, AlertDescription } from "@polyui/solid/alert"
import { Button } from "@polyui/solid/button"
import {
  CircleAlertIcon,
  FileWarningIcon,
  UserCheckIcon,
  UserRoundXIcon,
  ArrowRightIcon,
  BellIcon,
  UploadIcon,
  TriangleAlertIcon,
  CheckCheckIcon,
} from "lucide-solid"

export function AlertBasic() {
  return (
    <div class="flex flex-col gap-3 w-full max-w-lg">
      <Alert>
        <CircleAlertIcon />
        <AlertTitle>New message</AlertTitle>
      </Alert>

      <Alert>
        <CircleAlertIcon />
        <AlertTitle>New message</AlertTitle>
        <AlertDescription>You have 3 unread messages.</AlertDescription>
      </Alert>

      <Alert class="flex items-center justify-between">
        <div class="flex size-8 shrink-0 items-center justify-center rounded-sm bg-muted text-sm font-medium text-muted-foreground">
          HR
        </div>
        <div class="flex-1 flex-col justify-center gap-1 px-3">
          <AlertTitle class="flex-1">Sara replied</AlertTitle>
          <AlertDescription>You have 3 unread messages.</AlertDescription>
        </div>
        <CircleAlertIcon class="shrink-0" />
      </Alert>

      <Alert class="flex items-center justify-between [&>svg]:translate-y-0">
        <CircleAlertIcon />
        <AlertTitle class="flex-1">New message</AlertTitle>
        <Button variant="outline" class="h-7 cursor-pointer rounded-md px-2">
          Open
        </Button>
      </Alert>

      <Alert class="flex items-center justify-between border-sky-600/30 bg-sky-600/5 text-sky-600 dark:border-sky-400/35 dark:bg-sky-400/5 dark:text-sky-400 [&>svg]:translate-y-0">
        <CircleAlertIcon />
        <AlertTitle class="flex-1">New message</AlertTitle>
        <Button
          variant="outline"
          class="h-7 cursor-pointer rounded-md border-sky-600/40 px-2 text-sky-600! hover:bg-sky-600/10 dark:border-sky-400/45 dark:text-sky-400! dark:hover:bg-sky-400/10"
        >
          Link
          <ArrowRightIcon />
        </Button>
      </Alert>

      <Alert>
        <AlertTitle>New message</AlertTitle>
      </Alert>

      <Alert>
        <CircleAlertIcon />
        <AlertTitle>Creating account</AlertTitle>
        <AlertDescription>Please fill in your details to continue.</AlertDescription>
      </Alert>
    </div>
  )
}

export function AlertOutlineColored() {
  return (
    <div class="flex flex-col gap-3 w-full max-w-lg">
      <Alert class="border-sky-600/30 bg-sky-600/5 text-sky-600 dark:border-sky-400/35 dark:bg-sky-400/5 dark:text-sky-400">
        <CircleAlertIcon />
        <AlertTitle>Verify your email</AlertTitle>
        <AlertDescription class="text-sky-600/80 dark:text-sky-400/80">
          A confirmation link has been sent to your email.
        </AlertDescription>
      </Alert>

      <Alert class="border-green-600/30 bg-green-600/5 text-green-600 dark:border-green-400/35 dark:bg-green-400/5 dark:text-green-400">
        <CheckCheckIcon />
        <AlertTitle>Account created</AlertTitle>
        <AlertDescription class="text-green-600/80 dark:text-green-400/80">
          You're all set! Welcome aboard.
        </AlertDescription>
      </Alert>

      <Alert class="border-amber-600/30 bg-amber-600/5 text-amber-600 dark:border-amber-400/35 dark:bg-amber-400/5 dark:text-amber-400">
        <CircleAlertIcon />
        <AlertTitle>Password too weak</AlertTitle>
        <AlertDescription class="text-amber-600/80 dark:text-amber-400/80">
          Use at least 8 characters with letters and numbers.
        </AlertDescription>
      </Alert>

      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Something went wrong</AlertTitle>
      </Alert>

      <Alert variant="destructive" class="border-destructive/50">
        <TriangleAlertIcon />
        <AlertTitle>Payment failed</AlertTitle>
      </Alert>
    </div>
  )
}

export function AlertSoft() {
  return (
    <div class="flex flex-col gap-3 w-full max-w-lg">
      <Alert class="bg-primary/10 border-none">
        <CircleAlertIcon />
        <AlertTitle>Allowed file types</AlertTitle>
        <AlertDescription>Only PNG, JPG, and PDF files are accepted.</AlertDescription>
      </Alert>

      <Alert class="border-none bg-sky-600/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400">
        <CircleAlertIcon />
        <AlertTitle>Allowed file types</AlertTitle>
        <AlertDescription class="text-sky-600/80 dark:text-sky-400/80">
          Only PNG, JPG, and PDF files are accepted.
        </AlertDescription>
      </Alert>

      <Alert class="border-none bg-green-600/10 text-green-600 dark:bg-green-400/10 dark:text-green-400">
        <CheckCheckIcon />
        <AlertTitle>File uploaded</AlertTitle>
        <AlertDescription class="text-green-600/80 dark:text-green-400/80">
          Your file has been uploaded successfully.
        </AlertDescription>
      </Alert>

      <Alert class="border-none bg-amber-600/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-400">
        <CircleAlertIcon />
        <AlertTitle>File too large</AlertTitle>
        <AlertDescription class="text-amber-600/80 dark:text-amber-400/80">Maximum file size is 10MB.</AlertDescription>
      </Alert>

      <Alert class="bg-destructive/10 text-destructive border-none">
        <TriangleAlertIcon />
        <AlertTitle>Upload failed</AlertTitle>
        <AlertDescription class="text-destructive/80">
          An error occurred while uploading. Please try again.
        </AlertDescription>
      </Alert>
    </div>
  )
}

export function AlertSolidStyle() {
  return (
    <div class="flex flex-col gap-3 w-full max-w-lg">
      <Alert class="bg-primary text-primary-foreground border-none">
        <CircleAlertIcon />
        <AlertTitle>Editing profile</AlertTitle>
        <AlertDescription class="text-primary-foreground/80">
          Your changes will be saved automatically.
        </AlertDescription>
      </Alert>

      <Alert class="border-none bg-green-600 text-white dark:bg-green-400">
        <CheckCheckIcon />
        <AlertTitle>Profile updated</AlertTitle>
        <AlertDescription class="text-white/80">Your profile has been updated successfully.</AlertDescription>
      </Alert>

      <Alert class="border-none bg-amber-600 text-white dark:bg-amber-400">
        <CircleAlertIcon />
        <AlertTitle>Details missing</AlertTitle>
        <AlertDescription class="text-white/80">Please fill in all required fields.</AlertDescription>
      </Alert>

      <Alert class="border-none bg-sky-600 text-white dark:bg-sky-400">
        <CircleAlertIcon />
        <AlertTitle>Profile visible</AlertTitle>
        <AlertDescription class="text-white/80">Your profile is now publicly visible.</AlertDescription>
      </Alert>

      <Alert class="bg-destructive dark:bg-destructive/60 border-none text-white">
        <TriangleAlertIcon />
        <AlertTitle>Couldn't save</AlertTitle>
        <AlertDescription class="text-white/80">An error prevented your changes from being saved.</AlertDescription>
      </Alert>
    </div>
  )
}

export function AlertSpecial() {
  return (
    <div class="flex flex-col gap-3 w-full max-w-lg">
      <Alert class="flex items-stretch p-0">
        <div class="bg-destructive/10 text-destructive flex items-center rounded-l-lg border-r p-2">
          <FileWarningIcon class="size-4" />
        </div>
        <AlertTitle class="p-3">Virus detected in file</AlertTitle>
      </Alert>

      <Alert class="flex items-center gap-3">
        <div class="flex size-8 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive dark:bg-destructive/20">
          <FileWarningIcon class="size-4" />
        </div>
        <AlertTitle>Virus detected in file</AlertTitle>
      </Alert>

      <Alert class="bg-primary text-primary-foreground flex justify-between border-none">
        <CircleAlertIcon />
        <div class="flex flex-1 flex-col gap-4">
          <div class="flex-1 flex-col justify-center gap-1">
            <AlertTitle>New update available</AlertTitle>
            <AlertDescription class="text-primary-foreground/80">Version 2.0.1 is ready to install.</AlertDescription>
          </div>
          <div class="flex items-center gap-4">
            <Button class="bg-secondary/10 hover:bg-secondary/20 h-7 cursor-pointer rounded-md px-2">
              Skip update
            </Button>
            <Button variant="secondary" class="h-7 cursor-pointer rounded-md px-2">
              Install now
            </Button>
          </div>
        </div>
      </Alert>

      <Alert class="flex justify-between">
        <UploadIcon />
        <div class="flex flex-1 flex-col gap-4">
          <div class="flex-1 flex-col justify-center gap-1">
            <AlertTitle>Uploading file</AlertTitle>
            <AlertDescription>Please wait while your file is being uploaded.</AlertDescription>
          </div>
          <div class="h-1.5 w-full overflow-hidden rounded-full bg-sky-600/20">
            <div class="h-full w-1/2 rounded-full bg-sky-600 dark:bg-sky-400" />
          </div>
        </div>
      </Alert>

      <Alert class="border-accent-foreground/20 bg-accent text-accent-foreground flex justify-between">
        <CircleAlertIcon />
        <div class="flex flex-1 flex-col gap-1">
          <AlertTitle>Verify your email</AlertTitle>
          <AlertDescription class="text-accent-foreground/60">
            A confirmation link has been sent to your email.
          </AlertDescription>
        </div>
      </Alert>

      <Alert class="rounded-md border-l-4 border-green-600 bg-green-600/10 text-green-600 dark:border-green-400 dark:bg-green-400/10 dark:text-green-400">
        <UserCheckIcon />
        <AlertTitle>Request approved</AlertTitle>
      </Alert>

      <Alert class="border-destructive bg-destructive/10 text-destructive rounded-none border-0 border-l-4">
        <UserRoundXIcon />
        <AlertTitle>Request denied</AlertTitle>
      </Alert>

      <Alert>
        <BellIcon />
        <AlertTitle>System notification</AlertTitle>
        <AlertDescription>Your system maintenance is scheduled for tonight.</AlertDescription>
      </Alert>
    </div>
  )
}
