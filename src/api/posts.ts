import http from './http'
import type { Post } from './types'

export async function getPosts(): Promise<Post[]> {
  const { data } = await http.get<Post[]>('/posts')
  return data
}

export async function getPost(id: number): Promise<Post> {
  const { data } = await http.get<Post>(`/posts/${id}`)
  return data
}
