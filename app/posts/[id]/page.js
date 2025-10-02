import { getAllPostIds, getPostData } from "../../../lib/posts";

export async function generateStaticParams() {
  const posts = getAllPostIds();
  return posts.map((post) => ({
    id: post.id,
  }));
}

export default async function Post({ params }) {
  const postData = await getPostData(params.id);

  return (
    <main style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>{postData.title}</h1>
      <p>{postData.date}</p>
      <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
    </main>
  );
}
