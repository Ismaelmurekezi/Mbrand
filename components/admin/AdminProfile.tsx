"use client"

import { useState } from "react"
import { AdminLayout } from "./AdminLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Save, Plus, Trash2, User, ExternalLink } from "lucide-react"

export function AdminProfile() {
  const [profileData, setProfileData] = useState({
    name: "Murekezi Ismael",
    email: "ismaelmurekezi1@gmail.com",
    phone: "+250781530573",
    bio: "Software Engineer with a passion for crafting engaging digital experiences through intuitive UX/UI design and robust server-side solutions. Eager to grow by contributing to innovative projects and expand my knowledge in the dynamic world of Software engineering.",
    socialLinks: {
      github: "http://github.com/Ismaelmurekezi",
      linkedin: "linkedin.com/in/murekezi-ismael",
      dribbble: "",
      behance: "",
    },
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "UX/UI Design",
      "MongoDB",
      "PostgreSQL",
      "Python",
      "GraphQL",
      "TypeScript",
    ],
  })

  const [education, setEducation] = useState([
    {
      id: "1",
      program: "Computer and Software Engineering",
      organization: "University of Rwanda",
      startDate: "2021-04-01",
      endDate: "2025-10-01",
      description: "Bachelor's degree in Computer and Software Engineering",
    },
    {
      id: "2",
      program: "Mathematics, Physics, Computer Science (MPC)",
      organization: "Groupe Scolaire Remera Rukoma",
      startDate: "2017-01-01",
      endDate: "2019-10-01",
      description: "Advanced level secondary education",
    },
  ])

  const [certifications, setCertifications] = useState([
    {
      id: "1",
      name: "Google UX Design Specialisation",
      organization: "Coursera (Google)",
      date: "2023-06-01",
      url: "",
    },
    {
      id: "2",
      name: "Andela Kickstart Program",
      organization: "Andela Rwanda",
      date: "2024-08-01",
      url: "",
    },
    {
      id: "3",
      name: "JavaScript Algorithms and Data Structures",
      organization: "FreeCodeCamp",
      date: "2023-01-01",
      url: "",
    },
  ])

  const [newSkill, setNewSkill] = useState("")

  const handleProfileChange = (field: string, value: string) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".")
      setProfileData((prev) => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value,
        },
      }))
    } else {
      setProfileData((prev) => ({
        ...prev,
        [field]: value,
      }))
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }))
      setNewSkill("")
    }
  }

  const removeSkill = (skill: string) => {
    setProfileData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }))
  }

  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...profileData,
          education,
          certifications,
        }),
      })
      
      if (response.ok) {
        alert('Profile updated successfully!')
      } else {
        const error = await response.json()
        alert(`Error: ${error.error}`)
      }
    } catch (error) {
      console.error('Save error:', error)
      alert('Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profile Settings</h1>
            <p className="text-muted-foreground">Manage your personal information and credentials</p>
          </div>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="mr-2 h-4 w-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Information */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <User className="h-5 w-5" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profileData.name}
                  onChange={(e) => handleProfileChange("name", e.target.value)}
                  className="bg-input border-border"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                  className="bg-input border-border"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={profileData.phone}
                  onChange={(e) => handleProfileChange("phone", e.target.value)}
                  className="bg-input border-border"
                />
              </div>
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  rows={4}
                  value={profileData.bio}
                  onChange={(e) => handleProfileChange("bio", e.target.value)}
                  className="bg-input border-border resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <ExternalLink className="h-5 w-5" />
                Social Links
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="github">GitHub</Label>
                <Input
                  id="github"
                  value={profileData.socialLinks.github}
                  onChange={(e) => handleProfileChange("socialLinks.github", e.target.value)}
                  className="bg-input border-border"
                  placeholder="https://github.com/username"
                />
              </div>
              <div>
                <Label htmlFor="linkedin">LinkedIn</Label>
                <Input
                  id="linkedin"
                  value={profileData.socialLinks.linkedin}
                  onChange={(e) => handleProfileChange("socialLinks.linkedin", e.target.value)}
                  className="bg-input border-border"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>
              <div>
                <Label htmlFor="dribbble">Dribbble</Label>
                <Input
                  id="dribbble"
                  value={profileData.socialLinks.dribbble}
                  onChange={(e) => handleProfileChange("socialLinks.dribbble", e.target.value)}
                  className="bg-input border-border"
                  placeholder="https://dribbble.com/username"
                />
              </div>
              <div>
                <Label htmlFor="behance">Behance</Label>
                <Input
                  id="behance"
                  value={profileData.socialLinks.behance}
                  onChange={(e) => handleProfileChange("socialLinks.behance", e.target.value)}
                  className="bg-input border-border"
                  placeholder="https://behance.net/username"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {profileData.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="ml-1 hover:text-destructive">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a skill"
                className="bg-input border-border"
                onKeyPress={(e) => e.key === "Enter" && addSkill()}
              />
              <Button onClick={addSkill} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Education</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="p-4 border border-border rounded-lg">
                  <h4 className="font-semibold text-foreground">{edu.program}</h4>
                  <p className="text-muted-foreground">{edu.organization}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(edu.startDate).getFullYear()} - {new Date(edu.endDate).getFullYear()}
                  </p>
                  {edu.description && <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-4 border border-border rounded-lg">
                  <h4 className="font-semibold text-foreground">{cert.name}</h4>
                  <p className="text-muted-foreground">{cert.organization}</p>
                  <p className="text-sm text-muted-foreground">{new Date(cert.date).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
