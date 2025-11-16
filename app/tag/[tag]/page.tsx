import { getPostsByTag, getAllTags } from "@/lib/blog";
import BlogCard from "@/components/blog-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { notFound } from "next/navigation";

interface TagPageProps {
  params: {
    tag: string;
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = params;
  const posts = await getPostsByTag(tag);
  const allTags = await getAllTags();

  // 解码URL编码的标签
  const decodedTag = decodeURIComponent(tag);

  // 如果标签不存在，返回404
  if (!allTags[decodedTag]) {
    notFound();
  }

  // 按日期排序文章
  const sortedPosts = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="container mx-auto mt-40">
      <div className="grid gap-6 mx-30">
        <div className="flex items-center gap-4 mb-4">
            <h1 className="text-3xl font-bold"># {decodedTag}</h1>
            <Badge variant="secondary">{posts.length} 篇文章</Badge>
          </div>

        <div className="space-y-6">
          {sortedPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {posts.length === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>暂无文章</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                该标签下暂无文章，请查看其他标签。
              </p>
            </CardContent>
          </Card>
        )}
      </div>



    </div>
  );
} 