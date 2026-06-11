"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Plus,
  Trash2,
  Edit,
  ChevronLeft,
  ChevronRight,
  Users,
  ShieldHalfIcon as ShieldAdmin,
  UserCheck,
} from "lucide-react"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { ChartContainer } from "@/components/ui/chart"

interface User {
  id: string
  name?: string
  email: string
  password: string
  role: "ADMIN" | "USER"
  avatar?: string
  bio?: string
  githubUrl?: string
  linkedinUrl?: string
  website?: string
  createdAt: Date
  updatedAt: Date
}

const initialUsers: User[] = [
  {
    id: "user_1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "ADMIN",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
    bio: "Full stack developer & tech enthusiast",
    githubUrl: "https://github.com/johndoe",
    linkedinUrl: "https://linkedin.com/in/johndoe",
    website: "https://johndoe.dev",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "user_2",
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
    role: "USER",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jane",
    bio: "UI/UX Designer",
    createdAt: new Date("2024-02-20"),
    updatedAt: new Date("2024-02-20"),
  },
  {
    id: "user_3",
    name: "Bob Johnson",
    email: "bob@example.com",
    password: "password123",
    role: "USER",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=bob",
    bio: "Backend Developer",
    githubUrl: "https://github.com/bobjohnson",
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10"),
  },
  {
    id: "user_4",
    name: "Alice Brown",
    email: "alice@example.com",
    password: "password123",
    role: "ADMIN",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alice",
    bio: "Product Manager",
    createdAt: new Date("2024-03-22"),
    updatedAt: new Date("2024-03-22"),
  },
  {
    id: "user_5",
    name: "Charlie Wilson",
    email: "charlie@example.com",
    password: "password123",
    role: "USER",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=charlie",
    bio: "DevOps Engineer",
    createdAt: new Date("2024-04-05"),
    updatedAt: new Date("2024-04-05"),
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [selectedRole, setSelectedRole] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [formData, setFormData] = useState<{
    name: string
    email: string
    password: string
    role: "ADMIN" | "USER"
    avatar: string
    bio: string
    githubUrl: string
    linkedinUrl: string
    website: string
  }>({
    name: "",
    email: "",
    password: "",
    role: "USER",
    avatar: "",
    bio: "",
    githubUrl: "",
    linkedinUrl: "",
    website: "",
  })

  const itemsPerPage = 5

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("users")
    if (saved) {
      try {
        const parsedUsers = JSON.parse(saved)
        setUsers(
          parsedUsers.map((u: any) => ({ ...u, createdAt: new Date(u.createdAt), updatedAt: new Date(u.updatedAt) })),
        )
      } catch {
        setUsers(initialUsers)
      }
    } else {
      setUsers(initialUsers)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("users", JSON.stringify(users))
    }
  }, [users, mounted])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      false ||
      user.email.toLowerCase().includes(search.toLowerCase())
    const matchesRole = selectedRole === "All" || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

  const generateId = () => `user_${Date.now()}`

  const handleSaveUser = () => {
    if (!formData.email || !formData.password) {
      alert("Email and password are required")
      return
    }

    if (editingUser) {
      setUsers(
        users.map((u) =>
          u.id === editingUser.id
            ? {
                ...u,
                ...formData,
                updatedAt: new Date(),
              }
            : u,
        ),
      )
    } else {
      const newUser: User = {
        id: generateId(),
        ...formData,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      setUsers([...users, newUser])
    }
    handleCloseModal()
  }

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setFormData({
      name: user.name || "",
      email: user.email,
      password: user.password,
      role: user.role,
      avatar: user.avatar || "",
      bio: user.bio || "",
      githubUrl: user.githubUrl || "",
      linkedinUrl: user.linkedinUrl || "",
      website: user.website || "",
    })
    setIsAddModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsAddModalOpen(false)
    setEditingUser(null)
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "USER",
      avatar: "",
      bio: "",
      githubUrl: "",
      linkedinUrl: "",
      website: "",
    })
  }

  // Calculate stats
  const totalUsers = users.length
  const adminUsers = users.filter((u) => u.role === "ADMIN").length
  const regularUsers = totalUsers - adminUsers

  const getRegistrationTrendData = () => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
    const monthlyData = months.map((month, idx) => ({
      month,
      users: Math.floor(Math.random() * 5) + 1 + idx,
      admins: Math.floor(Math.random() * 2) + (idx > 2 ? 1 : 0),
    }))
    return monthlyData
  }

  const getRoleDistribution = () => [
    { name: "Admins", value: adminUsers },
    { name: "Users", value: regularUsers },
  ]

  const getMonthlyActivityData = () => {
    const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"]
    return weeks.map((week) => ({
      week,
      logins: Math.floor(Math.random() * 50) + 20,
      signups: Math.floor(Math.random() * 15) + 5,
    }))
  }



  if (!mounted) return null

  return (
      <div className="flex ">

        <main className="flex-1 ">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8 flex items-center justify-between flex-col sm:flex-row gap-4">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">Users Management</h1>
                <p className="text-muted-foreground">Manage all user accounts and roles</p>
              </div>
              <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                    onClick={() => {
                      setEditingUser(null)
                      setFormData({
                        name: "",
                        email: "",
                        password: "",
                        role: "USER",
                        avatar: "",
                        bio: "",
                        githubUrl: "",
                        linkedinUrl: "",
                        website: "",
                      })
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] bg-card border-border max-h-96 overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingUser ? "Edit User" : "Add New User"}</DialogTitle>
                    <DialogDescription>
                      {editingUser ? "Update the user information below." : "Fill in the details to create a new user."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-foreground">
                          Name
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Full name"
                          className="bg-input border-border mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-foreground">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="user@example.com"
                          className="bg-input border-border mt-1"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="password" className="text-foreground">
                          Password
                        </Label>
                        <Input
                          id="password"
                          type="password"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="Password"
                          className="bg-input border-border mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="role" className="text-foreground">
                          Role
                        </Label>
                        <Select
                          value={formData.role}
                          onValueChange={(value) => setFormData({ ...formData, role: value as "ADMIN" | "USER" })}
                        >
                          <SelectTrigger className="bg-input border-border mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-card border-border">
                            <SelectItem value="USER">User</SelectItem>
                            <SelectItem value="ADMIN">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="bio" className="text-foreground">
                        Bio
                      </Label>
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        placeholder="Short bio..."
                        className="bg-input border-border mt-1"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="github" className="text-foreground">
                          GitHub URL
                        </Label>
                        <Input
                          id="github"
                          value={formData.githubUrl}
                          onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                          placeholder="https://github.com/..."
                          className="bg-input border-border mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="linkedin" className="text-foreground">
                          LinkedIn URL
                        </Label>
                        <Input
                          id="linkedin"
                          value={formData.linkedinUrl}
                          onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                          placeholder="https://linkedin.com/in/..."
                          className="bg-input border-border mt-1"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="website" className="text-foreground">
                        Website
                      </Label>
                      <Input
                        id="website"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://example.com"
                        className="bg-input border-border mt-1"
                      />
                    </div>
                  </div>
                  <DialogFooter className="gap-2">
                    <Button variant="outline" onClick={handleCloseModal} className="border-border bg-transparent">
                      Cancel
                    </Button>
                    <Button onClick={handleSaveUser} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      {editingUser ? "Update" : "Create"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{totalUsers}</div>
                  <p className="text-xs text-muted-foreground mt-1">All registered users</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Admins</CardTitle>
                    <ShieldAdmin className="h-5 w-5 text-purple-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{adminUsers}</div>
                  <p className="text-xs text-muted-foreground mt-1">Admin accounts</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Regular Users</CardTitle>
                    <UserCheck className="h-5 w-5 text-green-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{regularUsers}</div>
                  <p className="text-xs text-muted-foreground mt-1">User accounts</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* User Registration Trend Chart */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>User Registration Trend</CardTitle>
                  <CardDescription>Monthly user registration overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={{}} className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getRegistrationTrendData()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="users" fill="hsl(var(--primary))" name="Regular Users" />
                        <Bar dataKey="admins" fill="hsl(var(--purple-500))" name="Admins" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Role Distribution Chart */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Role Distribution</CardTitle>
                  <CardDescription>Admin vs User accounts</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center items-center h-80">
                  <ChartContainer config={{}} className="w-full h-full flex justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getRoleDistribution()}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value, percent }) => `${name}: ${value}`}
                          outerRadius={80}
                          fill="hsl(var(--primary))"
                          dataKey="value"
                        >
                          <Cell fill="hsl(var(--primary))" />
                          <Cell fill="hsl(var(--muted))" />
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Monthly Activity Chart */}
              <Card className="bg-card border-border lg:col-span-2">
                <CardHeader>
                  <CardTitle>Monthly Activity</CardTitle>
                  <CardDescription>Logins and signups per week</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={{}} className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={getMonthlyActivityData()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                          }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="logins"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          name="Logins"
                        />
                        <Line
                          type="monotone"
                          dataKey="signups"
                          stroke="hsl(var(--green-500))"
                          strokeWidth={2}
                          name="Signups"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* Users Table */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>View and manage user accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  <Input
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value)
                      setCurrentPage(1)
                    }}
                    className="bg-input border-border"
                  />
                  <div className="flex gap-2 flex-wrap">
                    {["All", "ADMIN", "USER"].map((role) => (
                      <Button
                        key={role}
                        variant={selectedRole === role ? "default" : "outline"}
                        onClick={() => {
                          setSelectedRole(role)
                          setCurrentPage(1)
                        }}
                        className={selectedRole === role ? "bg-primary text-primary-foreground" : "border-border"}
                        size="sm"
                      >
                        {role}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Role</th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground hidden sm:table-cell">
                          Joined
                        </th>
                        <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedUsers.map((user) => (
                        <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="py-3 px-4 text-foreground">{user.name || "N/A"}</td>
                          <td className="py-3 px-4 text-muted-foreground text-xs sm:text-sm">{user.email}</td>
                          <td className="py-3 px-4">
                            <span
                              className={`text-xs px-2 py-1 rounded font-medium ${
                                user.role === "ADMIN"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground text-xs hidden sm:table-cell">
                            {user.createdAt.toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="hover:bg-muted"
                                onClick={() => handleEditUser(user)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="hover:bg-destructive/20 hover:text-destructive"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6 pt-4 border-t border-border flex-col sm:flex-row gap-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers.length)} of{" "}
                    {filteredUsers.length} users
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="border-border"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={currentPage === page ? "bg-primary text-primary-foreground" : "border-border"}
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="border-border"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
  )
}
