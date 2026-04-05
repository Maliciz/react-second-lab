import React from 'react';
import Card from './Card';

interface CardData {
  title: string;
  description: string;
  image: string;
}

interface CardListProps {
  cardsData: CardData[];
}

const CardList: React.FC<CardListProps> = ({ cardsData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 xl:gap-8 hover:group">
      {cardsData.map((card, index) => (
        <div key={index} className="flex h-full w-full justify-center">
          <Card
            title={card.title}
            description={card.description}
            image={card.image}
          />
        </div>
      ))}
    </div>
  );
};

export default CardList;
