import React, { useState } from 'react'

 const tabs = [
        { title: "Tab 1", content: "This is the content of Tab 1" },
        { title: "Tab 2", content: "This is the content of Tab 2" },
        { title: "Tab 3", content: "This is the content of Tab 3" }
    ];

const Tabs = () => {
    const [activeIndex , setActiveIndex] = useState(0);
  return !tabs || tabs.length=== 0 ? <p className='error'>No Data Available</p> :(
    <div className='tab-container'>
        <div className='tab-title-container'>
            {
                tabs.map((tab,index) => {
                    return(
                        <button style={{borderBottom: activeIndex === index ? "1px solid blue" : "none"}} onClick={() => setActiveIndex(index)} className='tab'>
                            {tab.title || `Tab ${index + 1}`}
                        </button>
                    )
                })
            }
        </div>

        <div className='content'>
            {
                tabs[activeIndex].content || `Content ${activeIndex + 1}`
            }
        </div>
    </div>

    
  )
}

export default Tabs
