// Load environment variables first
import { config } from "dotenv"
import path from "path"
config({ path: path.join(process.cwd(), ".env.local") })

import { MongoClient } from "mongodb"
import bcrypt from "bcryptjs"

async function createAdminUser() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI not found in environment variables")
    return
  }

  const client = new MongoClient(process.env.MONGODB_URI)
  
  try {
    await client.connect()
    const db = client.db("portfolio")

    // Check if admin already exists
    const existingAdmin = await db.collection("users").findOne({ email: "ismaelmurekezi1@gmail.com" })
    if (existingAdmin) {
      console.log("Admin user already exists")
      return
    }

    const hashedPassword = await bcrypt.hash("admin123", 12)

    const adminData = {
      email: "ismaelmurekezi1@gmail.com",
      password: hashedPassword,
      name: "Murekezi Ismael",
      role: "admin",
      bio: "Software Engineer with a passion for crafting engaging digital experiences through intuitive UX/UI design and robust server-side solutions.",
      phone: "+250781530573",
      socialLinks: {
        github: "http://github.com/Ismaelmurekezi",
        linkedin: "linkedin.com/in/murekezi-ismael",
        dribbble: "",
        behance: "",
      },
      education: [
        {
          program: "Computer and Software Engineering",
          organization: "University of Rwanda",
          startDate: "2021-04-01",
          endDate: "2025-10-01",
          description: "Bachelor's degree in Computer and Software Engineering",
        }
      ],
      certifications: [
        {
          name: "Google UX Design Specialisation",
          organization: "Coursera (Google)",
          date: "2023-06-01",
        }
      ],
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "UX/UI Design", "MongoDB", "PostgreSQL", "Python", "GraphQL", "TypeScript"],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("users").insertOne(adminData)
    console.log("Admin user created successfully:", result.insertedId)
  } catch (error) {
    console.error("Error creating admin user:", error)
  } finally {
    await client.close()
  }
}

createAdminUser()