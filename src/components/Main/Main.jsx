import React, { useContext } from 'react'


import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'
export const Main = () => {
  const {onSent,recentPromt,showResult,loading,resultData,setInput,input}=useContext(Context)
  return (
    <div className='main'>
        <div className="nav">
            <p> Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>
<div className="main-container">
  {!showResult
  ?<>
  <div className="greet">
        <p><span>Hello, Sidharth</span></p>
        <p>How Can I Help You Today....?</p>
    </div>
    <div className="cards">
        <div className="card">
            <p>Ideas to Improve My Daily Productivity Without Stressing Out</p>
            <img src={assets.compass_icon} alt="" />
        </div>
          <div className="card">
            <p>Help Me Prepare for Tomorrow’s Important Job Interview</p>
            <img src={assets.bulb_icon} alt="" />
        </div>
          <div className="card">
            <p>Fix My Code Error and Explain the Logic Clearly</p>
            <img src={assets.code_icon} alt="" />
        </div>
          <div className="card">
            <p>Suggest Simple Ways to Make My Day More Positive</p>
            <img src={assets.bulb_icon} alt="" />
        </div>
        </div>
  </>
  :
  <div className='result'>
<div className="result-title">
  <img src={assets.user_icon} width='40px' alt="" />
  <p>{recentPromt}</p>
</div>
<div className="result-data">
  <img src={assets.gemini_icon} alt="" />
  {loading
  ?
  <div className="loader">
<hr />
<hr />
<hr />
  </div>
  :
<p dangerouslySetInnerHTML={{__html:resultData}}></p>
}
  
</div>
  </div>
}
    
    
    <div className="main-bottom">
        <div className="search-box">
            <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Tell me whats on your mind…' />
            <div>
                <img src={assets.gallery_icon} alt="" />
                  <img src={assets.mic_icon} alt="" />
                    {input?<img onClick={()=>onSent()} src={assets.send_icon} alt="" />:null}
            </div>
        </div>
        <p className="bottom-info">
        porro, ullam magnam quisquam ipsum nam culpa quaerat labore?
        </p>
    </div>
</div>

    </div>
  )
}
