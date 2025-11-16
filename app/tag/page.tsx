import { getAllTags, getAllPosts, getTagUrl } from "@/lib/blog";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default async function TagListPage() {
  const allTags = await getAllTags();
  const allPosts = await getAllPosts();

  // 按文章数量排序标签
  const sortedTags = Object.entries(allTags).sort((a, b) => b[1] - a[1]);

  return (
    <div className="container mx-auto mt-40">
      <div className="grid gap-6 mx-30">
        {/* 标签统计卡片 */}
        <Card>
          <CardHeader>
            <span className="flex items-center justify-between">
              <CardTitle>标签统计</CardTitle>
              <CardDescription>
                共 {allPosts.length} 篇文章，{Object.keys(allTags).length} 个标签
              </CardDescription>
            </span>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {sortedTags.map(([tag, count]) => (
                <Badge asChild key={tag} variant="outline" className="text-sm">
                  <Link href={`/tag/${getTagUrl(tag)}`}>
                    # {tag} ({count})
                  </Link>
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 按标签分组的文章 */}
        <div className="space-y-8">
          {sortedTags.map(([tag, count]) => (
            <Card key={tag}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge variant="outline"># {tag}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {count} 篇文章
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {allPosts
                    .filter(post => post.tags.includes(tag))
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map(post => (
                      <div key={post.slug} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                        <div>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {post.title}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            {post.excerpt}
                          </p>
                        </div>
                        {/* 添加间隙 */}
                        <div className="text-sm text-muted-foreground whitespace-nowrap ml-6">
                          {post.date}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}