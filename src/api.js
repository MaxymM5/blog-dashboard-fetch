const BASE_URL = "https://jsonplaceholder.typicode.com";

export class HttpError extends Error {
  constructor(response) {
    super(`HTTP ${response.status} ${response.statusText}`);
    this.name = "HttpError";
    this.status = response.status;
  }
}

export async function request(path, { signal, ...options } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, { signal, ...options });

  if (!response.ok) {
    throw new HttpError(response);
  }

  return response.json();
}

export const api = {
  getPosts: (limit = 10, signal) =>
    request(`/posts?_limit=${limit}`, { signal }),

  getPost: (id, signal) =>
    request(`/posts/${id}`, { signal }),

  getUser: (id, signal) =>
    request(`/users/${id}`, { signal }),

  createPost: (post) =>
    request("/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post),
    }),

  deletePost: (id) =>
    request(`/posts/${id}`, { method: "DELETE" }),
};