"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Edit, Wrench, Calendar } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts"
import Image from "next/image"

interface Skill {
  id: string
  name: string
  image?: string
  dateLearned?: Date
  createdAt: Date
  updatedAt: Date
}

const initialSkills: Skill[] = [
  {
    id: "skill_1",
    name: "React",
    image: "https://api.dicebear.com/7.x/icons/svg?seed=react",
    dateLearned: new Date("2022-01-15"),
    createdAt: new Date("2022-01-15"),
    updatedAt: new Date("2022-01-15"),
  },
  {
    id: "skill_2",
    name: "Next.js",
    image: "https://api.dicebear.com/7.x/icons/svg?seed=nextjs",
    dateLearned: new Date("2022-06-20"),
    createdAt: new Date("2022-06-20"),
    updatedAt: new Date("2022-06-20"),
  },
  {
    id: "skill_3",
    name: "TypeScript",
    image: "https://api.dicebear.com/7.x/icons/svg?seed=typescript",
    dateLearned: new Date("2022-03-10"),
    createdAt: new Date("2022-03-10"),
    updatedAt: new Date("2022-03-10"),
  },
  {
    id: "skill_4",
    name: "Node.js",
    image: "https://api.dicebear.com/7.x/icons/svg?seed=nodejs",
    dateLearned: new Date("2023-01-05"),
    createdAt: new Date("2023-01-05"),
    updatedAt: new Date("2023-01-05"),
  },
  {
    id: "skill_5",
    name: "PostgreSQL",
    image: "https://api.dicebear.com/7.x/icons/svg?seed=postgres",
    dateLearned: new Date("2023-04-12"),
    createdAt: new Date("2023-04-12"),
    updatedAt: new Date("2023-04-12"),
  },
]

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
  const [formData, setFormData] = useState({ name: "", image: "" })

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("skills")
    if (saved) {
      try {
        const parsedSkills = JSON.parse(saved)
        setSkills(
          parsedSkills.map((s: any) => ({
            ...s,
            dateLearned: s.dateLearned ? new Date(s.dateLearned) : undefined,
            createdAt: new Date(s.createdAt),
            updatedAt: new Date(s.updatedAt),
          })),
        )
      } catch {
        setSkills(initialSkills)
      }
    } else {
      setSkills(initialSkills)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("skills", JSON.stringify(skills))
    }
  }, [skills, mounted])

  const filteredSkills = skills.filter((skill) => skill.name.toLowerCase().includes(search.toLowerCase()))

  const getChartData = () => {
    const yearCounts: { [key: string]: number } = {}
    skills.forEach((skill) => {
      const year = new Date(skill.createdAt).getFullYear()
      yearCounts[year] = (yearCounts[year] || 0) + 1
    })
    return Object.entries(yearCounts)
      .sort(([yearA], [yearB]) => Number.parseInt(yearA) - Number.parseInt(yearB))
      .map(([year, count]) => ({ year, count }))
  }

  const getPieData = () => {
    const currentYear = new Date().getFullYear()
    const thisYear = skills.filter((s) => new Date(s.createdAt).getFullYear() === currentYear).length
    const previousYears = skills.filter((s) => new Date(s.createdAt).getFullYear() < currentYear).length
    return [
      { name: `${currentYear}`, value: thisYear },
      { name: "Previous Years", value: previousYears },
    ]
  }

  const getLineData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth()
    return months.slice(0, currentMonth + 1).map((month, index) => {
      const skillsInMonth = skills.filter((s) => {
        const skillDate = new Date(s.createdAt)
        return skillDate.getFullYear() === currentYear && skillDate.getMonth() === index
      }).length
      return { month, skills: skillsInMonth }
    })
  }

  const COLORS = ["#3b82f6", "#10b981"]

  const generateId = () => `skill_${Date.now()}`

  const handleSaveSkill = () => {
    if (!formData.name) {
      alert("Skill name is required")
      return
    }

    if (editingSkill) {
      setSkills(
        skills.map((s) =>
          s.id === editingSkill.id
            ? {
                ...s,
                ...formData,
                updatedAt: new Date(),
              }
            : s,
        ),
      )
    } else {
      const newSkill: Skill = {
        id: generateId(),
        ...formData,
        dateLearned: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setSkills([...skills, newSkill])
    }
    handleCloseModal()
  }

  const handleDeleteSkill = (id: string) => {
    setSkills(skills.filter((s) => s.id !== id))
  }

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill)
    setFormData({ name: skill.name, image: skill.image || "" })
    setIsAddModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsAddModalOpen(false)
    setEditingSkill(null)
    setFormData({ name: "", image: "" })
  }

  if (!mounted) return null

  return (
      <div className="flex flex-1">

        <main className="flex-1 ">
          <div className="max-w-7xl">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between flex-col sm:flex-row gap-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Skills Management</h1>
                <p className="text-muted-foreground">Manage your technical skills</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={handleCloseModal}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                    onClick={() => {
                      setEditingSkill(null)
                      setFormData({ name: "", image: "" })
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Skill
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-card border-border">
                  <DialogHeader>
                    <DialogTitle>{editingSkill ? "Edit Skill" : "Add New Skill"}</DialogTitle>
                    <DialogDescription>
                      {editingSkill ? "Update the skill information below." : "Fill in the details to add a new skill."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-foreground">
                        Skill Name
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., React, Python, Figma"
                        className="bg-input border-border mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="image" className="text-foreground">
                        Image URL (optional)
                      </Label>
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://..."
                        className="bg-input border-border mt-1"
                      />
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleCloseModal} className="border-border bg-transparent">
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveSkill}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {editingSkill ? "Update" : "Add"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Metrics with Icons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Skills</CardTitle>
                    <Wrench className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{skills.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Tracked skills</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Recent Added</CardTitle>
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">
                    {skills.length > 0 ? new Date(skills[skills.length - 1].createdAt).getFullYear() : "N/A"}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Latest addition year</p>
                </CardContent>
              </Card>
            </div>

            {/* Analytics Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Skills by Year</CardTitle>
                  <CardDescription>Skills created per year</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={getChartData()}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="year" stroke="var(--color-muted-foreground)" />
                      <YAxis stroke="var(--color-muted-foreground)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                        labelStyle={{ color: "var(--color-foreground)" }}
                      />
                      <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Distribution</CardTitle>
                  <CardDescription>Current vs Previous years</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={getPieData()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={{ fill: "var(--color-foreground)" }}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {getPieData().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                        labelStyle={{ color: "var(--color-foreground)" }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border mb-8">
              <CardHeader>
                <CardTitle className="text-lg">Monthly Trend</CardTitle>
                <CardDescription>Skills added this year</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={getLineData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                      labelStyle={{ color: "var(--color-foreground)" }}
                    />
                    <Legend wrapperStyle={{ color: "var(--color-foreground)" }} />
                    <Line
                      type="monotone"
                      dataKey="skills"
                      stroke="#3b82f6"
                      dot={{ fill: "#3b82f6" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Skills Grid */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>All Skills</CardTitle>
                <CardDescription>View and manage your technical skills</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <Input
                    placeholder="Search skills..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-input border-border"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredSkills.length > 0 ? (
                    filteredSkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="bg-muted/50 border border-border rounded-lg p-4 hover:bg-muted/70 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-1">{skill.name}</h3>
                            {skill.image && (
                              <Image
                                src={skill.image || "/placeholder.svg"}
                                alt={skill.name}
                                className="w-8 h-8 rounded mb-2"
                                width={32}
                                height={32}
                              />
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="hover:bg-muted"
                              onClick={() => handleEditSkill(skill)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="hover:bg-destructive/20 hover:text-destructive"
                              onClick={() => handleDeleteSkill(skill.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {skill.dateLearned && (
                            <p className="text-xs text-muted-foreground">
                              Learned: {new Date(skill.dateLearned).toLocaleDateString()}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            Added: {new Date(skill.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-8">
                      <p className="text-muted-foreground">No skills found</p>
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
