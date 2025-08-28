"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "./AdminLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FolderOpen, FileText, Users, Eye, TrendingUp, Search } from "lucide-react"
import Link from "next/link"

export function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [searching, setSearching] = useState(false)

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }

    setSearching(true)
    try {
      const [blogsRes, projectsRes] = await Promise.all([
        fetch(`/api/blog?search=${encodeURIComponent(searchTerm)}`),
        fetch(`/api/projects?search=${encodeURIComponent(searchTerm)}`)
      ])

      const blogs = blogsRes.ok ? await blogsRes.json() : { posts: [] }
      const projects = projectsRes.ok ? await projectsRes.json() : []

      const results = [
        ...(blogs.posts || []).map((item: any) => ({ ...item, type: 'blog' })),
        ...(projects || []).map((item: any) => ({ ...item, type: 'project' }))
      ]

      setSearchResults(results)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setSearching(false)
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch()
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const stats = [
    {
      title: "Total Projects",
      value: "12",
      change: "+2 this month",
      icon: FolderOpen,
    },
    {
      title: "Blog Posts",
      value: "28",
      change: "+5 this month",
      icon: FileText,
    },
    {
      title: "Total Views",
      value: "1,234",
      change: "+12% this month",
      icon: Eye,
    },
    {
      title: "Active Users",
      value: "3",
      change: "No change",
      icon: Users,
    },
  ]

  const recentActivity = [
    { action: "New blog post published", item: "Modern UI Trends 2024", time: "2 hours ago" },
    { action: "Project updated", item: "E-commerce Platform", time: "1 day ago" },
    { action: "New comment on", item: "UX Research Methods", time: "2 days ago" },
    { action: "Project created", item: "Mobile Banking App", time: "1 week ago" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Search */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search blogs, projects, users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border"
              />
            </div>
            {searchResults.length > 0 && (
              <div className="mt-4 space-y-2">
                <h4 className="font-medium text-foreground">Search Results ({searchResults.length})</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {searchResults.map((item) => (
                    <div key={`${item.type}-${item._id}`} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <h5 className="font-medium text-foreground">{item.title}</h5>
                        <p className="text-sm text-muted-foreground capitalize">{item.type}</p>
                      </div>
                      <Button size="sm" asChild>
                        <Link href={`/admin/${item.type === 'blog' ? 'blog' : 'projects'}/${item._id}/edit`}>
                          Edit
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">
                        {activity.action} <span className="font-medium">{activity.item}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <FolderOpen className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">New Project</span>
                  </div>
                </Card>
                <Card className="p-4 bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">New Post</span>
                  </div>
                </Card>
                <Card className="p-4 bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Add User</span>
                  </div>
                </Card>
                <Card className="p-4 bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-foreground">Analytics</span>
                  </div>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
