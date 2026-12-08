import 'server-only'
import { notFound } from 'next/navigation'

const BASE = process.env.UNBOX_API_URL
const KEY = process.env.PUBLIC_SITE_API_KEY

export class ApiError extends Error {
    status : number
    constructor(status:number,message:string){
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

type Options = {
    revalidate? : number
    tags?: string[]
}

export async function publicFetch<T>(
    path : string,
    { revalidate = 60 , tags }: Options = {},
) : Promise<T> {
    if (!BASE) throw new Error('UNBOX_API_URL is not set')
    
    const res = await fetch(`${BASE.replace(/\/$/, '')}/${path}`, {
        headers : {
            Accept : 'application/json',
            ...(KEY ? { 'X-Unbox-Site-Key' : KEY } : {}),
        },
        next : {revalidate,tags},
    })

    if (!res.ok) throw new ApiError(res.status, `API ${res.status} for ${path}`)
    return res.json() as Promise<T>
}

export type Paginated<T> = {
    count : number
    next : string | null
    previous : string | null
    results : T[]
}

export function orNotFound(error: unknown): never {
    if (error instanceof ApiError && error.status === 404) notFound()
    throw error
}

export const PAGE_SIZE = 12