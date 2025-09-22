import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
  const [isNotificationVisible, setIsNotificationVisible] = useState(false);
  const [notificationUser, setNotificationUser] = useState({ name: '', city: '', state: '' });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const users = [
    { name: 'Bárbara Melo', city: 'Guarulhos', state: 'SP' },
    { name: 'João Silva', city: 'Salvador', state: 'BA' },
    { name: 'Fernanda Costa', city: 'Porto Alegre', state: 'RS' },
    { name: 'Lucas Martins', city: 'Brasília', state: 'DF' },
  ];

  const trendingMovies = [
    { title: "Vingadores: Guerra Infinita", poster: "https://i.imgur.com/pjdxwKu.jpeg" },
    { title: "Vingadores: Ultimato", poster: "https://i.imgur.com/Ymkc3zx.jpeg" },
    { title: "O Lobo de Wall Street", poster: "https://i.imgur.com/OzmBiWC.jpeg" },
    { title: "Oppenheimer", poster: "https://i.imgur.com/pIZFWL2.jpeg" },
    { title: "Duna: Parte 2", poster: "https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg" },
    { title: "Coringa", poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  ];

  const categories = [
    { 
      shortTitle: "Filmes e Séries",
      title: "Filmes e Séries imperdíveis", 
      description: "Acompanhe suas séries favoritas e descubra novas paixões. Temporadas completas e episódios atualizados para maratonar.",
      image: "https://i.imgur.com/TTbg7Bm.jpeg"
    },
    { 
      shortTitle: "Desenhos Infantis",
      title: "Os melhores Desenhos Infantis", 
      description: "Conteúdo seguro e divertido para as crianças, com os melhores desenhos animados e programas educativos.",
      image: "https://i.imgur.com/YS10Dsp.png"
    },
    { 
      shortTitle: "Esportes ao vivo",
      title: "A Emoção do Esporte", 
      description: "Não perca nenhum lance! Assista aos principais campeonatos de futebol, basquete, e muito mais, ao vivo e em alta definição.",
      image: "https://i.imgur.com/hUIuUT4.jpeg"
    },
    { 
      shortTitle: "Os melhores animes",
      title: "Explore o universo dos Animes", 
      description: "Dos clássicos aos lançamentos, uma coleção completa de animes para você mergulhar em histórias incríveis.",
      image: "https://i.imgur.com/uf2R0dA.jpeg"
    },
  ];

  const plans = [
    {
      name: "Trimestral",
      price: "R$ 75,00",
      cta: "QUERO ASSINAR AGORA!",
      bestChoice: true,
      supportText: "Pix e Cartão - Entrega imediata - Suporte 24h",
    },
    {
      name: "Bimestral",
      price: "R$ 55,00",
      cta: "ASSINAR PLANO BIMESTRAL",
      saving: true,
    },
    {
      name: "Mensal",
      price: "R$ 30,00",
      cta: "ASSINAR PLANO MENSAL",
    },
  ];

  const faqData = [
    {
      question: "Como funciona o teste gratuito?",
      answer: "Oferecemos um teste gratuito para que você possa experimentar nossa plataforma. Basta solicitar através do nosso WhatsApp e você receberá acesso imediato para explorar todo o nosso conteúdo sem compromisso."
    },
    {
      question: "Quais formas de pagamento são aceitas?",
      answer: "Aceitamos as principais formas de pagamento, incluindo Cartão de Crédito e Pix, para sua conveniência e segurança. A liberação do acesso é imediata após a confirmação."
    },
    {
      question: "Posso cancelar quando quiser?",
      answer: "Sim! Nossos planos não possuem fidelidade. Você pode cancelar sua assinatura a qualquer momento, sem taxas ou burocracia. A assinatura permanecerá ativa até o final do período já pago."
    },
    {
      question: "Em quantos dispositivos posso assistir?",
      answer: "Nossos planos padrão permitem o acesso em uma tela por vez. Você pode instalar o aplicativo em múltiplos dispositivos, mas a transmissão simultânea é limitada. Para mais telas, consulte nossos planos especiais."
    },
    {
      question: "O conteúdo é atualizado com frequência?",
      answer: "Sim, nosso catálogo é atualizado constantemente com os últimos lançamentos de filmes, séries, animes e novos episódios para você nunca ficar sem ter o que assistir."
    },
  ];
  
  const phoneNumber = "5511964537401";
  const message = "Olá 👋, vim pelo site e desejo um teste grátis 🎬";
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

  const androidMessage = "Olá! 👋 Vim pelo site e gostaria de testar o Turbo Play no meu Android! 🤖";
  const iphoneMessage = "Olá! 👋 Vim pelo site e quero experimentar o Turbo Play no meu iPhone! 📱";
  const tvMessage = "Olá! 👋 Vi o site e estou animado para testar o Turbo Play na minha TV! 📺";

  const whatsappUrlAndroid = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(androidMessage)}`;
  const whatsappUrlIphone = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(iphoneMessage)}`;
  const whatsappUrlTv = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(tvMessage)}`;


  // Effect for cycling the notification popup
  useEffect(() => {
    const showNotification = () => {
      const randomUserIndex = Math.floor(Math.random() * users.length);
      setNotificationUser(users[randomUserIndex]);
      setIsNotificationVisible(true);

      setTimeout(() => {
        setIsNotificationVisible(false);
      }, 5000); // Notification stays visible for 5 seconds
    };

    const intervalId = setInterval(showNotification, 12000); // Show a new notification every 12 seconds
    const initialTimeout = setTimeout(showNotification, 4000); // First notification after 4s

    return () => {
      clearInterval(intervalId);
      clearTimeout(initialTimeout);
    };
  }, []);

  return (
    <div className="bg-[#121212] min-h-screen text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-black/50 backdrop-blur-sm z-40 p-4 border-b border-gray-800">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold tracking-wider">
            🎬 <span className="text-red-600">TURBO PLAY</span> STREAMING
          </h1>
          <div className="flex items-center gap-4">
             <a href="https://www.instagram.com/turboplay_s" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-300 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-300 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.097l-1.117 4.082 4.162-1.085z"/></svg>
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition-transform hover:scale-105 hidden sm:block">
              Solicitar Teste Gratuito
            </a>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="text-center py-20 px-4">
          <h2 className="text-5xl md:text-6xl font-black uppercase mb-4">
            Assista Filmes e Séries
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-8">
            ASSISTA SEUS FILMES AGORA
          </p>
          <div className="flex flex-col items-center gap-4 max-w-sm mx-auto">
             <a href={whatsappUrlAndroid} target="_blank" rel="noopener noreferrer" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg text-lg flex items-center justify-center gap-3 transition-transform hover:scale-105">
              <span>🤖</span> ASSISTA NO ANDROID
            </a>
            <a href={whatsappUrlIphone} target="_blank" rel="noopener noreferrer" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg text-lg flex items-center justify-center gap-3 transition-transform hover:scale-105">
              <span>📱</span> ASSISTA NO IPHONE
            </a>
             <a href={whatsappUrlTv} target="_blank" rel="noopener noreferrer" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg text-lg flex items-center justify-center gap-3 transition-transform hover:scale-105">
              <span>📺</span> ASSISTA NA TV
            </a>
          </div>
        </section>

        {/* Trending Section */}
        <section className="py-12 px-4">
          <h3 className="text-3xl font-bold text-center mb-8">Em Alta Hoje</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 container mx-auto">
            {trendingMovies.map((movie) => (
              <div 
                key={movie.title} 
                className="relative rounded-lg overflow-hidden cursor-pointer group transition-transform duration-300 ease-in-out hover:scale-105"
                onClick={() => setSelectedMovie(selectedMovie === movie.title ? null : movie.title)}
              >
                <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                {selectedMovie === movie.title && (
                   <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center p-2 animate-fade-in">
                    <p className="text-white text-center font-bold">{movie.title}</p>
                  </div>
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </section>

        {/* Categories Section */}
         <section className="py-12 px-4 bg-[#1a1a1a]">
          <div className="container mx-auto text-center">
            <h3 className="text-3xl font-bold mb-2">Categorias Disponíveis</h3>
            <p className="text-gray-400 mb-8">Descubra todo o conteúdo disponível em nossa plataforma</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category) => (
                <div key={category.title} className="bg-zinc-900 rounded-lg overflow-hidden shadow-lg">
                  <div className="relative h-48">
                     <img src={category.image} alt={category.title} className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                        <h4 className="text-2xl font-bold">{category.shortTitle}</h4>
                     </div>
                  </div>
                  <div className="p-6 text-left">
                    <h5 className="text-xl font-bold mb-2">{category.title}</h5>
                    <p className="text-gray-400">{category.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <h3 className="text-3xl font-bold mb-2">Escolha seu plano e assine já!</h3>
            <p className="text-gray-400 mb-12">Milhares de conteúdos, sem fidelidade.</p>
            <div className="flex flex-col items-center gap-8 max-w-md mx-auto">
              {plans.map((plan) => (
                <div 
                  key={plan.name}
                  className={`w-full p-8 rounded-2xl border-2 ${plan.bestChoice ? 'bg-white text-black border-red-500' : 'bg-zinc-900 border-gray-700'}`}
                >
                  {plan.bestChoice && (
                    <div className="mb-4 inline-block bg-green-500 text-white text-sm font-bold py-2 px-4 rounded-full">
                     ⭐ Melhor Escolha
                    </div>
                  )}
                  {plan.saving && (
                     <div className="mb-4 inline-block bg-blue-500 text-white text-sm font-bold py-2 px-4 rounded-full">
                     💰 Mais Economia
                    </div>
                  )}

                  <h4 className="text-2xl font-semibold uppercase">{plan.name}</h4>
                  <p className={`text-5xl font-black my-4 ${plan.bestChoice ? 'text-red-600' : 'text-white'}`}>{plan.price}</p>
                  <ul className="text-left space-y-3 mb-8">
                    <li className="flex items-center gap-3">✅ Assista em 1 tela</li>
                    <li className="flex items-center gap-3">✅ +40 mil conteúdos</li>
                    <li className="flex items-center gap-3">✅ Canais adultos (opcional)</li>
                    <li className="flex items-center gap-3">✅ Qualidade SD/HD/FHD/4K</li>
                    <li className="flex items-center gap-3">✅ Acesso em Smart TV, Smartphone, TV Box e Computador</li>
                  </ul>
                  <button className={`w-full font-bold py-4 px-6 rounded-lg text-lg transition-transform ${plan.bestChoice ? 'bg-red-600 text-white animate-pulse-cta' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>
                    {plan.cta}
                  </button>
                   {plan.supportText && (
                    <p className="text-xs text-gray-500 mt-4">{plan.supportText}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-20 px-4 bg-[#1a1a1a]">
          <div className="container mx-auto text-center max-w-3xl">
            <h3 className="text-3xl font-bold mb-4">Sobre Nós</h3>
            <p className="text-gray-400 text-lg">
              Na <span className="text-red-600 font-bold">TURBO PLAY STREAMING</span>, nossa missão é levar o melhor do entretenimento diretamente para você. Oferecemos uma vasta biblioteca de filmes, séries, animes, desenhos e esportes ao vivo, tudo em alta definição e com a conveniência que você merece. Nosso compromisso é com a qualidade, a variedade e um preço justo, sem contratos complicados ou fidelidade. Junte-se a nós e transforme a maneira como você assiste TV.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center max-w-3xl">
            <h3 className="text-3xl font-bold mb-2">Perguntas Frequentes</h3>
            <p className="text-gray-400 mb-12">Tiramos suas principais dúvidas sobre nosso serviço.</p>
            <div className="space-y-4 text-left">
              {faqData.map((faq, index) => (
                <div key={index} className="bg-zinc-900 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                    className="w-full flex justify-between items-center p-6 text-lg font-semibold text-left focus:outline-none"
                    aria-expanded={openFaqIndex === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>
                    <span className={`transform transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </span>
                  </button>
                  <div 
                    id={`faq-answer-${index}`}
                    className={`transition-max-height duration-500 ease-in-out overflow-hidden ${openFaqIndex === index ? 'max-h-96' : 'max-h-0'}`}
                  >
                    <div className="p-6 pt-0 text-gray-400">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="container mx-auto text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} TURBO PLAY STREAMING. Todos os direitos reservados.</p>
        </div>
      </footer>

       {/* Notification Popup */}
       <div 
         className={`fixed bottom-6 left-6 z-50 bg-green-500 text-white p-4 rounded-lg shadow-lg transition-all duration-500 ease-in-out transform ${isNotificationVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}
         role="alert"
         aria-live="assertive"
       >
         <p>🎬 <strong>{notificationUser.name}</strong> de {notificationUser.city}, {notificationUser.state} começou a usar o app</p>
       </div>
       
    </div>
  );
};

export default App;