import React from 'react'
import { TabCard } from '../ui/Card';

function PricingTab() {
     //  Define card data in an array
 const cardsData = [
  {
    id: 1,
    title: "Starter",
    description:
      "Perfect for small teams getting started. Includes essential workforce management tools, team directory, and basic reporting features.",
    price: "$19",
  
    variant: "dark"
  },
  {
    id: 2,
    title: "Professional",
    description:
      "Designed for growing companies. Advanced recruitment workflows, performance tracking, custom roles, and priority support included.",
    price: "$49",
   
    variant: "dark" // you can style this as the featured plan
  },
  {
    id: 3,
    title: "Enterprise",
    description:
      "For large organizations needing full control. Includes advanced security, custom integrations, analytics suite, and dedicated account management.",
    price: "$70",
  
    variant: "dark"
  }
];

  return (
    <div className='max-w-360 mx-auto'>
        <div className='mx-4 sm:mx-30 mt-15 pb-0'>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardsData.map((card) => {
            
            return (
              <TabCard 
                key={card.id}
                price={card.price}
                title={card.title}
                description={card.description}
                variant={card.variant}
              />
            );
          })}
        </div>
        </div>
    </div>
  )
}

export default PricingTab