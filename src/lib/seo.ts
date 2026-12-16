import { DEFAULT_OG_IMAGE,SITE_NAME } from './site'

type Input = {
    title : string
    description : string
    path : string
    image ? : string | null
}

export function seoFields({ title,description,path,image } : Input){
    const images = [image || DEFAULT_OG_IMAGE]
    return{
        title,
        description,
        alternates : { canonical:path },
        twitter: { card : 'summary_large_image' as const, title,description,images },
        og : { title,description,url:path, siteName : SITE_NAME, locale:'en_NZ',images },
    }
}