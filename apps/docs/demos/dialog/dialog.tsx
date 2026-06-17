"use client"

import { useId } from "react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@polyui/react/dialog"
import { Button } from "@polyui/react/button"
import { Input } from "@polyui/react/input"
import { Label } from "@polyui/react/label"
import { Avatar, AvatarFallback, AvatarImage } from "@polyui/react/avatar"
import { Checkbox } from "@polyui/react/checkbox"
import { RadioGroup, RadioGroupItem } from "@polyui/react/radio-group"
import { Textarea } from "@polyui/react/textarea"
import { TriangleAlertIcon, UploadIcon, UserPlusIcon, LogInIcon } from "lucide-react"

// ---------------------------------------------------------------------------
// 01 – Basic confirmation dialog
// ---------------------------------------------------------------------------
function DialogBasic() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Basic Dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your data from our
            servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button>Continue</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 02 – With icon (update notification)
// ---------------------------------------------------------------------------
function DialogWithIcon() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">With Icon</Button>} />
      <DialogContent>
        <DialogHeader>
          <div className="mb-4 flex size-9 items-center justify-center rounded-full bg-sky-600/10 dark:bg-sky-400/10">
            <UploadIcon className="size-4 text-sky-600 dark:text-sky-400" />
          </div>
          <DialogTitle>New Update Available</DialogTitle>
          <DialogDescription>
            A new update is available for your application. Please update to the latest version to enjoy new features.
          </DialogDescription>
          <ol className="text-muted-foreground mt-4 flex list-decimal flex-col gap-2 pl-6 text-sm">
            <li>New analytics widgets for daily/weekly metrics</li>
            <li>Simplified navigation menu</li>
            <li>Dark mode support</li>
            <li>Follow-up meeting scheduled for next Tuesday</li>
          </ol>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button className="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400">
            Update Now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 03 – Destructive delete (centered icon)
// ---------------------------------------------------------------------------
function DialogDestructive() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Destructive</Button>} />
      <DialogContent>
        <DialogHeader className="items-center">
          <div className="bg-destructive/10 mx-auto mb-2 flex size-12 items-center justify-center rounded-full">
            <TriangleAlertIcon className="text-destructive size-6" />
          </div>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription className="text-center">
            This action cannot be undone. This will permanently delete your account and remove your data from our
            servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 04 – Form Dialog (edit profile)
// ---------------------------------------------------------------------------
function DialogEditProfile() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Edit Profile</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="dlg-name">Name</Label>
            <Input id="dlg-name" defaultValue="Pedro Duarte" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dlg-username">Username</Label>
            <Input id="dlg-username" defaultValue="@peduarte" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 05 – Subscribe Dialog
// ---------------------------------------------------------------------------
function DialogSubscribe() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Subscribe</Button>} />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl">Subscribe for latest updates</DialogTitle>
          <DialogDescription className="text-base">
            Subscribe to our blog to stay updated with the latest posts and news. Simply enter your email address and
            click &apos;Subscribe&apos;.
          </DialogDescription>
        </DialogHeader>
        <form className="flex gap-4">
          <div className="grid grow gap-3">
            <Label htmlFor="sub-email">Email</Label>
            <Input type="email" id="sub-email" placeholder="example@gmail.com" required />
          </div>
          <Button type="submit" className="self-end">
            Subscribe
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 06 – Invite Friends
// ---------------------------------------------------------------------------
const friends = [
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
]

