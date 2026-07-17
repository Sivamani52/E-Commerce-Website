import React from 'react'
import "./Hero.css"
import hand_icon from '../../assets/Frontend_Assets/hand_icon.png'
import arrow_icon from '../../assets/Frontend_Assets/arrow.png'
import hero_image from '../../assets/Frontend_Assets/hero_image.png'





function Hero() {
  return (
    <div className='Hero'>
        <div className="hero-left">
            <h2>NEW ARRAIVALS ONLY</h2>
            <div>
                <div className="hand-icon">
                    <p>new</p>
                    <img src={hand_icon} alt="" />
                </div>
            </div>
            <p>collections</p>
            <p>for everyone</p>

        </div>
     
      <div className="latest-btn">
        <div>Latest Collection</div>
        <img src={arrow_icon} alt="" />
      </div>

      <div className="hero-right">
         <img src={hero_image} alt="" />
      </div>


    </div>
  )
}

export default Hero
