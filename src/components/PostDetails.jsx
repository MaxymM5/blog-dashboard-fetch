import { useEffect, useState } from "react";
import { api } from "../api";

export default function PostDetails({ postId, fallbackPost }) {
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!postId) {
      setPost(null);
      setAuthor(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;

    let currentPost = fallbackPost ?? null;
    setPost(currentPost);
    setAuthor(null);
    setError(null);
    setLoading(true);

    (async () => {
      try {
        const fetchedPost = await api.getPost(postId, signal);
        if (signal.aborted) return;
        currentPost = fetchedPost;
        setPost(fetchedPost);
      } catch (err) {
        if (err.name === "AbortError") return;
        if (!currentPost) {
          console.error(err);
          setError(err.message);
          setLoading(false);
          return;
        }
        console.warn(
          "Не вдалося оновити пост з сервера, показуємо локальні дані:",
          err.message
        );
      }

      if (currentPost?.userId != null) {
        try {
          const fetchedAuthor = await api.getUser(currentPost.userId, signal);
          if (signal.aborted) return;
          setAuthor(fetchedAuthor);
        } catch (err) {
          if (err.name !== "AbortError") console.error(err);
        }
      }

      if (!signal.aborted) setLoading(false);
    })();

    return () => controller.abort();
  }, [postId, fallbackPost]);

  if (!postId) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">Пост ще не обрано</p>
        <p>
          Оберіть будь-який пост у списку ліворуч, щоб завантажити його текст та
          дані автора з захистом через{" "}
          <code className="code-inline">AbortController</code>.
        </p>
      </div>
    );
  }

  if (loading && !post) {
    return (
      <div className="loading-box">
        <span>Завантаження деталей поста…</span>
        <progress className="loading-bar" aria-label="Завантаження деталей поста" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert--error" role="alert">
        {error}
      </div>
    );
  }

  if (!post) return null;

  return (
    <article className="details-card">
      <div className="details-card__header">
        <span className="badge badge--primary">Пост #{post.id}</span>
        <span className="badge">
          GET /posts/{post.id} + /users/{post.userId}
        </span>
      </div>

      <h3 className="details-card__title">{post.title}</h3>
      <p className="details-card__body">{post.body}</p>

      <div className="author-box">
        <p className="author-box__label">Інформація про автора</p>
        {author ? (
          <p className="author-box__info">
            Автор: <strong>{author.name}</strong> (Email:{" "}
            <a href={`mailto:${author.email}`}>{author.email}</a>)
          </p>
        ) : (
          <p className="author-box__info">Завантаження даних автора…</p>
        )}
      </div>
    </article>
  );
}