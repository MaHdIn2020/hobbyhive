import React from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const HobbyCategoriesWithTooltips = () => {
  const hobbyCategories = [
    {
      id: 'photography',
      name: 'Photography',
      emoji: '📷',
      tip: 'Capture moments, learn techniques, join photo walks!'
    },
    {
      id: 'painting',
      name: 'Painting',
      emoji: '🎨',
      tip: 'Watercolors, oils, or digital - express your creativity!'
    },
    {
      id: 'gardening',
      name: 'Gardening',
      emoji: '🌱',
      tip: 'Grow plants, swap seeds, and design beautiful spaces'
    },
    {
      id: 'coding',
      name: 'Coding',
      emoji: '💻',
      tip: 'Build projects, learn languages, collaborate on open source'
    },
    {
      id: 'cooking',
      name: 'Cooking',
      emoji: '👨‍🍳',
      tip: 'Share recipes, host virtual cook-alongs, master cuisines'
    },
    {
      id: 'fitness',
      name: 'Fitness',
      emoji: '💪',
      tip: 'Find workout buddies, compare routines, stay motivated'
    }
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8">
        Explore Popular Hobbies
        <span 
          className="ml-2 text-xl cursor-help"
          data-tooltip-id="main-tip"
          data-tooltip-content="Hover over the hobbies to learn more!"
        >
          ℹ️
        </span>
      </h2>
      
      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
        {hobbyCategories.map((hobby) => (
          <div 
            key={hobby.id}
            data-tooltip-id={hobby.id}
            data-tooltip-content={hobby.tip}
            className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer hover:scale-105 w-32"
          >
            <span className="text-4xl mb-2">{hobby.emoji}</span>
            <h3 className="font-medium text-lg">{hobby.name}</h3>
          </div>
        ))}
      </div>

      {/* Tooltip definitions */}
      <Tooltip id="main-tip" place="top" effect="solid" />
      {hobbyCategories.map((hobby) => (
        <Tooltip
          key={`tooltip-${hobby.id}`}
          id={hobby.id}
          place="top"
          effect="float"
          className="!bg-indigo-600 !text-white !px-3 !py-2 !text-sm !max-w-xs !text-center"
          delayShow={300}
        />
      ))}
    </section>
  );
};

export default HobbyCategoriesWithTooltips;