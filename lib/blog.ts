import fs from "fs";
import path from "path";
import matter from "gray-matter";

// 博客文章文件夹
const blogDirectory = path.join(process.cwd(), "content/blogs");

// 提取公共的博客文章解析逻辑
function parseBlogPost(slug: string, fileContents: string) {
  const { data, content } = matter(fileContents);
  
  return {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    tags: data.tags || [],
    date: data.date,
    author: data.author || "未知",
    image: data.image || "",
    content,
  };
}

export function getAllPosts() {
  // 获取所有博客文章文件名
  const filenames = fs.readdirSync(blogDirectory);

  return filenames.map((filename) => {
    const slug = filename.replace(".mdx", "");
    const filePath = path.join(blogDirectory, filename);
    const fileContents = fs.readFileSync(filePath, "utf-8");
    return parseBlogPost(slug, fileContents);
  });
}

export function getPostBySlug(slug: string) {
  const filePath = path.join(blogDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(filePath, "utf-8");
  return parseBlogPost(slug, fileContents);
}

// 获取所有标签
export function getAllTags() {
  const allPosts = getAllPosts();
  const tagCount: Record<string, number> = {};
  
  allPosts.forEach(post => {
    post.tags.forEach((tag: string) => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });
  
  return tagCount;
}

// 根据标签获取文章
export function getPostsByTag(tag: string) {
  const allPosts = getAllPosts();
  // 解码URL编码的标签
  const decodedTag = decodeURIComponent(tag);
  return allPosts.filter(post => post.tags.includes(decodedTag));
}

// 获取标签的URL编码版本
export function getTagUrl(tag: string) {
  return encodeURIComponent(tag);
}
