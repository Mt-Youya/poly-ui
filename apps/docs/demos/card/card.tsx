"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardAction } from "@polyui/react/card"
import { Button } from "@polyui/react/button"
import { Input } from "@polyui/react/input"
import { Label } from "@polyui/react/label"
import { Badge } from "@polyui/react/badge"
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
} from "lucide-react"
import { cn } from "@polyui/core/lib/utils"

export function CardLogin() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Button variant="link" size="xs" className="ml-auto h-auto p-0 text-sm">
                  Forgot your password?
                </Button>
              </div>
              <Input id="password" type="password" />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Login
        </Button>
        <Button variant="outline" className="w-full">
          Continue with Google
        </Button>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Don&apos;t have an account? &nbsp;
          <Button variant="link" size="xs" className="h-auto p-0">
            Sign up
          </Button>
        </p>
      </CardFooter>
    </Card>
  )
}

export function CardMeetingNotes() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Meeting Notes</CardTitle>
        <CardDescription>Transcript from the meeting with the client.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">
        <p>Client requested dashboard redesign with focus on mobile responsiveness.</p>
        <ol className="mt-4 flex list-decimal flex-col gap-2 pl-6">
          <li>New analytics widgets for daily/weekly metrics</li>
          <li>Simplified navigation menu</li>
          <li>Dark mode support</li>
          <li>Timeline: 6 weeks</li>
          <li>Follow-up meeting scheduled for next Tuesday</li>
        </ol>
      </CardContent>
      <CardFooter>
        <div className="flex -space-x-2 hover:space-x-1">
          {["OS", "HL", "HR", "JW"].map((initials) => (
            <div
              key={initials}
              className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-background transition-all duration-300"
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
  {
    initials: "JA",
    name: "Jimmy Androson",
    role: "UI Designer",
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
  },
  {
    initials: "DA",
    name: "Dean Ambrose",
    role: "UX Designer",
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-2.png",
  },
  {
    initials: "AJ",
    name: "Anita John",
    role: "Branding",
    img: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
  },
]

export function CardInviteMembers() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4">
          <CircleFadingPlusIcon />
          <span className="text-sm font-semibold">Invite Member</span>
        </div>
        {inviteMembers.map((m) => (
          <div key={m.initials} className="flex items-center gap-4">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-medium">
              {m.initials}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{m.name}</span>
              <span className="text-muted-foreground text-sm">{m.role}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export function CardBottomImage() {
  return (
    <Card className="max-w-md pb-0">
      <CardHeader>
        <CardTitle>Fluid Gradient Flow</CardTitle>
        <CardDescription>A vibrant and abstract background with smooth gradient curves.</CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-1.png?height=280&format=auto"
          alt="Fluid Gradient Flow"
          className="aspect-video h-64 w-full rounded-b-xl object-cover"
        />
      </CardContent>
    </Card>
  )
}

export function CardTopImage() {
  return (
    <Card className="max-w-md pt-0">
      <CardContent className="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-2.png?height=280&format=auto"
          alt="Ethereal Swirl Gradient"
          className="aspect-video h-64 w-full rounded-t-xl object-cover"
        />
      </CardContent>
      <CardHeader>
        <CardTitle>Ethereal Swirl Gradient</CardTitle>
        <CardDescription>Smooth, flowing gradients blending rich reds and blues in an abstract swirl.</CardDescription>
      </CardHeader>
      <CardFooter className="gap-3 max-sm:flex-col max-sm:items-stretch">
        <Button>Explore More</Button>
        <Button variant="outline">Download Now</Button>
      </CardFooter>
    </Card>
  )
}

export function CardHorizontal() {
  return (
    <Card className="max-w-lg py-0 sm:flex-row sm:gap-0">
      <CardContent className="grow px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-3.png"
          alt="Dreamy Colorwave Gradient"
          className="size-full rounded-l-xl object-cover"
        />
      </CardContent>
      <div className="sm:min-w-52">
        <CardHeader className="pt-6">
          <CardTitle>Dreamy Colorwave Gradient</CardTitle>
          <CardDescription>A smooth blend of vibrant pinks, purples, and blues for a magical touch.</CardDescription>
        </CardHeader>
        <CardFooter className="gap-3 py-6">
          <Button className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">Explore More</Button>
        </CardFooter>
      </div>
    </Card>
  )
}

export function CardOverlay() {
  return (
    <Card className="relative max-w-md py-0 before:absolute before:inset-0 before:rounded-xl before:bg-primary/70">
      <CardContent className="px-0">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-8.png?width=448&height=280&format=auto"
          alt="Creative Catalyst"
          className="h-64 w-full rounded-xl object-cover"
        />
      </CardContent>
      <div className="absolute inset-0 flex flex-col justify-start pt-6 px-6">
        <CardTitle className="text-primary-foreground">Creative Catalyst</CardTitle>
        <p className="mt-2 text-sm text-primary-foreground/80">
          Step into a world where imagination takes the lead and every pixel tells a story.
        </p>
      </div>
    </Card>
  )
}

export function CardSoftOutline() {
  return (
    <div className="flex flex-wrap gap-4">
      <Card className="bg-primary/20 max-w-md gap-0">
        <CardHeader>
          <CardTitle>Design Throwdown</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Where passion, pressure, and pixels collide—push your creativity to the edge and show what you are made of.
        </CardContent>
      </Card>
      <Card className="border-primary max-w-md gap-0 bg-transparent shadow-none">
        <CardHeader>
          <CardTitle>Creative Clash</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Step into a space where design skills are tested, ideas come alive, and only the boldest concepts win.
        </CardContent>
      </Card>
    </div>
  )
}

const tabItems = [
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
  const [activeTab, setActiveTab] = useState("home")
  return (
    <Card className="w-fit">
      <CardContent>
        <div className="w-full max-w-sm">
          <div className="flex border-b">
            {tabItems.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "h-10 px-4 text-sm transition-colors",
                  activeTab === tab.value
                    ? "border-b-2 border-primary font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <p className="p-4 text-sm text-muted-foreground">{tabItems.find((t) => t.value === activeTab)?.content}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function CardTweet() {
  const [liked, setLiked] = useState(true)
  return (
    <Card className="max-w-md">
      <CardHeader className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-ring">
            PG
          </div>
          <div className="flex flex-col gap-0.5">
            <CardTitle className="flex items-center gap-1 text-sm">
              Philip George <BadgeCheckIcon className="size-4 fill-sky-600 stroke-white dark:fill-sky-400" />
            </CardTitle>
            <CardDescription>@philip20</CardDescription>
          </div>
        </div>
        <CardAction>
          <div className="flex items-center gap-2">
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
      <CardContent className="space-y-4 text-sm">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-6.png?width=350&format=auto"
          alt="Post image"
          className="aspect-video w-full rounded-md object-cover"
        />
        <p>Lost in the colors of the night 🌌✨ — every gradient tells a story worth exploring.</p>
      </CardContent>
      <CardFooter className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={() => setLiked(!liked)}>
          <HeartIcon className={cn(liked && "fill-destructive stroke-destructive")} />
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
  const [liked, setLiked] = useState(false)
  return (
    <div className="relative max-w-md overflow-hidden rounded-xl bg-gradient-to-r from-neutral-600 to-violet-300 shadow-lg">
      <div className="flex h-56 items-center justify-center">
        <img
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-11.png?width=300&format=auto"
          alt="Nike Jordan Air Rev"
          className="w-72"
        />
      </div>
      <Button
        size="icon-sm"
        onClick={() => setLiked(!liked)}
        className="absolute top-4 right-4 rounded-full bg-black/20 hover:bg-black/30"
        aria-label="Like"
      >
        <HeartIcon className={cn(liked ? "fill-destructive stroke-destructive" : "stroke-white")} />
      </Button>
      <Card className="border-none">
        <CardHeader>
          <CardTitle>Nike Jordan Air Rev</CardTitle>
          <CardDescription className="flex items-center gap-2">
            <Badge variant="outline" className="rounded-sm">
              EU38
            </Badge>
            <Badge variant="outline" className="rounded-sm">
              Black and White
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Crossing hardwood comfort with off-court flair. &apos;80s-inspired construction with bold details.
        </CardContent>
        <CardFooter className="justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase text-muted-foreground">Price</span>
            <span className="text-xl font-semibold">$69.99</span>
          </div>
          <Button size="lg">Add to cart</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export function CardTestimonial() {
  return (
    <Card className="max-w-md border-none">
      <CardContent className="pt-4 text-sm">
        <p>
          Incredible time-saver! The pre-built components are not only{" "}
          <span className="bg-primary/10 px-0.5">visually appealing but also highly customizable</span>, fitting
          seamlessly into my projects.
        </p>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-medium ring-2 ring-ring">
            SG
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Sam Green</span>
            <span className="text-xs text-muted-foreground">@SamG11</span>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <StarIcon
              key={i}
              className="size-4 fill-amber-500 stroke-amber-500 dark:fill-amber-400 dark:stroke-amber-400"
            />
          ))}
          <StarIcon className="size-4 stroke-amber-500 dark:stroke-amber-400" />
        </div>
      </CardFooter>
    </Card>
  )
}

export function CardDismissibleAction() {
  const [visible, setVisible] = useState(true)
  if (!visible) {
    return (
      <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
        Show card
      </Button>
    )
  }
  return (
    <Card className="relative max-w-lg shadow-none">
      <CardHeader>
        <CardTitle className="text-center">Have a project in mind?</CardTitle>
        <CardAction>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setVisible(false)}
            className="rounded-full"
            aria-label="Close"
          >
            <XIcon />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 text-center text-sm text-muted-foreground">
        <p>Let&apos;s discuss! Our team is excited to hear about your projects, ideas and questions.</p>
        <Button>Contact Our Team</Button>
      </CardContent>
    </Card>
  )
}

const groupCards = [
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
    <div className="flex *:rounded-none *:shadow-none max-xl:flex-col max-xl:*:[&:not(:last-child)]:border-b-0 max-xl:*:first:rounded-t-xl max-xl:*:last:rounded-b-xl xl:*:[&:not(:last-child)]:border-r-0 xl:*:first:rounded-l-xl xl:*:last:rounded-r-xl">
      {groupCards.map((card) => (
        <Card key={card.title} className="overflow-hidden pt-0">
          <CardContent className="px-0">
            <img src={card.img} alt={card.title} className="aspect-video w-full object-cover" />
          </CardContent>
          <CardHeader>
            <CardTitle>{card.title}</CardTitle>
            <CardDescription>{card.desc}</CardDescription>
          </CardHeader>
          <CardFooter className="gap-3 max-sm:flex-col max-sm:items-stretch">
            <Button>Explore More</Button>
            <Button variant="outline">Download Now</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export function CardSpotlight() {
  const blobRef = useRef<HTMLDivElement>(null)
  const fakeBlobRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (ev: MouseEvent) => {
      const blob = blobRef.current
      const fblob = fakeBlobRef.current
      if (!blob || !fblob) return
      const rec = fblob.getBoundingClientRect()
      blob.style.opacity = "1"
      blob.animate(
        [
          {
            transform: `translate(${ev.clientX - rec.left - rec.width / 2}px, ${ev.clientY - rec.top - rec.height / 2}px)`,
          },
        ],
        { duration: 300, fill: "forwards" }
      )
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="group bg-border relative overflow-hidden rounded-xl p-px transition-all duration-300">
      <Card className="group-hover:bg-card/90 max-w-80 border-none transition-all duration-300 group-hover:backdrop-blur-[20px]">
        <CardHeader>
          <CardTitle>Hover for the Glow-Up</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Glide your cursor here and watch magic unfold — an experience designed just for you.
        </CardContent>
      </Card>
      <div
        ref={blobRef}
        className="absolute top-0 left-0 size-20 rounded-full bg-sky-600/60 opacity-0 blur-2xl transition-all duration-300 dark:bg-sky-400/60"
      />
      <div ref={fakeBlobRef} className="absolute top-0 left-0 size-20 rounded-full" />
    </div>
  )
}

export function Card3DHover() {
  const cardRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const rafRef = useRef<number | undefined>(undefined)
  const mousePos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const card = cardRef.current
    const image = imageRef.current
    if (!card || !image) return

    const animate = () => {
      const rect = card.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const rx = mousePos.current.x - cx
      const ry = mousePos.current.y - cy
      card.style.transform = `perspective(1000px) rotateX(${-ry * 0.035}deg) rotateY(${rx * 0.035}deg) scale3d(1.025,1.025,1.025)`
      card.style.boxShadow = "0 10px 35px rgba(0,0,0,0.2)"
      image.style.transform = `perspective(1000px) rotateX(${-ry * 0.025}deg) rotateY(${rx * 0.025}deg) scale3d(1.05,1.05,1.05)`
      rafRef.current = requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }
    const onEnter = () => {
      card.style.transition = "transform 0.2s ease, box-shadow 0.2s ease"
      image.style.transition = "transform 0.2s ease"
      animate()
    }
    const onLeave = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)"
      card.style.boxShadow = "none"
      card.style.transition = "transform 0.5s ease, box-shadow 0.5s ease"
      image.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)"
      image.style.transition = "transform 0.5s ease"
    }

    card.addEventListener("mouseenter", onEnter)
    card.addEventListener("mousemove", onMove)
    card.addEventListener("mouseleave", onLeave)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      card.removeEventListener("mouseenter", onEnter)
      card.removeEventListener("mousemove", onMove)
      card.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  return (
    <Card ref={cardRef} className="max-w-md">
      <CardHeader>
        <CardTitle>Dynamic 3D Hover Card</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <img
          ref={imageRef}
          src="https://cdn.shadcnstudio.com/ss-assets/components/card/image-10.png?width=350&format=auto"
          alt="3D hover card"
          className="aspect-video w-full rounded-md object-cover"
        />
        <p>
          Experience interactive depth and motion with this sleek 3D hover effect. Move your cursor to see it come
          alive!
        </p>
      </CardContent>
    </Card>
  )
}
