"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Edit } from "lucide-react"
import Image from "next/image"

interface Media {
  id: string
  type: "IMAGE" | "VIDEO"
  url: string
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

const initialProjects: Project[] = []

export default function ProjectsPage() {
  const router = useRouter()
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [formData, setFormData] = useState({ title: "", shortDesc: "", status: "ACTIVE", featured: false })

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("projects")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setProjects(
          parsed.map((p: any) => ({
            ...p,
            createdAt: new Date(p.createdAt),
            updatedAt: new Date(p.updatedAt),
          })),
        )
      } catch {
        setProjects([])
      }
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("projects", JSON.stringify(projects))
    }
  }, [projects, mounted])

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.shortDesc.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = selectedStatus === "All" || project.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id))
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setFormData({
      title: project.title,
      shortDesc: project.shortDesc,
      status: project.status,
      featured: project.featured,
    })
    setIsEditModalOpen(true)
  }

  const handleSaveEditedProject = () => {
    if (editingProject) {
    
      setIsEditModalOpen(false)
        setEditingProject(null)
        setFormData({ title: "", shortDesc: "", status: "ACTIVE", featured: false })
    }
  }

  const handleCloseModal = () => {
    setIsEditModalOpen(false)
    setEditingProject(null)
    setFormData({ title: "", shortDesc: "", status: "ACTIVE", featured: false })
  }

  const totalProjects = projects.length
  const activeProjects = projects.filter((p) => p.status === "ACTIVE").length
  const featuredProjects = projects.filter((p) => p.featured).length

  if (!mounted) return null

  return (
      <div className="flex flex-1">

        <main className="flex-1 ">
          <div className="max-w-6xl">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between flex-col sm:flex-row gap-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Projects Management</h1>
                <p className="text-muted-foreground">Manage your portfolio projects</p>
              </div>
              <Button
                className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                onClick={() => router.push("/projects/create")}
              >
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </Button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{totalProjects}</div>
                  <p className="text-xs text-muted-foreground mt-1">All projects</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{activeProjects}</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {totalProjects > 0 ? ((activeProjects / totalProjects) * 100).toFixed(0) : 0}% of total
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Featured Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{featuredProjects}</div>
                  <p className="text-xs text-muted-foreground mt-1">Highlighted projects</p>
                </CardContent>
              </Card>
            </div>

            {/* Projects Grid */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>All Projects</CardTitle>
                <CardDescription>View and manage your projects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  <div className="flex gap-4 flex-col md:flex-row">
                    <Input
                      placeholder="Search projects..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="bg-input border-border flex-1"
                    />
                    <div className="flex gap-2 flex-wrap">
                      {["All", "ACTIVE", "INACTIVE", "IN_PROGRESS"].map((status) => (
                        <Button
                          key={status}
                          variant={selectedStatus === status ? "default" : "outline"}
                          onClick={() => setSelectedStatus(status)}
                          className={selectedStatus === status ? "bg-primary text-primary-foreground" : "border-border"}
                        >
                          {status.replace("_", " ")}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                      <div
                        key={project.id}
                        className="bg-muted/50 border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
                      >
                        {project.media.length > 0 && (
                          <div className="w-full h-32 bg-muted overflow-hidden">
                            {project.media[0].type === "IMAGE" ? (
                              <Image
                                src={project.media[0].url || "/placeholder.svg"}
                                alt={project.title}
                                className="w-full h-full object-cover"
                                width={400}
                                height={200}
                              />
                            ) : (
                              <video src={project.media[0].url} className="w-full h-full object-cover" />
                            )}
                          </div>
                        )}
                        <div className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground mb-1">{project.title}</h3>
                              <p className="text-sm text-muted-foreground mb-3">{project.shortDesc}</p>
                            </div>
                          </div>
                          <div className="flex gap-2 items-center mb-3 flex-wrap">
                            <span
                              className={`text-xs px-2 py-1 rounded font-medium ${
                                project.status === "ACTIVE"
                                  ? "bg-green-500/20 text-green-700 dark:text-green-400"
                                  : project.status === "IN_PROGRESS"
                                    ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                                    : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {project.status.replace("_", " ")}
                            </span>
                            {project.featured && (
                              <span className="text-xs px-2 py-1 rounded font-medium bg-primary/20 text-primary">
                                Featured
                              </span>
                            )}
                          </div>
                          {project.techs.length > 0 && (
                            <div className="mb-3 flex gap-1 flex-wrap">
                              {project.techs.slice(0, 3).map((techId) => (
                                <span key={techId} className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                                  {techId}
                                </span>
                              ))}
                              {project.techs.length > 3 && (
                                <span className="text-xs text-muted-foreground">+{project.techs.length - 3}</span>
                              )}
                            </div>
                          )}
                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <p className="text-xs text-muted-foreground">
                              {new Date(project.createdAt).toLocaleDateString()}
                            </p>
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="hover:bg-muted"
                                onClick={() => router.push(`/projects/${project.id}/edit`)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="hover:bg-destructive/20 hover:text-destructive"
                                onClick={() => handleDeleteProject(project.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-8">
                      <p className="text-muted-foreground mb-4">No projects yet. Create your first project!</p>
                      <Button
                        onClick={() => router.push("/projects/create")}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Project
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  )
}
