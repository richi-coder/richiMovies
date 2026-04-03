export const revalidatePage = async(path) => {
    const secret = process.env.NEXT_PUBLIC_REVALIDATION_SECRET;
    const res = await fetch(`/api/revalidate?path=${path}&secret=${secret}`);
    if (!res.ok) {
        throw new Error('Failed to revalidate');
    }
    const data = await res.json();
    return data
}
