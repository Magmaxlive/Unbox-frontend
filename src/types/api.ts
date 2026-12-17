export type MediaImage = {
    id: string
    url: string | null            // null if the image isn't ready
    thumbnail_url : string | null
    width : number | null
    height : number | null
    alt_text : string
}

export type PublicCategory = {
    name: string
    slug : string
    color_hex : string
    text_color_hex : string

}

export type PublicCategoryWithCounts = PublicCategory & {
    video_count : number
    blog_count : number
    color_name : string
    description : string
}

export type PublicVideo = {
    slug : string
    title : string
    summary : string
    duration : string | null
    source_type : 'upload' | 'embed'
    provider : string
    is_vertical : boolean
    thumbnail : MediaImage | null
    category : PublicCategory | null
    contributor_name : string
    published_at : string
}

export type PublicBlog = {
    slug : string
    title : string
    excerpt : string
    cover_image : MediaImage | null
    category : PublicCategory | null
    contributor_name : string
    published_at : string
    reading_minutes : number
}

export type HomeResponse = {
    latest_videos : PublicVideo[]
    // the home page's videos: featured first (in the admins' order), then the latest; up to 4.
    // Optional so the page still works against an API that doesn't send it yet.
    featured_videos? : PublicVideo[]
    latest_blogs : PublicBlog[]
    categories : PublicCategoryWithCounts[]
}

export type VideoPlayer = 
    | {
        type : 'file'
        mp4_url : string
        poster_url : string | null
        width : number | null
        height : number | null
     }
    | { type : 'embed' ; provider : string; url : string }


export type PublicVideoDetail = PublicVideo & {
    description : string
    player : VideoPlayer | null
    updated_at : string
}


export type VideoDetailResponse = {
    video : PublicVideoDetail
    related : PublicVideo[]
}

export type Paginated<T> = {
    count : number
    next : string | null
    previous : string | null
    results : T[]
}

export const PAGE_SIZE = 12

export type PublicBlogDetail = PublicBlog & {
    content : string
    updated_at : string
}

export type BlogDetailResponse = {
    blog : PublicBlogDetail
    related : PublicBlog[]
}