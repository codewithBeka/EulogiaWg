"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Edit, FolderOpen, TrendingUp } from "lucide-react"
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

interface Category {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
}

const initialCategories: Category[] = [
  {
    id: "cat_1",
    name: "Frontend Development",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "cat_2",
    name: "Backend Development",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "cat_3",
    name: "Mobile Development",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
  {
    id: "cat_4",
    name: "DevOps & Infrastructure",
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "cat_5",
    name: "UI/UX Design",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-15"),
  },
]

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({ name: "" })

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("categories")
    if (saved) {
      try {
        const parsedCategories = JSON.parse(saved)
        setCategories(
          parsedCategories.map((c: any) => ({
            ...c,
            createdAt: new Date(c.createdAt),
            updatedAt: new Date(c.updatedAt),
          })),
        )
      } catch {
        setCategories(initialCategories)
      }
    } else {
      setCategories(initialCategories)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("categories", JSON.stringify(categories))
    }
  }, [categories, mounted])

  const filteredCategories = categories.filter((cat) => cat.name.toLowerCase().includes(search.toLowerCase()))

  const getChartData = () => {
    const monthCounts: { [key: string]: number } = {}
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    categories.forEach((cat) => {
      const month = months[new Date(cat.createdAt).getMonth()]
      monthCounts[month] = (monthCounts[month] || 0) + 1
    })
    return months.map((month) => ({ month, count: monthCounts[month] || 0 }))
  }

  const getPieData = () => {
    const currentYear = new Date().getFullYear()
    const thisYear = categories.filter((c) => new Date(c.createdAt).getFullYear() === currentYear).length
    const previousYears = categories.filter((c) => new Date(c.createdAt).getFullYear() < currentYear).length
    return [
      { name: `${currentYear}`, value: thisYear },
      { name: "Previous Years", value: previousYears },
    ]
  }

  const getLineData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    return months.map((month, index) => ({
      month,
      categories: Math.floor(Math.random() * 3) + 1,
    }))
  }

  const COLORS = ["#8b5cf6", "#06b6d4"]

  const generateId = () => `cat_${Date.now()}`

  const handleSaveCategory = () => {
    if (!formData.name) {
      alert("Category name is required")
      return
    }

    if (editingCategory) {
      setCategories(
        categories.map((c) =>
          c.id === editingCategory.id
            ? {
                ...c,
                ...formData,
                updatedAt: new Date(),
              }
            : c,
        ),
      )
    } else {
      const newCategory: Category = {
        id: generateId(),
        ...formData,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setCategories([...categories, newCategory])
    }
    handleCloseModal()
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id))
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setFormData({ name: category.name })
    setIsAddModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsAddModalOpen(false)
    setEditingCategory(null)
    setFormData({ name: "" })
  }

  if (!mounted) return null

  return (

      <div className="flex flex-1">

        <main className="flex-1 ">
          <div className="max-w-7xl">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between flex-col sm:flex-row gap-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Categories</h1>
                <p className="text-muted-foreground">Manage project and skill categories</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={handleCloseModal}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                    onClick={() => {
                      setEditingCategory(null)
                      setFormData({ name: "" })
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] bg-card border-border">
                  <DialogHeader>
                    <DialogTitle>{editingCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
                    <DialogDescription>
                      {editingCategory
                        ? "Update the category information."
                        : "Create a new category for your projects or skills."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-foreground">
                        Category Name
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Frontend Development"
                        className="bg-input border-border mt-1"
                      />
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleCloseModal} className="border-border bg-transparent">
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSaveCategory}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      {editingCategory ? "Update" : "Add"}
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
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Categories</CardTitle>
                    <FolderOpen className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{categories.length}</div>
                  <p className="text-xs text-muted-foreground mt-1">Categories available</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Growth</CardTitle>
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{Math.floor((categories.length / 5) * 100)}%</div>
                  <p className="text-xs text-muted-foreground mt-1">vs initial setup</p>
                </CardContent>
              </Card>
            </div>

            {/* Analytics Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Categories by Month</CardTitle>
                  <CardDescription>Distribution across months</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={getChartData()}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                      <YAxis stroke="var(--color-muted-foreground)" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                        labelStyle={{ color: "var(--color-foreground)" }}
                      />
                      <Bar dataKey="count" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Year Distribution</CardTitle>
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
                <CardTitle className="text-lg">Growth Analytics</CardTitle>
                <CardDescription>Category growth over time</CardDescription>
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
                      dataKey="categories"
                      stroke="#8b5cf6"
                      dot={{ fill: "#8b5cf6" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Categories Table */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>All Categories</CardTitle>
                <CardDescription>View and manage categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <Input
                    placeholder="Search categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-input border-border"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Category Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground hidden sm:table-cell">
                          Created
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCategories.length > 0 ? (
                        filteredCategories.map((cat) => (
                          <tr key={cat.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                            <td className="py-3 px-4 text-foreground font-medium">{cat.name}</td>
                            <td className="py-3 px-4 text-muted-foreground text-xs hidden sm:table-cell">
                              {new Date(cat.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="hover:bg-muted"
                                  onClick={() => handleEditCategory(cat)}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="hover:bg-destructive/20 hover:text-destructive"
                                  onClick={() => handleDeleteCategory(cat.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={3} className="py-8 text-center text-muted-foreground">
                            No categories found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  )
}
