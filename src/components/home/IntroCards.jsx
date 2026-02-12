import React from 'react'
import Card from '../ui/Card'
import { Clock,  ChartNoAxesColumn, Users, UserPlus,Monitor,DollarSign } from 'lucide-react';
function IntroCards() {
     //  Define card data in an array
  const cardsData = [
    {
      id: 1,
      icon: Clock,
      title: "Attendance Tracking",
      description: "Effortlessly manage employee presence with automated tracking, real-time insights, accurate reporting",
      variant: "dark"
    },
    {
      id: 2,
      icon: DollarSign,
      title: "Automated payroll",
      description: "Easily manage employee salaries, deductions and allowances with automated calculations and streamlined payroll oversight.",
      variant: "dark"
    },
    {
      id: 3,
      icon: ChartNoAxesColumn,
      title: "Attendance tracking",
      description: "Accelerate performance with fast feedback, clear goals, continuous reviews and real- time insights that drive rapid growth.",
      variant: "dark"
    },
    {
      id: 4,
      icon: Users,
      title: "Employee management",
      description: "Your entire workforce under control, from roles and profiles to documents and key details, with seamless integration across your systems.",
      variant: "dark"
    },
    {
      id: 5,
      icon: UserPlus,
      title: "Recruitment suite",
      description: "Simplify recruitment and accelerate onboarding with automated steps, clear progress tracking and a flawless new-hire experience.",
      variant: "dark"
    },
    {
      id: 6,
      icon: Monitor,
      title: "Insights & analytics",
      description: "Access fast, accurate insights and powerful analytics across your entire workforce ecosystem — all in one intelligent reporting dashboard.",
      variant: "dark"
    },
]
  return (
    <div className='max-w-360 mx-auto'>
        <div className=' mx-4 sm:mx-30 mt-15'>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardsData.map((card) => {
            const IconComponent = card.icon;
            return (
              <Card 
                key={card.id}
                icon={<IconComponent className="w-8 h-8" />}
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

export default IntroCards