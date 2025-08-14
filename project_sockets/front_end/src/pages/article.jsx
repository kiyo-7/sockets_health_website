import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import Footer from '../components/footer'; 
import Header from '../components/Header';
import { CalendarDays, User } from 'lucide-react';

export default function ArticleDetails() {
  const { id } = useParams(); 
  const [article, setArticle] = useState(null);
  const [suggested, setSuggested] = useState([]);

  useEffect(() => {

    const fetchArticle = async () => {
      try {
        const res = await fetch(`http://localhost:8000/article/${id}`);
        const data = await res.json();
        console.log('Fetched article data:', data); // Log article data here
        setArticle(data);
      } catch (error) {
        console.error('Error fetching article:', error);
      }
    };

    const fetchSuggested = async () => {
      try {
        const res = await fetch(`http://localhost:8000/articles`);
        const data = await res.json();
        console.log('Fetched suggested articles:', data); // Log suggested articles data here
        setSuggested(data);
      } catch (error) {
        console.error('Error fetching suggested articles:', error);
      }
    };

    fetchArticle();
    fetchSuggested();
  }, [id]);

  return (
    <>
      <Header />

      <section className="max-w-[1040px] mx-auto mt-16 px-6 grid grid-cols-3 gap-8">
        {/* Main Article Content */}
        <article className="col-span-3 lg:col-span-2 space-y-6">
          {article && (
            <>
              <img
                src={`http://localhost:8000/${article.image.replace("\\", "/")}`}
                alt={article.title}
                className="w-full h-[300px] object-cover rounded-xl shadow"
              />

              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  <span>{new Date(article.date).toLocaleString()}</span>
                </div>
              </div>

              <h1 className="text-4xl font-bold text-gray-800">{article.title}</h1>

              <hr className="border-gray-200" />

              <div className="text-gray-700 leading-7 space-y-4">
                {article.body.split('\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </>
          )}
        </article>

        <aside className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">Articles suggérés</h2>
          {suggested.slice(0,3).map((item, idx) => (
            <div key={idx} className="bg-white border rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <img
                src={`http://localhost:8000/${item.image.replace("\\", "/")}`}
                alt={item.title}
                className="w-full h-24 object-cover"
              />
              <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-700">{item.title}</h3>
              </div>
            </div>
          ))}
        </aside>
      </section>

      <Footer />
    </>
  );
}
