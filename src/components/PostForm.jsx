import { useState } from "react";
import { useForm } from "react-hook-form";
import { api } from "../api";

export default function PostForm({ onCreated }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { title: "", body: "" },
    mode: "onTouched",
  });

  const [submitError, setSubmitError] = useState(null);

  const onSubmit = async ({ title, body }) => {
    setSubmitError(null);
    try {
      const created = await api.createPost({ title, body, userId: 1 });
      reset();
      onCreated(created);
    } catch (err) {
      setSubmitError(err.message);
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-field">
        <label htmlFor="post-title">
          Назва поста (Title) <span aria-hidden="true">*</span>
        </label>
        <input
          id="post-title"
          type="text"
          placeholder="Наприклад: Як працює AbortController у Fetch API"
          aria-describedby="post-title-hint post-title-error"
          aria-invalid={errors.title ? "true" : "false"}
          {...register("title", {
            required: "Введіть назву поста",
            minLength: { value: 3, message: "Мінімум 3 символи" },
          })}
        />
        <p id="post-title-hint" className="field-hint">
          Обов'язкове поле, мінімум 3 символи.
        </p>
        <p id="post-title-error" className="field-error" role="alert">
          {errors.title?.message}
        </p>
      </div>

      <div className="form-field">
        <label htmlFor="post-body">
          Текст поста (Body) <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="post-body"
          rows="4"
          placeholder="Введіть основний текст публікації..."
          aria-describedby="post-body-hint post-body-error"
          aria-invalid={errors.body ? "true" : "false"}
          {...register("body", {
            required: "Введіть текст поста",
            minLength: { value: 10, message: "Мінімум 10 символів" },
          })}
        />
        <p id="post-body-hint" className="field-hint">
          Обов'язкове поле, мінімум 10 символів.
        </p>
        <p id="post-body-error" className="field-error" role="alert">
          {errors.body?.message}
        </p>
      </div>

      {submitError && (
        <div className="alert alert--error" role="alert">
          Не вдалося створити пост: {submitError}
        </div>
      )}

      <button type="submit" className="btn-primary btn-full" disabled={isSubmitting}>
        {isSubmitting ? "Публікуємо..." : "Опублікувати пост"}
      </button>
    </form>
  );
}