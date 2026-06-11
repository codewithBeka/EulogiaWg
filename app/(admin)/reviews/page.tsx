"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Trash2, Edit, Star, MessageSquare, TrendingUp, Award, Plus } from "lucide-react"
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
import Image from "next/image"

interface Review {
  id: string
  name: string
  email: string
  avatar: string
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
  status: string
}

const initialReviews: Review[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    rating: 5,
    comment: "Great work! Excellent portfolio and projects.",
    createdAt: "2024-05-10",
    updatedAt: "2024-05-10",
    status: "Approved",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
    rating: 4,
    comment: "Very good projects and great skills showcased.",
    createdAt: "2024-05-08",
    updatedAt: "2024-05-08",
    status: "Approved",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    rating: 5,
    comment: "Excellent! Top-notch development skills.",
    createdAt: "2024-05-05",
    updatedAt: "2024-05-05",
    status: "Approved",
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    rating: 3,
    comment: "Good portfolio overall.",
    createdAt: "2024-05-03",
    updatedAt: "2024-05-03",
    status: "Pending",
  },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [search, setSearch] = useState("")
  const [selectedRating, setSelectedRating] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingReview, setEditingReview] = useState<Review | null>(null)
  const [formData, setFormData] = useState<{ status: string }>({ status: "Approved" })
  const [addFormData, setAddFormData] = useState<{ name: string; email: string; rating: string; comment: string; avatar: string }>({ name: "", email: "", rating: "5", comment: "", avatar: "" })
  const [avatarPreview, setAvatarPreview] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        setAvatarPreview(result)
        setAddFormData({ ...addFormData, avatar: result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddReview = () => {
    if (!addFormData.name || !addFormData.email || !addFormData.comment) {
      alert("Please fill in all required fields")
      return
    }
    const newReview = {
      id: Date.now().toString(),
      name: addFormData.name,
      email: addFormData.email,
      avatar: addFormData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${addFormData.name}`,
      rating: Number.parseInt(addFormData.rating),
      comment: addFormData.comment,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
      status: "Pending",
    }
    setReviews([newReview, ...reviews])
    setIsAddModalOpen(false)
    setAddFormData({ name: "", email: "", rating: "5", comment: "", avatar: "" })
    setAvatarPreview("")
  }

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.name.toLowerCase().includes(search.toLowerCase()) ||
      review.email.toLowerCase().includes(search.toLowerCase())
    const matchesRating = selectedRating === "All" || review.rating === Number.parseInt(selectedRating)
    const matchesStatus = selectedStatus === "All" || review.status === selectedStatus
    return matchesSearch && matchesRating && matchesStatus
  })

  const handleUpdateReview = () => {
    if (!editingReview) return
    setReviews(
      reviews.map((r) =>
        r.id === editingReview.id
          ? { ...r, status: formData.status, updatedAt: new Date().toISOString().split("T")[0] }
          : r,
      ),
    )
    setIsEditModalOpen(false)
    setEditingReview(null)
    setFormData({ status: "Approved" })
  }

  const handleDeleteReview = (id:string) => {
    setReviews(reviews.filter((r) => r.id !== id))
  }

  const handleEditReview = (review: Review) => {
    setEditingReview(review)
    setFormData({ status: review.status })
    setIsEditModalOpen(true)
  }

  // Analytics Data
  const totalReviews = reviews.length
  const approvedReviews = reviews.filter((r) => r.status === "Approved").length
  const pendingReviews = reviews.filter((r) => r.status === "Pending").length
  const avgRating = totalReviews > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1) : 0

  // Chart Data
  const monthlyData = [
    { month: "Jan", reviews: 2, approved: 2 },
    { month: "Feb", reviews: 1, approved: 1 },
    { month: "Mar", reviews: 0, approved: 0 },
    { month: "Apr", reviews: 2, approved: 2 },
    { month: "May", reviews: totalReviews, approved: approvedReviews },
  ]

  const ratingDistribution = [
    { name: "5 Stars", value: reviews.filter((r) => r.rating === 5).length },
    { name: "4 Stars", value: reviews.filter((r) => r.rating === 4).length },
    { name: "3 Stars", value: reviews.filter((r) => r.rating === 3).length },
    { name: "2 Stars", value: reviews.filter((r) => r.rating === 2).length },
    { name: "1 Star", value: reviews.filter((r) => r.rating === 1).length },
  ]


  return (
    <div className="flex">

      <main className="flex-1 ">
        <div className="max-w-7xl">
          {/* Header */}
          <div className="mb-8 pt-12 lg:pt-0 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Reviews & Comments</h1>
              <p className="text-muted-foreground">Manage visitor reviews and comments</p>
            </div>
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Review
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] bg-card border-border">
                <DialogHeader>
                  <DialogTitle>Add New Review</DialogTitle>
                  <DialogDescription>Add a new review with name, email, rating, and comment.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Avatar Upload */}
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center overflow-hidden">
                      {avatarPreview ? (
                        <Image
                          src={avatarPreview || "/placeholder.svg"}
                          alt="Avatar preview"
                          className="w-full h-full object-cover"
                          fill
                        />
                      ) : (
                        <MessageSquare className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <Input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="border-border">
                      Upload Avatar
                    </Button>
                  </div>

                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Full name"
                      value={addFormData.name}
                      onChange={(e) => setAddFormData({ ...addFormData, name: e.target.value })}
                      className="bg-input border-border mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={addFormData.email}
                      onChange={(e) => setAddFormData({ ...addFormData, email: e.target.value })}
                      className="bg-input border-border mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="rating" className="text-foreground">
                      Rating *
                    </Label>
                    <Select
                      value={addFormData.rating}
                      onValueChange={(value) => setAddFormData({ ...addFormData, rating: value })}
                    >
                      <SelectTrigger className="bg-input border-border mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        {[5, 4, 3, 2, 1].map((star) => (
                          <SelectItem key={star} value={star.toString()}>
                            {star} Star{star !== 1 ? "s" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="comment" className="text-foreground">
                      Comment *
                    </Label>
                    <Textarea
                      id="comment"
                      placeholder="Write your review..."
                      value={addFormData.comment}
                      onChange={(e) => setAddFormData({ ...addFormData, comment: e.target.value })}
                      className="bg-input border-border mt-1 min-h-[100px]"
                    />
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddModalOpen(false)} className="border-border">
                    Cancel
                  </Button>
                  <Button onClick={handleAddReview} className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Add Review
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Reviews</CardTitle>
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{totalReviews}</div>
                <p className="text-xs text-muted-foreground mt-1">All reviews received</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
                  <Star className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{approvedReviews}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {totalReviews > 0 ? ((approvedReviews / totalReviews) * 100).toFixed(0) : 0}% approved
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
                  <TrendingUp className="h-5 w-5 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{pendingReviews}</div>
                <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Avg Rating</CardTitle>
                  <Award className="h-5 w-5 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{avgRating}</div>
                <p className="text-xs text-muted-foreground mt-1">Out of 5 stars</p>
              </CardContent>
            </Card>
          </div>

          {/* Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Reviews Chart */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Monthly Reviews Trend</CardTitle>
                <CardDescription>Reviews received per month</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                    />
                    <Legend />
                    <Bar dataKey="reviews" fill="var(--color-primary)" name="Total Reviews" />
                    <Bar dataKey="approved" fill="#10b981" name="Approved" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Rating Distribution */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
                <CardDescription>Reviews by star rating</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={ratingDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={{ fill: "var(--color-foreground)" }}
                      outerRadius={80}
                      fill="var(--color-primary)"
                      dataKey="value"
                    >
                      <Cell fill="#fbbf24" />
                      <Cell fill="#60a5fa" />
                      <Cell fill="#34d399" />
                      <Cell fill="#f87171" />
                      <Cell fill="#a78bfa" />
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Status Distribution */}
            <Card className="bg-card border-border lg:col-span-2">
              <CardHeader>
                <CardTitle>Review Status Analytics</CardTitle>
                <CardDescription>Distribution of review statuses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="reviews"
                      stroke="var(--color-primary)"
                      name="Total Reviews"
                      strokeWidth={2}
                    />
                    <Line type="monotone" dataKey="approved" stroke="#10b981" name="Approved Reviews" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Reviews List */}
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>All Reviews</CardTitle>
                <CardDescription>View and manage visitor reviews</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                <div className="flex gap-4 flex-col md:flex-row">
                  <Input
                    placeholder="Search reviews..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-input border-border flex-1"
                  />
                  <div className="flex gap-2 flex-wrap">
                    {["All", "5", "4", "3"].map((rating) => (
                      <Button
                        key={rating}
                        variant={selectedRating === rating ? "default" : "outline"}
                        onClick={() => setSelectedRating(rating)}
                        className={selectedRating === rating ? "bg-primary text-primary-foreground" : "border-border"}
                      >
                        {rating === "All" ? "All" : `${rating}`}
                        {rating !== "All" && <Star className="ml-1 h-3 w-3 fill-current" />}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  {["All", "Approved", "Pending"].map((status) => (
                    <Button
                      key={status}
                      variant={selectedStatus === status ? "default" : "outline"}
                      onClick={() => setSelectedStatus(status)}
                      className={selectedStatus === status ? "bg-primary text-primary-foreground" : "border-border"}
                      size="sm"
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredReviews.length > 0 ? (
                  filteredReviews.map((review) => (
                    <div
                      key={review.id}
                      className="bg-muted/50 border border-border rounded-lg p-4 hover:border-primary/30 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3 flex-1">
                          <Image
                            src={review.avatar || "/placeholder.svg"}
                            alt={review.name}
                            className="w-10 h-10 rounded-full object-cover"
                            width={40}
                            height={40}
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-foreground">{review.name}</h3>
                              <div className="flex items-center gap-0.5">
                                {Array.from({ length: review.rating }).map((_, i) => (
                                  <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                                ))}
                              </div>
                              <span
                                className={`text-xs px-2 py-1 rounded font-medium ${review.status === "Approved" ? "bg-green-500/20 text-green-700 dark:text-green-400" : review.status === "Pending" ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400" : "bg-red-500/20 text-red-700 dark:text-red-400"}`}
                              >
                                {review.status}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.email}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Dialog
                            open={isEditModalOpen && editingReview?.id === review.id}
                            onOpenChange={(open) => {
                              if (!open) setEditingReview(null)
                              setIsEditModalOpen(open)
                            }}
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="hover:bg-muted"
                                onClick={() => handleEditReview(review)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-[425px] bg-card border-border">
                              <DialogHeader>
                                <DialogTitle>Update Review Status</DialogTitle>
                                <DialogDescription>Change the approval status of this review.</DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <Label htmlFor="status" className="text-foreground">
                                    Status
                                  </Label>
                                  <Select
                                    value={formData.status}
                                    onValueChange={(value) => setFormData({ ...formData, status: value })}
                                  >
                                    <SelectTrigger className="bg-input border-border mt-1">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-card border-border">
                                      <SelectItem value="Approved">Approved</SelectItem>
                                      <SelectItem value="Pending">Pending</SelectItem>
                                      <SelectItem value="Rejected">Rejected</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <DialogFooter>
                                <Button
                                  variant="outline"
                                  onClick={() => setIsEditModalOpen(false)}
                                  className="border-border"
                                >
                                  Cancel
                                </Button>
                                <Button
                                  onClick={handleUpdateReview}
                                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                                >
                                  Update
                                </Button>
                              </DialogFooter>
                            </DialogContent>
                          </Dialog>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="hover:bg-destructive/20 hover:text-destructive"
                            onClick={() => handleDeleteReview(review.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-foreground mb-2">{review.comment}</p>
                      <p className="text-xs text-muted-foreground">{review.createdAt}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No reviews match your filters</p>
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
