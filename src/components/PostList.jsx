export default function PostList({ posts, selectedPostId, onSelect, onDelete }) {
  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state__title">Постів поки немає</p>
        <p>
          Натисніть «Завантажити пости», щоб отримати перші 10 постів з
          JSONPlaceholder.
        </p>
      </div>
    );
  }

  return (
    <ul className="posts-list">
      {posts.map((post) => {
        const isSelected = post.id === selectedPostId;
        const excerpt =
          post.body.length > 100 ? `${post.body.slice(0, 100)}…` : post.body;

        return (
          <li
            key={post.id}
            className={`post-item ${isSelected ? "post-item--selected" : ""}`}
          >
            <div className="post-item__content">
              <span className="post-item__meta">
                Пост #{post.id} · Автор #{post.userId}
              </span>
              <h3 className="post-item__title">{post.title}</h3>
              <p className="post-item__excerpt">{excerpt}</p>
            </div>
            <div className="post-item__actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelect(post.id)}
              >
                Деталі
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => onDelete(post.id)}
              >
                Видалити
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}