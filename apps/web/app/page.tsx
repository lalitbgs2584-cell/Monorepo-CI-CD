import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/button";
import styles from "./page.module.css";
import dotenv from "dotenv";
dotenv.config();
import { prisma } from "@repo/db/client";

export default async function Home() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      username: true
    }
  });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>Users</h2>

        <ul>
          {users.map((user:any) => (
            <li key={user?.id}>
              {user?.username}
            </li>
          ))}
        </ul>

        <Button appName="web" className={styles.secondary}>
          Open alert
        </Button>
      </main>
    </div>
  );
}
