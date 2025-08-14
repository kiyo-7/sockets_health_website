import { useState } from "react";
import { Dispatch, SetStateAction } from "react";
import { toast } from "react-toastify";

type ArticleFormProps = {
  settog: Dispatch<SetStateAction<boolean>>;
};

export default function ArticleForm({ settog }: ArticleFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    author: "",
    image: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, files } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("body", formData.body);
    data.append("author", formData.author);
    if (formData.image) {
      data.append("image", formData.image);
    }
    data.append("date", new Date().toISOString());

    try {
      const res = await fetch("http://localhost:8000/articles", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      console.log(result);
      toast.success("Article publié avec succès !");
      settog(false); 
    } catch (error) {
      console.error(error);
      alert("Failed to post article.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white mt-12 rounded-xl shadow space-y-6 ">
      <h2 className="text-2xl font-bold text-center">Create New Article</h2>

      <div
        className="absolute w-10 h-10 bg-red-600 top-[-24px] right-0 flex items-center justify-center text-white rounded-md cursor-pointer"
        onClick={(e) =>{ e.stopPropagation(); settog(false)}} 
      >
        X
      </div>

      <div>
        <label className="block mb-1 font-semibold">Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded p-2"
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Body</label>
        <textarea
          name="body"
          value={formData.body}
          onChange={handleChange}
          className="w-full border rounded p-2 h-32"
          required
        ></textarea>
      </div>

      <div>
        <label className="block mb-1 font-semibold">Author</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Image</label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded"
      >
        Post Article
      </button>
    </form>
  );
}
