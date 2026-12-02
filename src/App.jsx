import { useState } from "react";
import { api } from "./api";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import PostDetails from "./components/PostDetails";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  async function loadPosts() {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getPosts(10);
      setPosts(data);
    } catch (err) {
      if (err.name === "HttpError") {
        setError(`Помилка HTTP: ${err.status} — не вдалося завантажити пости.`);
      } else {
        setError(`Мережева помилка: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  }

  function handlePostCreated(createdPost) {
    setPosts((prev) => [createdPost, ...prev]);
    setSuccessMessage(`Успішно створено пост з ID: ${createdPost.id}`);
  }

  async function handleDeletePost(postId) {
    try {
      await api.deletePost(postId);
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      if (selectedPostId === postId) setSelectedPostId(null);
    } catch (err) {
      console.error(err);
      setError(`Не вдалося видалити пост: ${err.message}`);
    }
  }

  const selectedPost = posts.find((p) => p.id === selectedPostId) ?? null;

  return (
    <div className="page-shell">
      <header className="card page-header">
        <div className="header-badges">
          <span className="badge badge--primary">Домашнє завдання №9</span>
          <span className="badge">
            Fetch API · React Hook Form · AbortController
          </span>
        </div>
        <h1 className="page-title">Панель керування блогом</h1>
        <p className="page-subtitle">
          Шаблон інтерфейсу для роботи з JSONPlaceholder (
          <code className="code-inline">
            https://jsonplaceholder.typicode.com
          </code>
          ): завантаження постів, створення нового поста, видалення та перегляд
          деталей автора.
        </p>
      </header>

      <main className="dashboard-grid">
        <div className="stack">
          <section className="card stack" aria-labelledby="create-post-heading">
            <h2 id="create-post-heading" className="section-title">
              Створити новий пост (POST)
            </h2>

            <PostForm onCreated={handlePostCreated} />

            {successMessage && (
              <div
                className="alert alert--success"
                role="status"
                aria-live="polite"
              >
                {successMessage}
              </div>
            )}
          </section>

          <section className="card stack" aria-labelledby="posts-list-heading">
            <div className="section-header">
              <h2 id="posts-list-heading" className="section-title">
                Список постів ({posts.length})
              </h2>
              <button
                type="button"
                className="btn-primary"
                onClick={loadPosts}
                disabled={loading}
              >
                {loading ? "Завантаження..." : "Завантажити пости"}
              </button>
            </div>

            {loading && (
              <div className="loading-box">
                <span>Завантаження постів...</span>
                <progress
                  className="loading-bar"
                  aria-label="Завантаження списку постів"
                />
              </div>
            )}

            {error && (
              <div className="alert alert--error" role="alert">
                {error}
              </div>
            )}

            <PostList
              posts={posts}
              selectedPostId={selectedPostId}
              onSelect={setSelectedPostId}
              onDelete={handleDeletePost}
            />
          </section>
        </div>

        <aside className="stack">
          <section className="card stack">
            <h2 id="post-details-heading" className="section-title">
              Деталі поста та автор
            </h2>
            <PostDetails postId={selectedPostId} fallbackPost={selectedPost} />
          </section>
        </aside>
      </main>
    </div>
  );
}