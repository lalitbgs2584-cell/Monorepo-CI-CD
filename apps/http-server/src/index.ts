import dotenv from 'dotenv'
dotenv.config()
import express from "express"
import bcrypt from "bcryptjs";
import {prisma} from "@repo/db/client"
const app = express();
const PORT = 7000;

// middleware
app.use(express.json());

// route
app.get("/", (req, res) => {
  res.send("Hello from Express 🚀");
});

app.get("/health", async (req, res) => {
  try {
    await prisma.$connect();
    const users = await prisma.user.count();
    res.json({ status: "OK", users: users });
  } catch (error:any) {
    res.status(500).json({ error: error.code, message: error.message });
  }
});

app.post("/signup", async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log(username,password)

    // validation
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    // check if user exists
    // const existingUser = await client.user.findUnique({
    //   where: { username },
    // });

    // if (existingUser) {
    //   return res.status(409).json({
    //     message: "User already exists",
    //   });
    // }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
      },
    });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});