function DialogInvite() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Invite Friends</Button>} />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">Invite new members</DialogTitle>
        </DialogHeader>
        <form className="flex gap-4 max-sm:flex-col">
          <div className="grid grow gap-3">
            <Label htmlFor="invite-email">Email</Label>
            <Input type="email" id="invite-email" placeholder="example@gmail.com" required />
          </div>
          <Button type="submit" className="sm:self-end">
            Send Invite
          </Button>
        </form>
        <p className="mt-2 font-medium">Invite Friends</p>
        <ul className="space-y-4">
          {friends.map((item, index) => (
            <li key={index} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                  <span>{item.name}</span>
                  <span className="text-muted-foreground truncate text-sm">{item.mail}</span>
                </div>
              </div>
              <Button
                size="sm"
                className="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400"
              >
                <UserPlusIcon className="size-4" />
                Invite
              </Button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 07 – Terms & Conditions
// ---------------------------------------------------------------------------
function DialogTerms() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Terms & Conditions</Button>} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="border-b pb-3">Terms and Conditions</DialogTitle>
        </DialogHeader>
        <div className="text-muted-foreground py-2 text-sm">
          <ol className="flex list-decimal flex-col gap-2 pl-4">
            <li>
              <strong className="text-foreground">Eligibility:</strong> You must be at least 18 years old to use this
              service.
            </li>
            <li>
              <strong className="text-foreground">Account Responsibility:</strong> You are responsible for maintaining
              the confidentiality of your account and password.
            </li>
            <li>
              <strong className="text-foreground">Usage:</strong> Do not misuse or attempt to disrupt the service.
            </li>
            <li>
              <strong className="text-foreground">Data Collection:</strong> We collect and use your data as described in
              our Privacy Policy.
            </li>
            <li>
              <strong className="text-foreground">Modifications:</strong> We reserve the right to update or modify these
              terms at any time.
            </li>
          </ol>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>I Agree</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 08 – Sign In Dialog
// ---------------------------------------------------------------------------
function DialogSignIn() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Sign In</Button>} />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader className="items-center">
          <DialogTitle>Sign in with email</DialogTitle>
          <DialogDescription className="text-center">
            Make a new doc to bring your words, data and teams together. For free.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="signin-email">Email</Label>
            <Input type="email" id="signin-email" placeholder="example@gmail.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="signin-password">Password</Label>
            <Input type="password" id="signin-password" placeholder="Password" />
          </div>
          <Button className="w-full">Get Started</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 09 – Sign Up Dialog (gradient background)
// ---------------------------------------------------------------------------
function DialogSignUp() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Sign Up</Button>} />
      <DialogContent className="to-popover bg-gradient-to-b from-green-100 to-40% sm:max-w-sm dark:from-green-900">
        <DialogHeader className="items-center">
          <DialogTitle>Sign Up</DialogTitle>
          <DialogDescription>Start your 60-day free trial now.</DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="signup-first">First Name</Label>
              <Input id="signup-first" placeholder="John" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="signup-last">Last Name</Label>
              <Input id="signup-last" placeholder="Doe" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input type="email" id="signup-email" placeholder="example@gmail.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input type="password" id="signup-password" placeholder="Password" />
          </div>
          <Button className="bg-green-600 text-white hover:bg-green-600 dark:bg-green-400 dark:hover:bg-green-400 w-full">
            Start your trial
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 10 – Refer & Earn
// ---------------------------------------------------------------------------
const referAvatars = [
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png", fallback: "OS", name: "Olivia Sparks" },
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png", fallback: "HL", name: "Howard Lloyd" },
  { src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png", fallback: "HR", name: "Hallie Richards" },
]

function DialogReferAndEarn() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Refer &amp; Earn</Button>} />
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xl">Refers &amp; Earn AI Credits</DialogTitle>
          <DialogDescription className="text-base">
            Get 5 AI credits per successful referral sign up. Use AI credits to get AskFred insights, custom meetings
            notes, automated soundbites etc.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-4">
          <div className="grid grow gap-3">
            <Label htmlFor="refer-email">Refer by email</Label>
            <Input type="text" id="refer-email" placeholder="Emails, separated by commas or tab" />
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="refer-terms" />
            <Label htmlFor="refer-terms">Refer 13 people from acme.com</Label>
          </div>
          <div className="flex -space-x-2">
            {referAvatars.map((avatar, index) => (
              <Avatar key={index} className="ring-background ring-2">
                <AvatarImage src={avatar.src} alt={avatar.name} />
                <AvatarFallback className="text-xs">{avatar.fallback}</AvatarFallback>
              </Avatar>
            ))}
            <Avatar className="ring-background ring-2">
              <AvatarFallback className="text-xs">+10</AvatarFallback>
            </Avatar>
          </div>
          <DialogFooter className="sm:justify-end">
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Refer</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 11 – Rating Dialog
// ---------------------------------------------------------------------------
const ratingItems = [
  { value: "1", label: "Angry", icon: "😡" },
  { value: "2", label: "Sad", icon: "🙁" },
  { value: "3", label: "Neutral", icon: "🙂" },
  { value: "4", label: "Happy", icon: "😁" },
  { value: "5", label: "Laughing", icon: "🤩" },
]

