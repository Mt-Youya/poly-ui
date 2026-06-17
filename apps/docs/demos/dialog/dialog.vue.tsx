// @ts-nocheck — Vue TSX, docs display only
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@polyui/vue/dialog"
import { Button } from "@polyui/vue/button"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/vue/avatar"
import { Input } from "@polyui/vue/input"
import { Label } from "@polyui/vue/label"
import { UserPlusIcon, LogInIcon } from "lucide-vue-next"

export function DialogBasicDemos() {
  return (
    <div class="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Basic Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Destructive</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader class="items-center">
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription class="text-center">
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive">Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Edit Profile</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
          </DialogHeader>
          <div class="grid gap-4">
            <div class="grid gap-2">
              <label for="dlg-name-vue">Name</label>
              <input id="dlg-name-vue" value="Pedro Duarte" class="border rounded px-3 py-2 text-sm" />
            </div>
            <div class="grid gap-2">
              <label for="dlg-username-vue">Username</label>
              <input id="dlg-username-vue" value="@peduarte" class="border rounded px-3 py-2 text-sm" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Terms &amp; Conditions</Button>
        </DialogTrigger>
        <DialogContent class="sm:max-w-md">
          <DialogHeader>
            <DialogTitle class="border-b pb-3">Terms and Conditions</DialogTitle>
          </DialogHeader>
          <div class="text-muted-foreground py-2 text-sm">
            <ol class="flex list-decimal flex-col gap-2 pl-4">
              <li>
                <strong class="text-foreground">Eligibility:</strong> You must be at least 18 years old to use this
                service.
              </li>
              <li>
                <strong class="text-foreground">Account Responsibility:</strong> You are responsible for maintaining the
                confidentiality of your account and password.
              </li>
              <li>
                <strong class="text-foreground">Usage:</strong> Do not misuse or attempt to disrupt the service.
              </li>
              <li>
                <strong class="text-foreground">Data Collection:</strong> We collect and use your data as described in
                our Privacy Policy.
              </li>
              <li>
                <strong class="text-foreground">Modifications:</strong> We reserve the right to update or modify these
                terms at any time.
              </li>
            </ol>
          </div>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose as-child>
              <Button>I Agree</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function DialogRichContent() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground tracking-widest uppercase">Rich Content</p>
      <div class="flex flex-wrap gap-3">
        {/* Refer & Earn */}
        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Refer &amp; Earn</Button>
          </DialogTrigger>
          <DialogContent class="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle class="text-xl">Refers &amp; Earn AI Credits</DialogTitle>
              <DialogDescription class="text-base">
                Get 5 AI credits per successful referral sign up. Use AI credits to get AskFred insights, custom
                meetings notes, automated soundbites etc.
              </DialogDescription>
            </DialogHeader>
            <div class="flex flex-col gap-4 pt-4">
              <div class="grid grow gap-3">
                <Label for="refer-email-vue">Refer by email</Label>
                <Input type="text" id="refer-email-vue" placeholder="Emails, separated by commas or tab" />
              </div>
              <div class="flex -space-x-2">
                <Avatar class="ring-background ring-2">
                  <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png" alt="Olivia Sparks" />
                  <AvatarFallback class="text-xs">OS</AvatarFallback>
                </Avatar>
                <Avatar class="ring-background ring-2">
                  <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png" alt="Howard Lloyd" />
                  <AvatarFallback class="text-xs">HL</AvatarFallback>
                </Avatar>
                <Avatar class="ring-background ring-2">
                  <AvatarImage src="https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png" alt="Hallie Richards" />
                  <AvatarFallback class="text-xs">HR</AvatarFallback>
                </Avatar>
                <Avatar class="ring-background ring-2">
                  <AvatarFallback class="text-xs">+10</AvatarFallback>
                </Avatar>
              </div>
              <DialogFooter class="sm:justify-end">
                <DialogClose as-child>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Refer</Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>

        {/* Sign In v2 */}
        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Sign In v2</Button>
          </DialogTrigger>
          <DialogContent class="to-popover bg-gradient-to-b from-sky-100 to-40% sm:max-w-sm dark:from-sky-900">
            <DialogHeader class="items-center">
              <div class="mb-4 flex size-12 items-center justify-center rounded-full bg-sky-600/10 dark:bg-sky-400/10">
                <LogInIcon class="size-6 text-sky-600 dark:text-sky-400" />
              </div>
              <DialogTitle>Sign in with email</DialogTitle>
              <DialogDescription class="text-center">
                Make a new doc to bring your words, data and teams together. For free.
              </DialogDescription>
            </DialogHeader>
            <form class="flex flex-col gap-4">
              <div class="grid gap-3">
                <Label for="si2-email-vue">Email</Label>
                <Input type="email" id="si2-email-vue" placeholder="example@gmail.com" />
              </div>
              <div class="grid gap-3">
                <Label for="si2-password-vue">Password</Label>
                <Input type="password" id="si2-password-vue" placeholder="Password" />
              </div>
            </form>
            <DialogFooter class="space-y-2 pt-4 sm:flex-col">
              <Button class="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400">
                Get Started
              </Button>
              <div class="before:bg-border after:bg-border flex items-center gap-4 before:h-px before:flex-1 after:h-px after:flex-1">
                <span class="text-muted-foreground text-xs">Or sign in with</span>
              </div>
              <div class="flex flex-wrap items-center justify-center gap-4">
                <Button variant="outline" class="flex-1">
                  <img
                    src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
                    alt="Google"
                    class="size-5"
                  />
                </Button>
                <Button variant="outline" class="flex-1">
                  <img
                    src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/github-icon.png?width=20&height=20&format=auto"
                    alt="GitHub"
                    class="size-5 dark:invert"
                  />
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Sign Up v2 */}
        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Sign Up v2</Button>
          </DialogTrigger>
          <DialogContent class="to-popover bg-gradient-to-b from-green-100 to-40% sm:max-w-sm dark:from-green-900">
            <DialogHeader class="items-center">
              <DialogTitle>Sign Up</DialogTitle>
              <DialogDescription>Start your 60-day free trial now.</DialogDescription>
            </DialogHeader>
            <form class="flex flex-col gap-4">
              <div class="grid grid-cols-2 gap-4">
                <div class="grid gap-3">
                  <Label for="su2-first-vue">First Name</Label>
                  <Input id="su2-first-vue" placeholder="John" />
                </div>
                <div class="grid gap-3">
                  <Label for="su2-last-vue">Last Name</Label>
                  <Input id="su2-last-vue" placeholder="Doe" />
                </div>
              </div>
              <div class="grid gap-3">
                <Label for="su2-email-vue">Email</Label>
                <Input type="email" id="su2-email-vue" placeholder="example@gmail.com" />
              </div>
              <div class="grid gap-3">
                <Label for="su2-password-vue">Password</Label>
                <Input type="password" id="su2-password-vue" placeholder="Password" />
              </div>
            </form>
            <DialogFooter class="pt-4 sm:flex-col">
              <Button class="bg-green-600 text-white hover:bg-green-600 dark:bg-green-400 dark:hover:bg-green-400">
                Start your trial
              </Button>
              <div class="before:bg-border after:bg-border flex items-center gap-4 before:h-px before:flex-1 after:h-px after:flex-1">
                <span class="text-muted-foreground text-xs">Or</span>
              </div>
              <Button variant="outline">
                <img
                  src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
                  alt="Google Icon"
                  class="size-5"
                />
                <span class="flex justify-center">Continue with Google</span>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Invite Friends v2 */}
        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Invite v2</Button>
          </DialogTrigger>
          <DialogContent class="sm:max-w-lg">
            <DialogHeader class="text-center">
              <DialogTitle class="text-xl">Invite new members</DialogTitle>
            </DialogHeader>
            <form class="flex gap-4 max-sm:flex-col">
              <div class="grid gap-3">
                <Label for="inv2-email-vue">Email</Label>
                <Input type="email" id="inv2-email-vue" placeholder="example@gmail.com" />
              </div>
              <Button type="submit" class="sm:self-end">
                Send Invite
              </Button>
            </form>
            <p class="mt-2">Invite Friends</p>
            <ul class="space-y-4">
              {[
                {
                  src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-1.png",
                  fallback: "CP",
                  name: "Cristofer Press",
                  mail: "cristoferpress@gmail.com",
                },
                {
                  src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
                  fallback: "Ck",
                  name: "Carla Korsgaard",
                  mail: "carlakorsgaard@gmail.com",
                },
                {
                  src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
                  fallback: "HB",
                  name: "Hanna Baptista",
                  mail: "hannabaptista@gmail.com",
                },
                {
                  src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-4.png",
                  fallback: "ZD",
                  name: "Zord Dorwart",
                  mail: "zorddorwart@gmail.com",
                },
              ].map((item, index) => (
                <li key={index} class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <Avatar class="size-10">
                      <AvatarImage src={item.src} alt={item.name} />
                      <AvatarFallback class="text-xs">{item.fallback}</AvatarFallback>
                    </Avatar>
                    <div class="flex flex-1 flex-col overflow-hidden">
                      <span>{item.name}</span>
                      <span class="text-muted-foreground truncate text-sm">{item.mail}</span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    class="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400"
                  >
                    <UserPlusIcon class="size-4" />
                    Invite
                  </Button>
                </li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export function DialogAnimations() {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-mono text-muted-foreground tracking-widest uppercase">Animations</p>
      <div class="flex flex-wrap gap-3">
        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Slide to top</Button>
          </DialogTrigger>
          <DialogContent class="data-open:!zoom-in-100 data-open:slide-in-from-bottom-20 sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose as-child>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Slide to right</Button>
          </DialogTrigger>
          <DialogContent class="data-open:!zoom-in-100 data-open:slide-in-from-left-20 sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose as-child>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger as-child>
            <Button variant="outline">Zoom in</Button>
          </DialogTrigger>
          <DialogContent class="data-open:!zoom-in-0 sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose as-child>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

export function DialogPositioning() {
  return (
    <div class="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Top left</Button>
        </DialogTrigger>
        <DialogContent class="sm:top-0 sm:left-0 sm:m-6 sm:max-w-[425px] sm:translate-x-0 sm:translate-y-0">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Top</Button>
        </DialogTrigger>
        <DialogContent class="top-0 mt-6 translate-y-0 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger as-child>
          <Button variant="outline">Bottom</Button>
        </DialogTrigger>
        <DialogContent class="top-auto bottom-0 mb-6 translate-y-0 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose as-child>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
