import React from 'react'
import { TabCard } from '../ui/Card';

function TeamManagementTab() {
     //  Define card data in an array
  const cardsData = [
    {
      id: 1,
      
      title: "Profile engine",
      description: "A unified system that brings all your workforce records together into one clear profile view.",
      variant: "dark"
    },
    {
      id: 2,

      title: "Team index",
      description: "An intuitive company map designed to help you discover and reach any team member in no time.",
      variant: "dark"
    },
    {
      id: 3,
      
      title: "Recruitment flow",
      description: "A streamlined hiring dashboard that tracks every candidate’s journey from first contact to a signed offer.",
      variant: "dark"
    },
    {
      id: 4,
    
      title: "System parameters",
      description: "A comprehensive data hub that provides a complete, 360-degree view of your entire workforce.",
      variant: "dark"
    },
    {
      id: 5,
      
      title: "Identity protocol",
      description: "A secure, encrypted vault that protects sensitive employee credentials and personal data.",
      variant: "dark"
    },
    {
      id: 6,
    
      title: "Logic mapping",
      description: "A smart organizational tool that defines clear reporting lines, roles and access permissions for everyone.",
      variant: "dark"
    },
]
  return (
    <div className='max-w-360 mx-auto'>
        <div className='mx-4 sm:mx-30 mt-15 pb-0'>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardsData.map((card) => {
            const IconComponent = card.icon;
            return (
              <TabCard 
                key={card.id}
                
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

export default TeamManagementTab