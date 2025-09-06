import React, { useState } from 'react';
import Mealcards from './Mealcards';
import './Mainpage.css';

// 👇 video ko import karo
import videoFile from "../assets/video.mp4";

const Mainpage = () => {
  const [data, setData] = useState();
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("");

  const handleInput = (e) => {
    setSearch(e.target.value);
  }

  const myFun = async () => {
    if (search === "") {
      setMsg("Please enter something.");
    } else {
      const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
      const res = await get.json();
      setData(res.meals);
      setMsg("");
    }
  }

  return (
    <div className="main-container">
      {/* Video Background */}
      <video className="background-video" autoPlay loop muted playsInline>
        <source src={videoFile} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay for readability */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="content">
        <h1 className='heading'>Food Recipe App</h1>
        
        <div className="searchBar">
          <input 
            type="text" 
            placeholder="Search dishes..." 
            value={search} 
            onChange={handleInput} 
          />
          <button onClick={myFun}>Search</button>
        </div>

        {msg && <h3 className="msg">{msg}</h3>}

        <div className="cards-container">
          <Mealcards detail={data}/>
        </div>
      </div>
    </div>
  );
}

export default Mainpage;

