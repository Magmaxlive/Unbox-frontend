import { publicFetch } from "@/lib/api";

export default async function DevCheck() {
    const data = await publicFetch<unknown>('home/')
    return <pre className="p-6 text-xs">{JSON.stringify(data,null,2)}</pre>
}
