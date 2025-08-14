import hpic from './../assets/hpic.png'
import { MdLocalHospital, MdArticle } from 'react-icons/md'
import { FaBriefcaseMedical } from "react-icons/fa"; 
import Header from '../components/Header'
import Footer from '../components/footer'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {

  const [articles, setArticles] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch("http://localhost:8000/articles");
        if (!response.ok) {
          throw new Error("Échec de la récupération des articles");
        }
        const data = await response.json();
        setArticles(data);
        console.log(data);
      } catch (error) {
        console.error("Erreur lors de la récupération des articles:", error.message);
      }
    };

    fetchArticles();
  }, []);

  return (
    <>
      <Header />

      <div className="w-cor bg-gradient-to-r from-[#00BCD4] to-indigo-300 h-80 mt-24 rounded-xl relative shadow-2xl">
        <div className='flex flex-col absolute ml-8 mt-8 text-white w-[400px] h-min'> 
          <h2 className='text-4xl'>Bienvenue dans notre hôpital en ligne</h2>
          <h5 className='mt-4'>
            Là où les soins rencontrent l'innovation

            Autonomiser les professionnels de santé avec des informations en temps réel, la surveillance des patients, et une communication fluide — tout en un.

            Découvrez l'avenir des soins de santé dès aujourd'hui.
          </h5>
          <button onClick={() => { navigate("/signup"); }} 
                  className='h-12 w-60 mt-4 bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition duration-300'>
            Créer un compte
          </button>    
        </div>

        <div className='w-96 absolute right-[16px] top-[-80px] h-8'>
          <img alt='' src={hpic} />
        </div>
      </div>

      {/* Features */}
      <div className='w-max h-max mt-24'>
        <h2 className='text-5xl font-bold bold'>Fonctionnalités</h2>

        <div className='flex gap-[24px]'>

          <div className='shadow-xl p-5 flex justify-around text-5xl text-white w-[331px] h-min bg-gradient-to-r from-[#00BCD4] to-indigo-500 mt-12 rounded-md items-center'>
            <MdLocalHospital />
            <div className="w-px h-12 bg-white opacity-50 mr-4"></div>
            <h1 className="text-lg font-semibold text-[24px]">Soins de santé 24/7</h1>
          </div>

          <div className='shadow-xl p-5 flex justify-around text-5xl text-white w-[331px] h-min bg-gradient-to-r from-[#00BCD4] to-indigo-500 mt-12 rounded-md items-center'>
            <MdArticle />
            <div className="w-px h-12 bg-white opacity-50 mr-4"></div>
            <h1 className="text-lg font-semibold text-[24px]">Articles médicaux</h1>
          </div>

          <div className='shadow-xl p-5 flex justify-around text-4xl text-white w-[331px] h-min bg-gradient-to-r from-[#00BCD4] to-indigo-500 mt-12 rounded-md items-center'>
            <FaBriefcaseMedical />
            <div className="w-px h-12 bg-white opacity-50 "></div>
            <h1 className="text-lg font-semibold text-[24px]">Suivi en temps réel</h1>
          </div>
        </div>
      </div>

      {/* Articles */}
      <div className='w-cor h-min mt-24'>
        <h2 className='text-5xl font-bold bold'>Articles</h2>

        <div className="flex gap-8 flex-wrap mt-12">
          {articles.slice(0, 3).map((art, index) => (
            <div key={index} className="cursor-pointer shadow-xl w-80 h-70 border border-gray-300 rounded-xl p-4 flex flex-col items-center transition-transform duration-300 transform hover:scale-110">
              <img
                src={`http://localhost:8000/`+art.image}
                alt={art.title}
                className="w-full h-40 object-cover mb-4 rounded-md"
              />
              <h3 className="text-lg font-semibold text-center">{art.title}</h3>
            </div>
          ))}
        </div>
      </div>

      <section className="max-w-[1040px] mx-auto mt-24 ">
        <h2 className="text-4xl font-bold mb-12">Ce que les gens disent 🐦</h2>
        <div className="flex overflow-x-hidden animate-slide gap-[24px]">
          {[
            {
              name: 'Dr. Emma Blake',
              handle: '@emBlakeMD',
              tweet: "Je viens d'essayer @MediNest — un processus de consultation en ligne incroyablement fluide. Je recommande vivement 👏",
            },
            {
              name: 'Jake Peterson',
              handle: '@jakepet_99',
              tweet: "Plus de salles d'attente 🙌 MediNest m'a évité un déplacement à la clinique. Prescrit et livré en 2 heures.",
            },
            {
              name: 'Lina Tran',
              handle: '@tranlina',
              tweet: "J'ai utilisé MediNest pour les médicaments de mon père — l'interface était claire, le médecin professionnel. 10/10 👩‍⚕️",
            },
            {
              name: 'HealthTech Digest',
              handle: '@healthtechbuzz',
              tweet: "La télémédecine est l'avenir et @MediNest assure l'expérience. L'une des plateformes les plus épurées qui soit.",
            },
          ].map((t, idx) => (
            <div key={idx} className="w-[331px] flex-shrink-0 bg-white border border-gray-200 rounded-xl shadow p-4 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-300" />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.handle}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mt-2">"{t.tweet}"</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
