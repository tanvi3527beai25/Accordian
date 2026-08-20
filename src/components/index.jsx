import React from 'react'
import accordionData from './data'
import { useState } from 'react'
import './style.css'

function Accordian() {
    const[selected, setSelected] = useState(null);


    function showAnswer(getCurrentId){
        setSelected(getCurrentId == selected?null:getCurrentId)
    }
  return (
    <div>
        {
            accordionData.map((item)=>{
                return <div key={item.id} className="items">
                <div onClick={()=>showAnswer(item.id)} className="title">
                    <h3>{item.question}</h3>
                    <span>+</span>
                    </div>
                    {
                        selected == item.id
                        ? <div className='answer'>{item.answer}</div>
                        :null
                    }
                    </div>
            })
        }
    </div>
  )
}

export default Accordian