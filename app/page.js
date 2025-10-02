import Link from "next/link";
import { getSortedPostsData } from "../lib/posts";

export default function Home() {
  const allPosts = getSortedPostsData();

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Welcome to My Blog</h1>
      <p>Here’s where the story begins:</p>

      <ul>
        {allPosts.map(({ id, title, date }) => (
          <li key={id}>
            <Link href={`/posts/${id}`}>
              <strong>{title}</strong>
            </Link>{" "}
            — {date}
          </li>
        ))}
      </ul>
    </main>
  );
}
