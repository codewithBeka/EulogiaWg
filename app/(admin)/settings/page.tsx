"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Moon, Sun, Bell, Lock } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SettingsPage() {
  const [isDark, setIsDark] = useState(true)
  const [settings, setSettings] = useState({
    fullName: "Your Name",
    email: "your@email.com",
    bio: "Portfolio admin dashboard user",
    github: "https://github.com/yourname",
    linkedin: "https://linkedin.com/in/yourname",
    portfolio: "https://yourwebsite.com",
    emailNotifications: true,
    projectUpdates: true,
    reviewNotifications: true,
    weeklyDigest: false,
    language: "en",
    timezone: "UTC",
  })

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem("adminSettings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
    const savedTheme = localStorage.getItem("theme") || "dark"
    setIsDark(savedTheme === "dark")
  }, [])

  const handleSaveSettings = () => {
    localStorage.setItem("adminSettings", JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleUpdate = (field: string, value: string | boolean | number) => {
    setSettings((prev) => ({ ...prev, [field]: value }))
  }

  const handleThemeToggle = (isDarkMode: boolean) => {
    setIsDark(isDarkMode)
    const html = document.documentElement
    if (isDarkMode) {
      html.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      html.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  return (
    <div className="flex ">

      <main className="flex-1 ">
        <div className="max-w-3xl">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0 flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Manage your profile and preferences</p>
            </div>
            {saved && (
              <div className="px-4 py-2 bg-green-500/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium">
                Settings saved successfully!
              </div>
            )}
          </div>

          {/* Profile Settings */}
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="text-sm font-medium text-foreground mb-2 block">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  placeholder="Your name"
                  className="bg-input border-border"
                  value={settings.fullName}
                  onChange={(e) => handleUpdate("fullName", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                  Email
                </Label>
                <Input
                  id="email"
                  placeholder="your@email.com"
                  className="bg-input border-border"
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleUpdate("email", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="bio" className="text-sm font-medium text-foreground mb-2 block">
                  Bio
                </Label>
                <Textarea
                  id="bio"
                  placeholder="Your bio..."
                  className="bg-input border-border text-foreground"
                  rows={4}
                  value={settings.bio}
                  onChange={(e) => handleUpdate("bio", e.target.value)}
                />
              </div>
              <Button onClick={handleSaveSettings} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Save Profile
              </Button>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
              <CardDescription>Add your social media profiles</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="github" className="text-sm font-medium text-foreground mb-2 block">
                  GitHub URL
                </Label>
                <Input
                  id="github"
                  placeholder="https://github.com/yourname"
                  className="bg-input border-border"
                  value={settings.github}
                  onChange={(e) => handleUpdate("github", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="linkedin" className="text-sm font-medium text-foreground mb-2 block">
                  LinkedIn URL
                </Label>
                <Input
                  id="linkedin"
                  placeholder="https://linkedin.com/in/yourname"
                  className="bg-input border-border"
                  value={settings.linkedin}
                  onChange={(e) => handleUpdate("linkedin", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="portfolio" className="text-sm font-medium text-foreground mb-2 block">
                  Portfolio Website
                </Label>
                <Input
                  id="portfolio"
                  placeholder="https://yourwebsite.com"
                  className="bg-input border-border"
                  value={settings.portfolio}
                  onChange={(e) => handleUpdate("portfolio", e.target.value)}
                />
              </div>
              <Button onClick={handleSaveSettings} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Save Links
              </Button>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="bg-card border-border mb-6">
            <CardHeader>
              <div className="flex items-center gap-2">
                {isDark ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
                <div>
                  <CardTitle>Appearance</CardTitle>
                  <CardDescription>Customize how your dashboard looks</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {isDark ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
                  <div>
                    <p className="font-medium text-foreground">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Currently {isDark ? "enabled" : "disabled"}</p>
                  </div>
                </div>
                <Button
                  variant={isDark ? "default" : "outline"}
                  onClick={() => handleThemeToggle(!isDark)}
                  className={isDark ? "bg-primary text-primary-foreground" : "border-border"}
                >
                  {isDark ? "Disable" : "Enable"}
                </Button>
              </div>

              <div className="space-y-3 mt-4 pt-4 border-t border-border">
                <Label htmlFor="language" className="text-sm font-medium text-foreground">
                  Language
                </Label>
                <Select value={settings.language} onValueChange={(value) => handleUpdate("language", value)}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 mt-4">
                <Label htmlFor="timezone" className="text-sm font-medium text-foreground">
                  Timezone
                </Label>
                <Select value={settings.timezone} onValueChange={(value) => handleUpdate("timezone", value)}>
                  <SelectTrigger className="bg-input border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-border">
                    <SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="EST">EST (UTC-5)</SelectItem>
                    <SelectItem value="CST">CST (UTC-6)</SelectItem>
                    <SelectItem value="MST">MST (UTC-7)</SelectItem>
                    <SelectItem value="PST">PST (UTC-8)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Notifications</CardTitle>
                  <CardDescription>Manage your notification preferences</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive email updates</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => handleUpdate("emailNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Project Updates</p>
                  <p className="text-sm text-muted-foreground">Get notified about project changes</p>
                </div>
                <Switch
                  checked={settings.projectUpdates}
                  onCheckedChange={(checked) => handleUpdate("projectUpdates", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Review Notifications</p>
                  <p className="text-sm text-muted-foreground">Get notified about new reviews</p>
                </div>
                <Switch
                  checked={settings.reviewNotifications}
                  onCheckedChange={(checked) => handleUpdate("reviewNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Weekly Digest</p>
                  <p className="text-sm text-muted-foreground">Receive a weekly summary</p>
                </div>
                <Switch
                  checked={settings.weeklyDigest}
                  onCheckedChange={(checked) => handleUpdate("weeklyDigest", checked)}
                />
              </div>

              <Button
                onClick={handleSaveSettings}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4"
              >
                Save Notification Preferences
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
