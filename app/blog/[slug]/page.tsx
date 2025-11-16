import { getPostBySlug } from "@/lib/blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import TableOfContents from "@/components/table_of_contents";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: { slug: string };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params; // 直接等待 params 解构出 slug
  const post = await getPostBySlug(slug); // 使用 slug 获取文章
  if (!post) {
    return <div>未找到文章</div>;
  }

  return (
    <div className="container mx-auto p-4 flex gap-8 mt-40">
      <main className="w-full lg:w-[calc(100%-20rem-2rem)] prose dark:prose-invert max-w-none">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <div className="flex items-center gap-2 my-2">
          <p className="text-sm text-gray-500 my-5 mr-10">{post.date}</p>
          {post.tags.map((tag: string) => (
            <Badge asChild variant="outline" key={tag} className="mr-2">
              <Link href={`/tag/${encodeURIComponent(tag)}`}># {tag}</Link>
            </Badge>
          ))}
        </div>
        <MDXRemote source={post.content} />
      </main>
      <aside className="hidden lg:block w-80 flex-shrink-0">
        <TableOfContents />
      </aside>
    </div>
  );
}