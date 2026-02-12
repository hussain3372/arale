import React from 'react'
import { TabCard } from '../ui/Card';

function SolutionTab() {
     //our card data in an array
 const cardsData = [
  {
    id: 1,
    title: "Workforce Management",
    description:
      "Centralize employee data, streamline HR operations, and gain real-time visibility into your organization from a single, unified platform.",
    variant: "dark"
  },
  {
    id: 2,
    title: "Talent Acquisition",
    description:
      "Optimize your hiring process with structured pipelines, candidate tracking, and collaborative recruitment tools built for growing teams.",
    variant: "dark"
  },
  {
    id: 3,
    title: "Performance & Growth",
    description:
      "Drive employee development with goal tracking, performance reviews, and actionable insights that align teams with company objectives.",
    variant: "dark"
  },
  {
    id: 4,
    title: "Compliance & Security",
    description:
      "Protect sensitive data and ensure regulatory compliance with enterprise-grade security and role-based access control.",
    variant: "dark"
  },
  {
    id: 5,
    title: "Organizational Planning",
    description:
      "Design clear reporting structures, define responsibilities, and adapt your organization to scale with confidence.",
    variant: "dark"
  },
  {
    id: 6,
    title: "Analytics & Insights",
    description:
      "Make data-driven decisions with advanced workforce analytics, custom reports, and real-time performance dashboards.",
    variant: "dark"
  },
];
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

export default SolutionTab