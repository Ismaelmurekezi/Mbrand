// Load environment variables first, before any other imports
import { config } from "dotenv"
import path from "path"
config({ path: path.join(process.cwd(), ".env.local") })

// Debug: Check if environment variables are loaded
console.log("MONGODB_URI loaded:", !!process.env.MONGODB_URI)
console.log("MONGODB_URI value:", process.env.MONGODB_URI)

// Now import other modules
import { getDatabase } from "../lib/mongodb"
import { hashPassword } from "../lib/auth"
import type { CreateUserData } from "../lib/models/User"

async function createAdminUser() {
  try {
    const db = await getDatabase()

    // Check if admin already exists
    const existingAdmin = await db.collection("users").findOne({ email: "ismaelmurekezi1@gmail.com" })
    if (existingAdmin) {
      console.log("Admin user already exists")
      return
    }

    const hashedPassword = await hashPassword("admin123")

    const adminData: CreateUserData = {
      email: "ismaelmurekezi1@gmail.com",
      password: hashedPassword,
      name: "Murekezi Ismael",
      role: "admin",
      bio: "Software Engineer with a passion for crafting engaging digital experiences through intuitive UX/UI design and robust server-side solutions. Eager to grow by contributing to innovative projects and expand my knowledge in the dynamic world of Software engineering.",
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
        },
        {
          program: "Mathematics, Physics, Computer Science (MPC)",
          organization: "Groupe Scolaire Remera Rukoma",
          startDate: "2017-01-01",
          endDate: "2019-10-01",
          description: "Advanced level secondary education",
        },
      ],
      certifications: [
        {
          name: "Google UX Design Specialisation",
          organization: "Coursera (Google)",
          date: "2023-06-01",
        },
        {
          name: "Andela Kickstart Program",
          organization: "Andela Rwanda",
          date: "2024-08-01",
        },
        {
          name: "JavaScript Algorithms and Data Structures",
          organization: "FreeCodeCamp",
          date: "2023-01-01",
        },
        {
          name: "Introduction to Cybersecurity",
          organization: "Coursera (Google)",
          date: "2023-01-01",
        },
      ],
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
    }

    const result = await db.collection("users").insertOne({
      ...adminData,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    console.log("Admin user created successfully:", result.insertedId)
  } catch (error) {
    console.error("Error creating admin user:", error)
  }
}

createAdminUser()
