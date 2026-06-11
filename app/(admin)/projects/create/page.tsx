"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Upload, X, GripVertical, Plus, Trash2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import Image from "next/image"
import RichTextEditor from "@/components/forms/rich-text-editor"

interface Media {
  id: string
  type: "IMAGE" | "VIDEO"
  url: string
  file?: File
}

interface Project {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  githubUrl?: string
  liveUrl?: string
  media: Media[]
  techs: string[]
  categories: string[]
  status: "ACTIVE" | "INACTIVE" | "IN_PROGRESS"
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export default function CreateProjectPage() {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [skills, setSkills] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [newSkillDialog, setNewSkillDialog] = useState(false)
  const [newSkillName, setNewSkillName] = useState("")

  const [formData, setFormData] = useState<Project>({
    id: "",
    title: "",
    shortDesc: "",
    fullDesc: "",
    githubUrl: "",
    liveUrl: "",
    media: [],
    techs: [],
    categories: [],
    status: "ACTIVE",
    featured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  })

  const [dragOver, setDragOver] = useState(false)
  const [draggedMediaId, setDraggedMediaId] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    const savedSkills = localStorage.getItem("skills")
    const savedCategories = localStorage.getItem("categories")

    if (savedSkills) {
      try {
        setSkills(JSON.parse(savedSkills))
      } catch {
        setSkills([])
      }
    }

    if (savedCategories) {
      try {
        setCategories(JSON.parse(savedCategories))
      } catch {
        setCategories([])
      }
    }
  }, [])

  const handleMediaDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    files.forEach((file) => {
      if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
        const reader = new FileReader()
        reader.onload = (event) => {
          const newMedia: Media = {
            id: `media_${Date.now()}_${Math.random()}`,
            type: file.type.startsWith("image/") ? "IMAGE" : "VIDEO",
            url: event.target?.result as string,
            file,
          }
          setFormData((prev) => ({
            ...prev,
            media: [...prev.media, newMedia],
          }))
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const handleMediaClick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        const newMedia: Media = {
          id: `media_${Date.now()}_${Math.random()}`,
          type: file.type.startsWith("image/") ? "IMAGE" : "VIDEO",
          url: event.target?.result as string,
          file,
        }
        setFormData((prev) => ({
          ...prev,
          media: [...prev.media, newMedia],
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  const handleDeleteMedia = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      media: prev.media.filter((m) => m.id !== id),
    }))
  }

  const handleReorderMedia = (draggedId: string, targetId: string) => {
    const draggedIndex = formData.media.findIndex((m) => m.id === draggedId)
    const targetIndex = formData.media.findIndex((m) => m.id === targetId)

    if (draggedIndex !== -1 && targetIndex !== -1) {
      const newMedia = [...formData.media]
      ;[newMedia[draggedIndex], newMedia[targetIndex]] = [newMedia[targetIndex], newMedia[draggedIndex]]
      setFormData((prev) => ({
        ...prev,
        media: newMedia,
      }))
    }
  }

  const handleAddTech = (skillId: string) => {
    const skill = skills.find((s) => s.id === skillId)
    if (skill && !formData.techs.includes(skillId)) {
      setFormData((prev) => ({
        ...prev,
        techs: [...prev.techs, skillId],
      }))
    }
  }

  const handleRemoveTech = (skillId: string) => {
    setFormData((prev) => ({
      ...prev,
      techs: prev.techs.filter((t) => t !== skillId),
    }))
  }

  const handleAddNewSkill = () => {
    if (newSkillName.trim()) {
      const newSkill = {
        id: `skill_${Date.now()}`,
        name: newSkillName,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      const updatedSkills = [...skills, newSkill]
      setSkills(updatedSkills)
      localStorage.setItem("skills", JSON.stringify(updatedSkills))

      setFormData((prev) => ({
        ...prev,
        techs: [...prev.techs, newSkill.id],
      }))

      setNewSkillName("")
      setNewSkillDialog(false)
    }
  }

  const handleAddCategory = (categoryId: string) => {
    if (!formData.categories.includes(categoryId)) {
      setFormData((prev) => ({
        ...prev,
        categories: [...prev.categories, categoryId],
      }))
    }
  }

  const handleRemoveCategory = (categoryId: string) => {
    setFormData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c !== categoryId),
    }))
  }

  const handleSaveProject = () => {
    if (!formData.title || !formData.shortDesc) {
      alert("Title and short description are required")
      return
    }

    const projects = JSON.parse(localStorage.getItem("projects") || "[]")
    const newProject = {
      ...formData,
      id: formData.id || `project_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    if (formData.id) {
      const index = projects.findIndex((p: any) => p.id === formData.id)
      if (index !== -1) projects[index] = newProject
    } else {
      projects.push(newProject)
    }

    localStorage.setItem("projects", JSON.stringify(projects))
    router.push("/projects")
  }

  if (!mounted) return null

  return (
      <div className="flex flex-1">

        <main className="flex-1 ">
          <div className="max-w-4xl">
            {/* Header */}
            <div className="mb-8 flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.push("/projects")} className="hover:bg-muted">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Create New Project</h1>
                <p className="text-muted-foreground">Fill in the details to create a new portfolio project</p>
              </div>
            </div>

            {/* Basic Info */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle>Project Information</CardTitle>
                <CardDescription>Basic details about your project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title" className="text-foreground">
                    Project Title *
                  </Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter project title"
                    className="bg-input border-border mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="shortDesc" className="text-foreground">
                    Short Description *
                  </Label>
                  <Input
                    id="shortDesc"
                    value={formData.shortDesc}
                    onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
                    placeholder="Brief description (max 255 characters)"
                    maxLength={255}
                    className="bg-input border-border mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">{formData.shortDesc.length}/255</p>
                </div>

                <div>
                  <Label className="text-foreground mb-2 block">Full Description</Label>
                  <RichTextEditor
                    value={formData.fullDesc}
                    onChange={(content) => setFormData({ ...formData, fullDesc: content })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="githubUrl" className="text-foreground">
                      GitHub URL
                    </Label>
                    <Input
                      id="githubUrl"
                      value={formData.githubUrl}
                      onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                      placeholder="https://github.com/..."
                      className="bg-input border-border mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="liveUrl" className="text-foreground">
                      Live URL
                    </Label>
                    <Input
                      id="liveUrl"
                      value={formData.liveUrl}
                      onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })}
                      placeholder="https://example.com"
                      className="bg-input border-border mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="status" className="text-foreground">
                      Status
                    </Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger className="bg-input border-border mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="ACTIVE">Active</SelectItem>
                        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                        <SelectItem value="INACTIVE">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-end">
                    <Button
                      variant={formData.featured ? "default" : "outline"}
                      onClick={() => setFormData({ ...formData, featured: !formData.featured })}
                      className={
                        formData.featured ? "w-full bg-primary text-primary-foreground" : "w-full border-border"
                      }
                    >
                      {formData.featured ? "Featured" : "Not Featured"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Media Upload */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle>Media (Images & Videos)</CardTitle>
                <CardDescription>Upload and organize your project media. Drag to reorder.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragOver ? "border-primary bg-primary/5" : "border-border"
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragOver(true)
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleMediaDrop}
                >
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground mb-1">Drag and drop media here</p>
                  <p className="text-xs text-muted-foreground mb-4">or</p>
                  <label>
                    <span className="px-4 py-2 bg-primary text-primary-foreground rounded-md cursor-pointer inline-block text-sm font-medium hover:bg-primary/90 transition-colors">
                      Browse Files
                    </span>
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={handleMediaClick}
                      className="hidden"
                    />
                  </label>
                </div>

                {formData.media.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">Uploaded Media ({formData.media.length})</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {formData.media.map((media, index) => (
                        <div
                          key={media.id}
                          draggable
                          onDragStart={() => setDraggedMediaId(media.id)}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={() => handleReorderMedia(draggedMediaId!, media.id)}
                          className="flex items-center gap-3 p-3 bg-muted/50 border border-border rounded-lg group hover:bg-muted transition-colors"
                        >
                          <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                          {media.type === "IMAGE" ? (
                            <Image
                              src={media.url || "/placeholder.svg"}
                              alt="preview"
                              className="w-12 h-12 rounded object-cover"
                              width={48}
                              height={48}
                            />
                          ) : (
                            <video src={media.url} className="w-12 h-12 rounded object-cover" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{media.type}</p>
                            <p className="text-xs text-muted-foreground">
                              {index + 1} of {formData.media.length}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteMedia(media.id)}
                            className="hover:bg-destructive/20 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Technologies */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle>Technologies</CardTitle>
                <CardDescription>Select or add skills used in this project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {formData.techs.length > 0 ? (
                    formData.techs.map((techId) => {
                      const skill = skills.find((s) => s.id === techId)
                      return skill ? (
                        <Badge key={techId} variant="secondary" className="pr-1">
                          {skill.name}
                          <Button onClick={() => handleRemoveTech(techId)} className="ml-1 hover:text-destructive">
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ) : null
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground">No technologies selected</p>
                  )}
                </div>

                <div className="flex gap-2 flex-wrap">
                  {skills
                    .filter((s) => !formData.techs.includes(s.id))
                    .slice(0, 5)
                    .map((skill) => (
                      <Button
                        key={skill.id}
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddTech(skill.id)}
                        className="border-border"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        {skill.name}
                      </Button>
                    ))}
                </div>

                <Dialog open={newSkillDialog} onOpenChange={setNewSkillDialog}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full border-border bg-transparent">
                      <Plus className="h-4 w-4 mr-2" />
                      Add New Skill
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-border">
                    <DialogHeader>
                      <DialogTitle>Add New Skill</DialogTitle>
                      <DialogDescription>Create a new skill that will be added to your skills list</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="skillName" className="text-foreground">
                          Skill Name
                        </Label>
                        <Input
                          id="skillName"
                          value={newSkillName}
                          onChange={(e) => setNewSkillName(e.target.value)}
                          placeholder="e.g., Next.js"
                          className="bg-input border-border mt-1"
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        variant="outline"
                        onClick={() => setNewSkillDialog(false)}
                        className="border-border bg-transparent"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleAddNewSkill}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        Add Skill
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className="bg-card border-border mb-6">
              <CardHeader>
                <CardTitle>Categories</CardTitle>
                <CardDescription>Select relevant categories for this project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2 mb-4">
                  {formData.categories.length > 0 ? (
                    formData.categories.map((catId) => {
                      const cat = categories.find((c) => c.id === catId)
                      return cat ? (
                        <Badge key={catId} variant="secondary" className="pr-1">
                          {cat.name}
                          <Button onClick={() => handleRemoveCategory(catId)} className="ml-1 hover:text-destructive">
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ) : null
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground">No categories selected</p>
                  )}
                </div>

                <div className="flex gap-2 flex-wrap">
                  {categories
                    .filter((c) => !formData.categories.includes(c.id))
                    .map((cat) => (
                      <Button
                        key={cat.id}
                        variant="outline"
                        size="sm"
                        onClick={() => handleAddCategory(cat.id)}
                        className="border-border"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        {cat.name}
                      </Button>
                    ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <Button variant="outline" onClick={() => router.push("/projects")} className="flex-1 border-border">
                Cancel
              </Button>
              <Button
                onClick={handleSaveProject}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Create Project
              </Button>
            </div>
          </div>
        </main>
      </div>
  )
}
