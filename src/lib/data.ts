import 'server-only'
import { cache } from 'react'
import { orNotFound,publicFetch } from './api'
import type {
    BlogDetailResponse,PublicCategoryWithCounts,VideoDetailResponse
} from '@/types/api'

export const getVideo = cache((slug:string)=>
    publicFetch<VideoDetailResponse>(`videos/${encodeURIComponent(slug)}/` , {
        tags : ['videos',`video:${slug}`],
    }).catch(orNotFound),
)

export const getBlog = cache((slug: string) => 
    publicFetch<BlogDetailResponse>(`blogs/${encodeURIComponent(slug)}/` , {
        tags : ['blogs', `blog:${slug}`],
    }).catch(orNotFound),
)

export const getCategory = cache((slug: string) => 
    publicFetch<PublicCategoryWithCounts>(`categories/${encodeURIComponent(slug)}/` , {
        tags : ['categories', `category:${slug}`],
    }).catch(orNotFound),
)