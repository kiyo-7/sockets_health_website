import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/footer';
import { FaPlus } from "react-icons/fa";
import ArticleForm from '../components/article_form';
import Cookies from 'js-cookie';

export default function ArticleP() {
  const [search, setSearch] = useState('');
  const [tog, settog] = useState(false);
  const [articles, setArticles] = useState([]);
  const [role, setrole] = useState([]);
  const navigate = useNavigate(); 

  const css1 = 'flex justify-center items-center w-12 h-12 rounded-full bg-purple-700 fixed right-10 bottom-10 cursor-pointer transition-all duration-300';
  const css2 = 'w-full h-full bg-black bg-opacity-70 fixed z-50 transition-all duration-300';

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch("http://localhost:8000/articles");
        if (!response.ok) {
          throw new Error("Failed to fetch articles");
        }
        const data = await response.json();
        setArticles(data);
      } catch (error) {
        console.error("Error fetching articles:", error.message);
      }
    };

    const fetchrole = async () => {
      const token = Cookies.get("auth_token")
      try {
        const response = await fetch("http://localhost:8000/profile",
          {
            headers:{
              Authorization : "Bearer "+ token
            }
          }
        );
      
        const data = await response.json();
         setrole(data.user.role);
      } catch (error) {
        console.error("Error fetching articles:", error.message);
      }
    };

    fetchArticles();
    fetchrole();
  }, []);

  const filtered = articles.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  const hasResults = filtered.length > 0;









  return (
    <>
      {role=="Doctor" && <div className={tog ? css2 : css1} onClick={() => settog(true)}>
        {tog ? <ArticleForm settog={settog} /> : <FaPlus className="text-white text-1xl" />}
      </div>}
     

      <Header />

      {/* Search Section */}
      <section className="max-w-[1040px] mx-auto px-6 mt-16">
        <h1 className="text-5xl font-bold text-gray-800 text-center mb-6">
        Découvrez notre <span className="text-indigo-600">Articles</span>
        </h1>
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-xl">
            <input
              type="text"
              placeholder="Search health topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {hasResults && filtered.length > 1 && (
        <section className="max-w-[1040px] mx-auto px-6 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Bigger Featured Article */}
            <div className="md:col-span-2 h-[400px] rounded-xl overflow-hidden relative shadow-xl cursor-pointer" 
              onClick={() => navigate(`/article/${filtered[0]._id}`)}
            >
              <img
                src={`http://localhost:8000/${filtered[0].image.replace("\\", "/")}`}
                alt={filtered[0].title}
                className="w-full h-full object-cover brightness-75 transition-transform duration-300 transform hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex flex-col justify-end text-white">
                <h2 className="text-4xl font-bold">{filtered[0].title}</h2>
                <p className="mt-2 text-sm">{filtered[0].body.slice(0, 100)}...</p>
              </div>
            </div>

            {/* Smaller Featured Articles */}
            <div className="flex flex-col gap-6">
              {filtered.slice(1, 3).map((article, index) => (
                <div
                  key={index}
                  className="h-[190px] rounded-xl overflow-hidden relative shadow-xl cursor-pointer"
                  onClick={() => navigate(`/article/${article._id}`)}
                >
                  <img
                    src={`http://localhost:8000/${article.image.replace("\\", "/")}`}
                    alt={article.title}
                    className="w-full h-full object-cover brightness-75 transition-transform duration-300 transform hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-4 flex flex-col justify-end text-white">
                    <h2 className="text-2xl font-bold">{article.title}</h2>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* Other Articles Section */}
      {hasResults && (
        <section className="max-w-[1040px] mx-auto px-6 mb-24">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Autres articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(3).map((article, index) => (
              <div
                key={index}
                className="bg-white shadow-xl border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-2xl transition duration-300 cursor-pointer"
                onClick={() => navigate(`/article/${article._id}`)} 
              >
                <img
                  src={`http://localhost:8000/${article.image.replace("\\", "/")}`}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm">{article.body.slice(0, 80)}...</p>
                  <button
                    className="mt-4 text-indigo-600 font-semibold hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/article/${article._id}`);
                    }}
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* No results found */}
      {!hasResults && (
        <section className="max-w-[1040px] mx-auto px-6 mb-24 text-center">
          <h2 className="text-3xl font-semibold text-gray-800">Aucun article trouvé</h2>
          <p className="text-gray-600 mt-4">Essayez de rechercher avec un terme différent.</p>
        </section>
      )}

      <Footer />
    </>
  );
}
