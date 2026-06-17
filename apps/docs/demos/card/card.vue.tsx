// @ts-nocheck — Vue TSX, docs display only
import { ref } from "vue"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "@polyui/vue/card"
import { Button } from "@polyui/vue/button"
import { Input } from "@polyui/vue/input"
import { Label } from "@polyui/vue/label"
import { Badge } from "@polyui/vue/badge"
import {
  StarIcon,
  HeartIcon,
  MessageCircleIcon,
  RepeatIcon,
  SendIcon,
  UserPlusIcon,
  EllipsisIcon,
  BadgeCheckIcon,
  XIcon,
  CircleFadingPlusIcon,
} from "lucide-vue-next"
import { cn } from "@polyui/core/lib/utils"

export function CardLogin() {
  return (
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div class="flex flex-col gap-4">
            <div class="grid gap-2">
              <Label for="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" />
            </div>
            <div class="grid gap-2">
              <div class="flex items-center">
                <Label for="password">Password</Label>
                <Button variant="link" size="xs" class="ml-auto h-auto p-0 text-sm">
                  Forgot your password?
                </Button>
              </div>
              <Input id="password" type="password" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter class="flex-col gap-2">
        <Button type="submit" class="w-full">
          Login
        </Button>
        <Button variant="outline" class="w-full">
          Continue with Google
        </Button>
        <p class="mt-2 text-center text-sm text-muted-foreground">
          Don't have an account? &nbsp;
          <Button variant="link" size="xs" class="h-auto p-0">
            Sign up
          </Button>
        </p>
      </CardFooter>
    </Card>
  )
}

export function CardMeetingNotes() {
  return (
    <Card class="max-w-md">
      <CardHeader>
        <CardTitle>Meeting Notes</CardTitle>
        <CardDescription>Transcript from the meeting with the client.</CardDescription>
      </CardHeader>
      <CardContent class="text-sm">
        <p>Client requested dashboard redesign with focus on mobile responsiveness.</p>
        <ol class="mt-4 flex list-decimal flex-col gap-2 pl-6">
          <li>New analytics widgets for daily/weekly metrics</li>
          <li>Simplified navigation menu</li>
          <li>Dark mode support</li>
          <li>Timeline: 6 weeks</li>
          <li>Follow-up meeting scheduled for next Tuesday</li>
        </ol>
      </CardContent>
      <CardFooter>
        <div class="flex -space-x-2 hover:space-x-1">
          {["OS", "HL", "HR", "JW"].map((initials) => (
            <div
              key={initials}
              class="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-background transition-all duration-300"
            >
              {initials}
            </div>
          ))}
        </div>
      </CardFooter>
    </Card>
  )
}

const inviteMembers = [
  { initials: "JA", name: "Jimmy Androson", role: "UI Designer" },
  { initials: "DA", name: "Dean Ambrose", role: "UX Designer" },
  { initials: "AJ", name: "Anita John", role: "Branding" },
]

