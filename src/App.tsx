import React from 'react';
import CardList from './components/CardList';

interface CardData {
  title: string;
  description: string;
  image: string;
}

const cardsData: CardData[] = [
  {
    title: 'Лісова прогулянка',
    description: 'Чарівна лісова атмосфера з неймовірними краєвидами природи, що захоплюють дух.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Місто вночі',
    description: 'Освітлене мегаполіс в нічний час, яке живе своїм життям та ніколи не спить.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop'
  },
  {
    title: 'Гірський пейзаж',
    description: 'Високі гори та мальовничі долини створені для справжніх шукачів пригод.',
    image: 'https://images.unsplash.com/photo-1600493304552-106fc07c2883?w=400&h=300&fit=crop'
  },
  {
    title: 'Морський берег',
    description: 'Спокійні хвилі та білосніжний піщаний пляж - ідеальне місце для вашого відпочинку.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop'
  },
  {
    title: 'Захід сонця',
    description: 'Теплі кольори західного сонця, що дарують спокій, натхнення та гармонію.',
    image: 'https://images.unsplash.com/photo-1444090542259-0af8fa96557e?w=400&h=300&fit=crop'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden font-inter selection:bg-indigo-500/30">
      
      {/* Decorative Animated Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob pointer-events-none"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-2xl opacity-20 animate-blob animation-delay-4000 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto py-16 px-6 lg:px-8">
        <header className="mb-20 text-center animate-float">
          <h1 className="text-5xl md:text-7xl font-outfit font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            Мальовничі краєвиди
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-400 font-light">
            Відкрийте для себе найдивовижніші куточки нашої планети
          </p>
        </header>
        
        <main>
          <CardList cardsData={cardsData} />
        </main>
      </div>
    </div>
  );
};

export default App;