function DialogRating() {
  const id = useId()
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Rating</Button>} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Help us improve our product for you</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 pt-4">
          <fieldset className="space-y-4">
            <legend className="text-foreground text-sm leading-none font-medium">
              How would you like to describe your experience with the app today?
            </legend>
            <RadioGroup className="flex gap-1.5" defaultValue="5">
              {ratingItems.map((rating) => (
                <label
                  key={`${id}-${rating.value}`}
                  className="border-input relative flex size-9 cursor-pointer flex-col items-center justify-center rounded-full border text-center text-xl shadow-xs transition-[color,box-shadow] outline-none has-focus-visible:border-sky-600 has-focus-visible:ring-[3px] has-focus-visible:ring-sky-600/50 has-data-[state=checked]:border-sky-600 has-data-[state=checked]:bg-sky-600/10 dark:has-focus-visible:border-sky-400 dark:has-data-[state=checked]:border-sky-400 dark:has-data-[state=checked]:bg-sky-400/10"
                >
                  <RadioGroupItem
                    id={`${id}-${rating.value}`}
                    value={rating.value}
                    className="sr-only after:absolute after:inset-0"
                  />
                  {rating.icon}
                </label>
              ))}
            </RadioGroup>
          </fieldset>
          <div className="grid grow gap-3">
            <Textarea placeholder="Type your message here." id="rating-message" />
            <p className="text-muted-foreground text-sm">500/500 characters left</p>
          </div>
          <div className="flex gap-3">
            <Checkbox id="rating-consent" />
            <Label htmlFor="rating-consent">I consent to Shadcn Studio contacting me based on my feedback</Label>
          </div>
          <DialogFooter className="sm:justify-end">
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Submit</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 13 – Sign Up v2 (with Google login)
// ---------------------------------------------------------------------------
function DialogSignUpV2() {
  const id = useId()
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Sign Up v2</Button>} />
      <DialogContent className="to-popover bg-gradient-to-b from-green-100 to-40% sm:max-w-sm dark:from-green-900">
        <DialogHeader className="items-center">
          <DialogTitle>Sign Up</DialogTitle>
          <DialogDescription>Start your 60-day free trial now.</DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="su2-first">First Name</Label>
              <Input id="su2-first" placeholder="John" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="su2-last">Last Name</Label>
              <Input id="su2-last" placeholder="Doe" />
            </div>
          </div>
          <div className="grid gap-3">
            <Label htmlFor="su2-email">Email</Label>
            <Input type="email" id="su2-email" placeholder="example@gmail.com" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="su2-password">Password</Label>
            <Input type="password" id="su2-password" placeholder="Password" />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id={id}
              defaultChecked
              className="data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600 dark:data-[state=checked]:border-green-400 dark:data-[state=checked]:bg-green-400"
            />
            <Label htmlFor={id} className="gap-1">
              I agree with{" "}
              <a href="#" className="underline hover:no-underline">
                condition
              </a>{" "}
              and{" "}
              <a href="#" className="underline hover:no-underline">
                privacy policy
              </a>
            </Label>
          </div>
        </form>
        <DialogFooter className="pt-4 sm:flex-col">
          <Button className="bg-green-600 text-white hover:bg-green-600 dark:bg-green-400 dark:hover:bg-green-400">
            Start your trial
          </Button>
          <div className="before:bg-border after:bg-border flex items-center gap-4 before:h-px before:flex-1 after:h-px after:flex-1">
            <span className="text-muted-foreground text-xs">Or</span>
          </div>
          <Button variant="outline">
            <img
              src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
              alt="Google Icon"
              className="size-5"
            />
            <span className="flex justify-center">Continue with Google</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 14 – Sign In v2 (with social logins)
