import React from 'react'
import Tab from '../ui/Tab';
import TeamManagementTab from '../tabs content/TeamManagementTab';
import SolutionTab from '../tabs content/SolutionTab';
import PricingTab from '../tabs content/PricingTab';
function AllTabs() {
     // our tabs array
  const tabs = [
    {
      label: 'Team Management',  // Button text
      content: <TeamManagementTab />  //this is the related tab.
    },
    {
      label: 'Solutions',
      content: <SolutionTab /> ,
    },
    {
      label: 'Pricing',
      content: <PricingTab /> ,
    }
  ];
  return (
    <div>
        
      <div className="max-w-360 mx-auto">
   
    <div className='mt-8'>
        <Tab tabs={tabs} defaultActive={0} />
    </div>
      </div>
  
    </div>
  )
}

export default AllTabs