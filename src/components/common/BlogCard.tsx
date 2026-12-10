import Image from "next/image"
import Link from "next/link"
import type { PublicBlog } from "@/types/api"
import { formatDate } from "@/lib/format"

function BlogCard({blog}:{blog:PublicBlog}) {
    const {category,cover_image} = blog
  return (
    <Link href={`/blogs/${blog.slug}`} className="group flex flex-col gap-4">
        <div 
            className="relative aspect-[16/10] overflow-hidden bg-ink/10"
            style={category ? {backgroundColor : category.color_hex} : undefined}
        >

        {cover_image && (
            <Image
                src={cover_image.url}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
        )}

        {category && (
            <span className="absoulute bottom-3 left-3 px-2 py-1 font-heading text-xs uppercase tracking-wider"
            style={{backgroundColor : category.color_hex , color:category.text_color_hex}}>
                {category.name}
            </span>
        )}
        </div>

        <div className="flex flex-col gap-2">
            <h3 className="font-heading text-base uppercase leading-tight text-ink group-hover:text-violet-deep">
                {blog.title}
            </h3>

            {blog.excerpt && <p className="line-clamp-3 text-ink/75">{blog.title}</p> } 

            <p className="text-xs text-ink/60">
                {blog.contributor_name}  .  {formatDate(blog.published_at)}  .  {blog.reading_minutes} min read
            </p>
            
        </div>
      
    </Link>
  )
}

export default BlogCard
