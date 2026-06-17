"use client"
import { Label } from "@polyui/react/label"
import { Input } from "@polyui/react/input"

export function LabelBasic() {
  return (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="basic-email">Email</Label>
        <Input id="basic-email" type="email" placeholder="Enter your email" />
      </div>
    </div>
  )
}

export function LabelDisabled() {
  return (
    <div className="flex flex-col gap-4 w-full max-w-sm">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="disabled-field">Disabled</Label>
        <Input id="disabled-field" disabled placeholder="Read-only field" />
      </div>
    </div>
  )
}