// ---------------------------------------------------------------------------
function DialogSignInV2() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Sign In v2</Button>} />
      <DialogContent className="to-popover bg-gradient-to-b from-sky-100 to-40% sm:max-w-sm dark:from-sky-900">
        <DialogHeader className="items-center">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-sky-600/10 dark:bg-sky-400/10">
            <LogInIcon className="size-6 text-sky-600 dark:text-sky-400" />
          </div>
          <DialogTitle>Sign in with email</DialogTitle>
          <DialogDescription className="text-center">
            Make a new doc to bring your words, data and teams together. For free.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4">
          <div className="grid gap-3">
            <Label htmlFor="si2-email">Email</Label>
            <Input type="email" id="si2-email" placeholder="example@gmail.com" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="si2-password">Password</Label>
            <Input type="password" id="si2-password" placeholder="Password" />
          </div>
        </form>
        <DialogFooter className="space-y-2 pt-4 sm:flex-col">
          <Button className="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400">
            Get Started
          </Button>
          <div className="before:bg-border after:bg-border flex items-center gap-4 before:h-px before:flex-1 after:h-px after:flex-1">
            <span className="text-muted-foreground text-xs">Or sign in with</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="outline" className="flex-1">
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/google-icon.png?width=20&height=20&format=auto"
                alt="Google"
                className="size-5"
              />
            </Button>
            <Button variant="outline" className="flex-1">
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/twitter-icon.png?width=20&height=20&format=auto"
                alt="X"
                className="size-5 dark:invert"
              />
            </Button>
            <Button variant="outline" className="flex-1">
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/facebook-icon.png?width=20&height=20&format=auto"
                alt="Facebook"
                className="size-5"
              />
            </Button>
            <Button variant="outline" className="flex-1">
              <img
                src="https://cdn.shadcnstudio.com/ss-assets/brand-logo/github-icon.png?width=20&height=20&format=auto"
                alt="GitHub"
                className="size-5 dark:invert"
              />
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 15 – Invite Friends v2 (more friends)
// ---------------------------------------------------------------------------
const moreF = [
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
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    fallback: "CB",
    name: "Corey Bergson",
    mail: "coreybergson@gmail.com",
  },
  {
    src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
    fallback: "JL",
    name: "James Lubin",
    mail: "jameslubin@gmail.com",
  },
]