export function CardInviteMembers() {
  return (
    <Card class="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>
      <CardContent class="grid gap-4 sm:grid-cols-2">
        <div class="flex items-center gap-4">
          <CircleFadingPlusIcon />
          <span class="text-sm font-semibold">Invite Member</span>
        </div>
        {inviteMembers.map((m) => (
          <div key={m.initials} class="flex items-center gap-4">
            <div class="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-medium">
              {m.initials}
            </div>
            <div class="flex flex-col">
              <span class="text-sm font-semibold">{m.name}</span>
              <span class="text-muted-foreground text-sm">{m.role}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function CardBottomImage() {
  return (
    <Card class="max-w-md pb-0">
      <CardHeader>
        <CardTitle>Fluid Gradient Flow</CardTitle>
        <CardDescription>A vibrant and abstract background with smooth gradient curves.</CardDescription>
      </CardHeader>
      <CardContent class="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-1.png?height=280&format=auto"
          alt="Fluid Gradient Flow"
          class="aspect-video h-64 w-full rounded-b-xl object-cover"
        />
      </CardContent>
    </Card>
  )
}

export function CardTopImage() {
  return (
    <Card class="max-w-md pt-0">
      <CardContent class="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-2.png?height=280&format=auto"
          alt="Ethereal Swirl Gradient"
          class="aspect-video h-64 w-full rounded-t-xl object-cover"
        />
      </CardContent>
      <CardHeader>
        <CardTitle>Ethereal Swirl Gradient</CardTitle>
        <CardDescription>Smooth, flowing gradients blending rich reds and blues in an abstract swirl.</CardDescription>
      </CardHeader>
      <CardFooter class="gap-3 max-sm:flex-col max-sm:items-stretch">
        <Button>Explore More</Button>
        <Button variant="outline">Download Now</Button>
      </CardFooter>
    </Card>
  )
}

export function CardHorizontal() {
  return (
    <Card class="max-w-lg py-0 sm:flex-row sm:gap-0">
      <CardContent class="grow px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-3.png"
          alt="Dreamy Colorwave Gradient"
          class="size-full rounded-l-xl object-cover"
        />
      </CardContent>
      <div class="sm:min-w-52">
        <CardHeader class="pt-6">
          <CardTitle>Dreamy Colorwave Gradient</CardTitle>
          <CardDescription>A smooth blend of vibrant pinks, purples, and blues for a magical touch.</CardDescription>
        </CardHeader>
        <CardFooter class="gap-3 py-6">
          <Button class="bg-gradient-to-br from-purple-500 to-pink-500 text-white">Explore More</Button>
        </CardFooter>
      </div>
    </Card>
  )
}

export function CardOverlay() {
  return (
    <Card class="relative max-w-md py-0 before:absolute before:inset-0 before:rounded-xl before:bg-primary/70">
      <CardContent class="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-8.png?width=448&height=280&format=auto"
          alt="Creative Catalyst"
          class="h-64 w-full rounded-xl object-cover"
        />
      </CardContent>
      <div class="absolute inset-0 flex flex-col justify-start pt-6 px-6">
        <CardTitle class="text-primary-foreground">Creative Catalyst</CardTitle>
        <p class="mt-2 text-sm text-primary-foreground/80">
          Step into a world where imagination takes the lead and every pixel tells a story.
        </p>
      </div>
    </Card>
  )
}

export function CardSoftOutline() {
  return (
    <div class="flex flex-wrap gap-4">
      <Card class="bg-primary/20 max-w-md gap-0">
        <CardHeader>
          <CardTitle>Design Throwdown</CardTitle>
        </CardHeader>
        <CardContent class="text-sm text-muted-foreground">
          Where passion, pressure, and pixels collide—push your creativity to the edge and show what you are made of.
        </CardContent>
      </Card>
      <Card class="border-primary max-w-md gap-0 bg-transparent shadow-none">
        <CardHeader>
          <CardTitle>Creative Clash</CardTitle>
        </CardHeader>
        <CardContent class="text-sm text-muted-foreground">
          Step into a space where design skills are tested, ideas come alive, and only the boldest concepts win.
        </CardContent>
      </Card>
    </div>
  )
}

export function CardTestimonial() {
  return (
    <Card class="max-w-md border-none">
      <CardContent class="pt-4 text-sm">
        <p>
          Incredible time-saver! The pre-built components are not only{" "}
          <span class="bg-primary/10 px-0.5">visually appealing but also highly customizable</span>, fitting seamlessly
          into my projects.
        </p>
      </CardContent>
      <CardFooter class="justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-ring">
            SG
          </div>
          <div class="flex flex-col gap-0.5">
            <span class="text-sm font-medium">Sam Green</span>
            <span class="text-xs text-muted-foreground">@SamG11</span>
          </div>
        </div>
        <div class="flex items-center gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <StarIcon
              key={i}
              class="size-4 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400"
            />
          ))}
          <StarIcon class="size-4 stroke-amber-500 dark:stroke-amber-400" />
        </div>
      </CardFooter>
    </Card>
  )
}

const vueTabItems = [
  {
    name: "Home",
    value: "home",
    content: "Welcome to the Home tab! Here, you can explore the latest updates, news, and highlights.",
  },
  {
    name: "Profile",
    value: "profile",
    content: "This is your Profile tab. Manage your personal information and update your account details.",
  },
  {
    name: "Messages",
    value: "messages",
    content: "Messages: Check your recent messages, start new conversations, and stay connected.",
  },
]

export function CardWithTabs() {
  const activeTab = ref("home")
  return (
    <Card class="w-fit">
      <CardContent>
        <div class="w-full max-w-sm">
          <div class="flex border-b">
            {vueTabItems.map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  activeTab.value = tab.value
                }}
                class={cn(
                  "h-10 px-4 text-sm transition-colors",
                  activeTab.value === tab.value
                    ? "border-b-2 border-primary font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <p class="p-4 text-sm text-muted-foreground">
            {vueTabItems.find((t) => t.value === activeTab.value)?.content}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

export function CardTweet() {
  const liked = ref(true)
  return (
    <Card class="max-w-md">
      <CardHeader class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-ring">
            PG
          </div>
          <div class="flex flex-col gap-0.5">
            <CardTitle class="flex items-center gap-1 text-sm">
              Philip George <BadgeCheckIcon class="size-4 fill-sky-600 stroke-white dark:fill-sky-400" />
            </CardTitle>
            <CardDescription>@philip20</CardDescription>
          </div>
        </div>
        <CardAction>
          <div class="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <UserPlusIcon />
              Follow
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Toggle menu">
              <EllipsisIcon />
            </Button>
          </div>
        </CardAction>
      </CardHeader>
      <CardContent class="space-y-4 text-sm">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-6.png?width=350&format=auto"
          alt="Post image"
          class="aspect-video w-full rounded-md object-cover"
        />
        <p>Lost in the colors of the night 🌌✨ — every gradient tells a story worth exploring.</p>
      </CardContent>
      <CardFooter class="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            liked.value = !liked.value
          }}
        >
          <HeartIcon class={cn(liked.value && "fill-destructive stroke-destructive")} />
          2.1K
        </Button>
        <Button variant="ghost" size="sm">
          <MessageCircleIcon />
          1.4K
        </Button>
        <Button variant="ghost" size="sm">
          <RepeatIcon />
          669
        </Button>
        <Button variant="ghost" size="sm">
          <SendIcon />
          1.1K
        </Button>
      </CardFooter>
    </Card>
  )
}

export function CardProduct() {
  const liked = ref(false)
  return (
    <div class="relative max-w-md overflow-hidden rounded-xl bg-gradient-to-r from-neutral-600 to-violet-300 shadow-lg">
      <div class="flex h-56 items-center justify-center">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-11.png?width=300&format=auto"
          alt="Nike Jordan Air Rev"
          class="w-72"
        />
      </div>
      <Button
        size="icon-sm"
        onClick={() => {
          liked.value = !liked.value
        }}
        class="absolute top-4 right-4 rounded-full bg-black/20 hover:bg-black/30"
        aria-label="Like"
      >
        <HeartIcon class={cn(liked.value ? "fill-destructive stroke-destructive" : "stroke-white")} />
      </Button>
      <Card class="border-none">
        <CardHeader>
          <CardTitle>Nike Jordan Air Rev</CardTitle>
          <CardDescription class="flex items-center gap-2">
            <Badge variant="outline" class="rounded-sm">
              EU38
            </Badge>
            <Badge variant="outline" class="rounded-sm">
              Black and White
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent class="text-sm text-muted-foreground">
          Crossing hardwood comfort with off-court flair. '80s-inspired construction with bold details.
        </CardContent>
        <CardFooter class="justify-between gap-3">
          <div class="flex flex-col">
            <span class="text-xs font-medium uppercase text-muted-foreground">Price</span>
            <span class="text-xl font-semibold">$69.99</span>
          </div>
          <Button size="lg">Add to cart</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export function CardDismissibleAction() {
  const visible = ref(true)
  return (
    <>
      {!visible.value ? (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            visible.value = true
          }}
        >
          Show card
        </Button>
      ) : (
        <Card class="relative max-w-lg shadow-none">
          <CardHeader>
            <CardTitle class="text-center">Have a project in mind?</CardTitle>
            <CardAction>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => {
                  visible.value = false
                }}
                class="rounded-full"
                aria-label="Close"
              >
                <XIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent class="flex flex-col gap-4 text-center text-sm text-muted-foreground">
            <p>Let's discuss! Our team is excited to hear about your projects, ideas and questions.</p>
            <Button>Contact Our Team</Button>
          </CardContent>
        </Card>
      )}
    </>
  )
}

const vueGroupCards = [
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/components/card/image-7.png?width=368&format=auto",
    title: "Mystical Blue Swirl",
    desc: "Dive into the depths of an enchanting swirl.",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/components/card/image-4.png?width=368&format=auto",
    title: "Fiery Sunset Gradient",
    desc: "Experience the warmth of a radiant sunset.",
  },
  {
    img: "https://cdn.shadcnstudio.com/ss-assets/components/card/image-5.png?width=368&format=auto",
    title: "Cosmic Blue Waves",
    desc: "Explore the mysteries of the cosmos.",
  },
]

export function CardGroup() {
  return (
    <div class="flex *:rounded-none *:shadow-none max-xl:flex-col max-xl:*:[&:not(:last-child)]:border-b-0 max-xl:*:first:rounded-t-xl max-xl:*:last:rounded-b-xl xl:*:[&:not(:last-child)]:border-r-0 xl:*:first:rounded-l-xl xl:*:last:rounded-r-xl">
      {vueGroupCards.map((card) => (
        <Card key={card.title} class="overflow-hidden pt-0">
          <CardContent class="px-0">
            <img src={card.img} alt={card.title} class="aspect-video w-full object-cover" />
          </CardContent>
          <CardHeader>
            <CardTitle>{card.title}</CardTitle>
            <CardDescription>{card.desc}</CardDescription>
          </CardHeader>
          <CardFooter class="gap-3 max-sm:flex-col max-sm:items-stretch">
            <Button>Explore More</Button>
            <Button variant="outline">Download Now</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export function CardSpotlight() {
  return (
    <div class="group bg-border relative overflow-hidden rounded-xl p-px transition-all duration-300">
      <Card class="group-hover:bg-card/90 max-w-80 border-none transition-all duration-300 group-hover:backdrop-blur-[20px]">
        <CardHeader>
          <CardTitle>Hover for the Glow-Up</CardTitle>
        </CardHeader>
        <CardContent class="text-sm text-muted-foreground">
          Glide your cursor here and watch magic unfold — an experience designed just for you.
        </CardContent>
      </Card>
    </div>
  )
}

export function Card3DHover() {
  return (
    <Card class="max-w-md">
      <CardHeader>
        <CardTitle>Dynamic 3D Hover Card</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4 text-sm text-muted-foreground">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-10.png?width=350&format=auto"
          alt="3D hover card"
          class="aspect-video w-full rounded-md object-cover"
        />
        <p>
          Experience interactive depth and motion with this sleek 3D hover effect. Move your cursor to see it come
          alive!
        </p>
      </CardContent>
    </Card>
  )
}