function DialogInviteV2() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Invite v2</Button>} />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-center">
          <DialogTitle className="text-xl">Invite new members</DialogTitle>
        </DialogHeader>
        <form className="flex gap-4 max-sm:flex-col">
          <div className="grid gap-3">
            <Label htmlFor="inv2-email">Email</Label>
            <Input type="email" id="inv2-email" placeholder="example@gmail.com" />
          </div>
          <Button type="submit" className="sm:self-end">
            Send Invite
          </Button>
        </form>
        <p className="mt-2">Invite Friends</p>
        <ul className="space-y-4">
          {moreF.map((item, index) => (
            <li key={index} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarImage src={item.src} alt={item.name} />
                  <AvatarFallback className="text-xs">{item.fallback}</AvatarFallback>
                </Avatar>
                <div className="flex flex-1 flex-col overflow-hidden">
                  <span>{item.name}</span>
                  <span className="text-muted-foreground truncate text-sm">{item.mail}</span>
                </div>
              </div>
              <Button
                size="sm"
                className="bg-sky-600 text-white hover:bg-sky-600 dark:bg-sky-400 dark:hover:bg-sky-400"
              >
                <UserPlusIcon className="size-4" />
                Invite
              </Button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}

// ---------------------------------------------------------------------------
// 16–23 – Positioning series (8 variants)
// ---------------------------------------------------------------------------
function makeEditProfileDialog(label: string, contentClass: string) {
  return function EditProfilePositioned() {
    return (
      <Dialog>
        <DialogTrigger render={<Button variant="outline">{label}</Button>} />
        <DialogContent className={contentClass}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor={`pos-name-${label}`}>Name</Label>
              <Input id={`pos-name-${label}`} defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor={`pos-user-${label}`}>Username</Label>
              <Input id={`pos-user-${label}`} defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }
}

const DialogTopLeft = makeEditProfileDialog(
  "Top left",
  "sm:top-0 sm:left-0 sm:m-6 sm:max-w-[425px] sm:translate-x-0 sm:translate-y-0"
)
const DialogTop = makeEditProfileDialog("Top", "top-0 mt-6 translate-y-0 sm:max-w-[425px]")
const DialogTopRight = makeEditProfileDialog(
  "Top right",
  "sm:top-0 sm:right-0 sm:left-auto sm:m-6 sm:max-w-[425px] sm:translate-x-0 sm:translate-y-0"
)
const DialogMiddleLeft = makeEditProfileDialog("Middle left", "sm:left-0 sm:ml-6 sm:max-w-[425px] sm:translate-x-0")
const DialogMiddleRight = makeEditProfileDialog(
  "Middle right",
  "sm:right-0 sm:left-auto sm:mr-6 sm:max-w-[425px] sm:translate-x-0"
)
const DialogBottomLeft = makeEditProfileDialog(
  "Bottom left",
  "sm:top-auto sm:bottom-0 sm:left-0 sm:m-6 sm:max-w-[425px] sm:translate-x-0 sm:translate-y-0"
)
const DialogBottom = makeEditProfileDialog("Bottom", "top-auto bottom-0 mb-6 translate-y-0 sm:max-w-[425px]")
const DialogBottomRight = makeEditProfileDialog(
  "Bottom right",
  "sm:top-auto sm:right-0 sm:bottom-0 sm:left-auto sm:m-6 sm:max-w-[425px] sm:translate-x-0 sm:translate-y-0"
)

// ---------------------------------------------------------------------------
// 24–26 – Animation series
// ---------------------------------------------------------------------------
function makeAnimatedDialog(label: string, contentClass: string) {
  return function AnimatedDialog() {
    return (
      <Dialog>
        <DialogTrigger render={<Button variant="outline">{label}</Button>} />
        <DialogContent className={contentClass}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile here. Click save when you&apos;re done.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor={`anim-name-${label}`}>Name</Label>
              <Input id={`anim-name-${label}`} defaultValue="Pedro Duarte" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor={`anim-user-${label}`}>Username</Label>
              <Input id={`anim-user-${label}`} defaultValue="@peduarte" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }
}

const DialogSlideToTop = makeAnimatedDialog(
  "Slide to top",
  "data-open:!zoom-in-100 data-open:slide-in-from-bottom-20 sm:max-w-[425px]"
)
const DialogSlideToRight = makeAnimatedDialog(
  "Slide to right",
  "data-open:!zoom-in-100 data-open:slide-in-from-left-20 sm:max-w-[425px]"
)
const DialogZoomIn = makeAnimatedDialog("Zoom in", "data-open:!zoom-in-0 sm:max-w-[425px]")

// ---------------------------------------------------------------------------
export function DialogBasicDemos() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Basic Dialogs</p>
      <div className="flex flex-wrap gap-3">
        <DialogBasic />
        <DialogWithIcon />
        <DialogDestructive />
        <DialogEditProfile />
        <DialogSubscribe />
        <DialogInvite />
        <DialogTerms />
        <DialogSignIn />
        <DialogSignUp />
      </div>
    </div>
  )
}

export function DialogRichContent() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Rich Content</p>
      <div className="flex flex-wrap gap-3">
        <DialogReferAndEarn />
        <DialogRating />
        <DialogSignInV2 />
        <DialogSignUpV2 />
        <DialogInviteV2 />
      </div>
    </div>
  )
}

export function DialogPositioning() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Positioning</p>
      <div className="flex flex-wrap gap-3">
        <DialogTopLeft />
        <DialogTop />
        <DialogTopRight />
        <DialogMiddleLeft />
        <DialogMiddleRight />
        <DialogBottomLeft />
        <DialogBottom />
        <DialogBottomRight />
      </div>
    </div>
  )
}

export function DialogAnimations() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Animations</p>
      <div className="flex flex-wrap gap-3">
        <DialogSlideToTop />
        <DialogSlideToRight />
        <DialogZoomIn />
      </div>
    </div>
  )
}
