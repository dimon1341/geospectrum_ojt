import React, {useState, useEffect} from 'react';
import './App.css';

// Lightbox
import FsLightbox from "fslightbox-react";


import JEREMIAH_1 from './JEREMIAH_1.jpg';
import JEREMIAH_2 from './JEREMIAH_2.JPG';
import JEREMIAH_3 from './JEREMIAH_3.jpg';
import chess6 from './chess6.gif';
import cat_chess7 from './cat-chess7.gif';
import marker_img from './marker-icon.png'; 
import backspc_img from './backspace_img.png';
import fb_icon from './fb_icon.png';
import twitter_icon from './twitter_icon.png';
import linkedin_icon from './linkedin_icon.png';

import IconButton from '@mui/material/IconButton';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

import RS1 from './images/Day1_Exercise_map.png';
import RS2 from './images/ICEYE_GRD_OJT_Marimon_symbology.png';
import RS3 from './images/HW2_map.png';
import RS4 from './images/NDRE_Map.png';
import RS5 from './images/EVI_Map.png';
import RS6 from './images/CIRE_Map.png';
import RS7 from './images/NDVI_Map.png';
import RS8 from './images/Chlorophyll-a Map.png';
import RS9 from './images/Supervised_map.png';
import RS10 from './images/HabitatSuitabilityMap_Marimon.png';
import MKT1 from './images/MKT1.png';
import MKT2 from './images/MKT2.png';
import MKT3 from './images/MKT3.png';
import MKT4 from './images/MKT4.png';
import MKT5 from './images/MKT5.png';
import MKT6 from './images/MKT6.png';
import MKT7 from './images/MKT7.png';
import MKT8 from './images/MKT8.png';
import MKT9 from './images/MKT9.png';
import MKT10 from './images/MKT10.png';
import MKT11 from './images/MKT11.png';
import MKT12 from './images/MKT12.png';
import VID1 from './videos/CEBI_talent.png'
import VID2 from './videos/IT_comm1.png'
import VID3 from './videos/IT_comm2.png'
import VID4 from './videos/RS_racing.png'

import axios from "axios";

import { MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import {useRef} from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';



function App() {
  return (
    <div className="App">
      
    <MapLoopSection/>
    <div className="div_icons">
      {/* <button>My OJT outputs</button> */}
      <a href="https://www.facebook.com/jeremiah.marimon.9" target="_blank"><img src={fb_icon} width="100%"/></a>
      <a href="#" target="_blank"><img src={twitter_icon} width="100%"/></a>
      <a href="https://www.linkedin.com/in/jeremiah-marimon-7947b2147/" target="_blank"><img src={linkedin_icon} width="100%"/></a>
    </div>
    <div className="bg-image">  </div> 
    <ProfileCard/> 
    <div style={{display: "flex", flexDirection:"row", marginBottom: "40px",}}>
      <div style={{width: "400px", alignItems: "center", padding: 0, display: "flex", justifyContent: "center", }}>
        <img src={cat_chess7} alt="cute-cat" style={{marginTop: "50px", marginLeft: "60px", width: "70%", transform: "scaleX(-1)"}}/>
        <img src={cat_chess7} alt="JEREMIAH pic" style={{position: "fixed", marginTop: "0px", marginLeft: "2000px", width: "40%", zIndex: "100"}}/>
      </div>
      <div style={{margin: "20px"}}> 
        <Calculator/>
      </div>
      <Timer/>

      <div style={{width: "500px", alignItems: "center", padding: 0, display: "flex", justifyContent: "center", }}>
        <img src={chess6} alt="chess gif" style={{marginTop: "40px", marginRight: "85px", width: "65%", transform: "scaleX(-1)"}}/>
      </div>
    </div>
    <hr/>

    <LeafletMap/>
    <Form/>
    <OjtOutput/>
    <OjtVideos/>
    {/* <BloopersAndVids/> */}
    </div>
  );


  function ProfileCard() {
    const [img1, setImg1] = useState(JEREMIAH_2);

    const changeImage = () => {
      if(img1 === JEREMIAH_1) {
        setImg1(JEREMIAH_2)
      }
      else if (img1 === JEREMIAH_2) {
        setImg1(JEREMIAH_3)
      }
      else {
        setImg1(JEREMIAH_1)
      }
    }
    
    return(
      <div className="bg-text">
        <h2 id="hello_greeting">Hello!</h2>
        <div className="img_details"> 
          <div style={{alignItems: "center", padding: 0, display: "flex", justifyContent: "center", }}>
            <IconButton onClick={()=>changeImage()} style={{color: "white", alignItems: "center"}}> <ArrowBackIosIcon/> </IconButton>
            <div style={{width:"700px", }}>
            <img src={img1} alt="JEREMIAH pic" style={{height:'390px', border: "3px solid white"}}/>
            </div>
            <IconButton onClick={()=>changeImage()} style={{color: "white", alignItems: "center"}}> <ArrowForwardIosIcon/> </IconButton>
          </div>

          <div className="contact_details">
          </div>
        </div>

        <h3> My name is Jeremiah!</h3>
        <p> I am an incoming fourth-year Geodetic engineering student of UP Diliman. I am already 22 years old. 
            I play chess.
        </p>
        
        {/* <p> I am currently an intern at Geospectrum Marketing Services. </p> */}
              
      </div>
    )
  }

  function Calculator() {
    function display(value) {
      document.getElementById("calc_input").value += value
  }
  
  function clear_input() {
      document.getElementById("calc_input").value = ""
  }
  
  function eval_expr() {
      document.getElementById("calc_input").value = eval(document.getElementById("calc_input").value)
      
  }
  
  function backspace_expr() {
      var expr;
      expr = document.getElementById("calc_input").value
      expr = expr.slice(0,-1) + ""
      document.getElementById("calc_input").value = expr
      
  }
    return(
        <div id="large_cont"> 
            <div id="container">
                <input id="calc_input"/>
            </div>
            <div id="last_container">
                <button id="clear_button" onClick={()=>clear_input()}>CLEAR</button>
                <button id="back_button" onClick={()=>backspace_expr()}><img src={backspc_img} width="20" /></button>
            </div>
            <div id="container">
                <div id="box"><button onClick={()=>display(1)} id="calc_button">1</button></div>
                <div id="box"><button onClick={()=>display(2)} id="calc_button">2</button></div>
                <div id="box"><button onClick={()=>display(3)} id="calc_button">3</button></div>
                <div id="box"><button onClick={()=>display('/')} id="calc_button">÷</button></div>
            </div>
            
            <div id="container">
                <div id="box"><button onClick={()=>display(4)} id="calc_button">4</button></div>
                <div id="box"><button onClick={()=>display(5)} id="calc_button">5</button></div>
                <div id="box"><button onClick={()=>display(6)} id="calc_button">6</button></div>
                <div id="box"><button onClick={()=>display('*')} id="calc_button">×</button></div>
            </div>

            <div id="container">
                <div id="box"><button onClick={()=>display(7)} id="calc_button">7</button></div>
                <div id="box"><button onClick={()=>display(8)} id="calc_button">8</button></div>
                <div id="box"><button onClick={()=>display(9)} id="calc_button">9</button></div>
                <div id="box"><button onClick={()=>display('-')} id="calc_button">-</button></div>
            </div>
            <div id="container">
                <div id="box"><button onClick={()=>display('.')} id="calc_button">.</button></div>
                <div id="box"><button onClick={()=>display(0)} id="calc_button">0</button></div>
                <div id="box"><button onClick={()=>eval_expr()} id="calc_button">=</button></div>
                <div id="box"><button onClick={()=>display('+')} id="calc_button">+</button></div>
            </div> 
            
        </div>
    )
  }

  function Timer() {
    const [minute1, setMinute1] = useState(0);
    const [minute2, setMinute2] = useState(0);
    const [second1, setSecond1] = useState(0);
    const [second2, setSecond2] = useState(0);
    const [isStart, setIsStart] = useState(false);
    const [timer_label, setTimerLabel] = useState("Start Timer");

    const someMethod = () => {
      if(isStart === false) {
        setTimerLabel('Pause')
        setIsStart(true)
      }

      else {
        setTimerLabel('Resume')
        setIsStart(false)
      }
    }

    const addSecond = () => {

      if(second1 < 9) {
        setSecond1(second1 + 1)
      } else {
        setSecond1(0)
        setSecond2(second2 + 1)
      }
      
      if(second2 === 5 && second1 === 9) {
        setSecond2(0)
        setMinute1(minute1 + 1)
      }
      if(minute1 === 9 && second2 === 5 && second1 === 9) {
        setMinute1(0)
        setMinute2(minute2 + 1)
      } 
    }
    
    const resetTimer = () => {
      setIsStart(false)
      setSecond1(0)
      setSecond2(0)
      setMinute1(0)
      setMinute2(0)
      setTimerLabel("Start Timer")
      

    }
    useEffect(() => {
      
      if(isStart) {
        const timer = setTimeout( ()=>addSecond(), 1000);
        return () => clearTimeout(timer);
      }
    }, [isStart, second1])

    return(
      <div className="form_timer"> 
        <button onClick={()=>someMethod()} className="start_timer_button">{timer_label}</button>
        <button onClick={()=>resetTimer()} className="start_timer_button" disabled={isStart}>Reset</button>
        {minute2}{minute1}{":"}{second2}{second1}
      </div>
    )
  }

  function Form() {
    const [name, setName] = useState('')
    const [year, setYear] = useState('')
    const [course, setCourse] = useState('')
    const [message, setMessage] = useState('')

    const submitForm = async () => {
      let data = {
        name: name, 
        year: year,
        course: course,
        message: message
      }
      await axios.post('http://localhost:5000/route/post', data).then(() => alert("ok"))
    }

    return(
      <div>
        <div className="form"> 
          <br/>
          <br/>
          <h2>Ask me anything! </h2>
          <p className="form_p">Name * </p> <input className="form_input" value={name} onChange={(e) => setName(e.target.value)}/>
          <p className="form_p">Year *</p><input className="form_input" value={year} onChange={(e) => setYear(e.target.value)}/>
          <p className="form_p">Email Address *</p><input className="form_input" value={course} onChange={(e) => setCourse(e.target.value)}/>
          <p className="form_p">Message *</p><textarea className="form_input_message" value={message} cols="40" onChange={(e) => setMessage(e.target.value)}/>
          <br/>
          <button style={{width: "80px", height: "40px", backgroundColor: "black", color: "white", fontSize: "100%", borderRadius: "3px"}} onClick={()=>submitForm()}>Submit</button>
        </div>
      </div>
    )
  }

  function MapLoopSection() {
    const [result_array, Setarray] = useState("");
    const array_2 = ["Gabrielle", "Hazzelle Mae", "Sofia Marie"]
    const [show_not, Setclick] = useState(false)
    const concat_num = item => {
      return (
        <div key={item} style={{padding: "10px"}}>{item}</div>
      )
    }
    
    const showIntern = () => {
      if (show_not === false) {
        Setclick(true)
        Setarray(array_2.map(concat_num))
      } else {
        Setclick(false)
        Setarray("")
      }
      

    }

    return(
      
      <div style={{ position: "absolute", zIndex: "5", marginLeft: "91%", height: "40px", marginTop: "3.8%"}}>
        <button onClick={()=>showIntern()} style={{cursor: "pointer", width: "120px", height: "150%", backgroundColor: "rgb(0,80,0, 1)",
          border: "1px solid white", borderRadius: "2.5px", color: "white", fontSize: "95%", }}>My Colleagues</button>

        <div id="intern_content" style={{position: "absolute", backgroundColor: "#f1f1f1", overflow: "auto", }}>{result_array}</div>
      </div>
      
    )
  }

  function LeafletMap() {
    const [center, setCenter] = useState({lat: 9.83333, lng: 124.166666})
    const ZOOM_LEVEL = 9.45;
    const mapRef = useRef();
    const markerIcon = new L.Icon({
      // className: "custom-marker",
      iconUrl: marker_img,
      iconSize: [41,25.6],
      iconAnchor: [12, 41], 
      popupAnchor: [0, -41],
    })
      

    return(
      <div style={{display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", marginTop: "20px"}}>  
          <div>
            <h2> Where I live</h2>
          </div>
          <MapContainer
            center = {center}
            zoom = {ZOOM_LEVEL}
            ref = {mapRef}
          >
              <TileLayer url='https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png' attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' />
              <Marker position={[9.672948, 123.8730]} icon={markerIcon}> 
              <Popup> Tagbilaran City, Bohol </Popup>
              </Marker>
              {/* <Popup> Tagbilaran City, Bohol </Popup> */}
          </MapContainer>
      </div>
    )
  }

function OjtOutput() {
  const imageSources_RS = [
    RS1, 
    RS2,
    RS3,
    RS4,
    RS5,
    RS6,
    RS7,
    RS8,
    RS9,
    RS10   
  ];

  const imageSources_IT = [];

  const imageSources_MKT = [
    MKT1, 
    MKT2,
    MKT3,
    MKT4,
    MKT5,
    MKT6,
    MKT7,
    MKT8,
    MKT9,
    MKT10,
    MKT11,
    MKT12   
  ];

  const [toggler, setToggler] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [tag, setTag] = useState(imageSources_RS);
  const [lightboxKey, setLightboxKey] = useState(0);

  // console.log(tag);  // Uncomment for debugging if needed

  const switchTag = (newTag) => {
    setTag(newTag);
    setCurrentImageIndex(0);
    setToggler(false);
    setLightboxKey(prev => prev + 1);  // Increment to force remount
  };

  const openLightbox = (imageIndex) => {
    setCurrentImageIndex(imageIndex);
    setToggler(!toggler);
  };

  return(
    <div className="ojtOutputCont">
      <div className="ojt_buttons"> 
        <button onClick={() => switchTag(imageSources_RS)}>RS</button>
        <button onClick={() => switchTag(imageSources_IT)}>IT</button>
        <button onClick={() => switchTag(imageSources_MKT)}>MARKETING</button>
        {/* <button onClick={() => switchTag(imageSources_BAV)}>BLOOPERS AND VIDS</button> */}
      </div>
      <div className="ojtGalleryCont">
        <div className="gallery">
          {tag.map((image, index) => (
            <div key={index}>
              <img src={image} onClick={() => openLightbox(index)} />
            </div>
          ))}
        </div>

        <FsLightbox
          key={lightboxKey}  // Added to force remount on tag switch
          toggler={toggler}
          sources={tag}
          sourceIndex={currentImageIndex}
        />
      </div>
    </div>
  );
}

  // function BloopersAndVids() {
  //   const [toggler, setToggler] = useState(false);
  //   const [currentImageIndex, setCurrentImageIndex] = useState(0);
  //   const openLightbox = (imageIndex) => {
  //     setCurrentImageIndex(imageIndex);
  //     setToggler(!toggler);
  //   };

  //   const vidSources_BAV = [
  //     VID4,
  //     VID2,
  //     VID3,
  //     VID1,
  //   ];


  //   return(
  //     <div>
  //       <div className="ojt_buttons">
  //         <button>VIDS</button>
  //       </div>

  //       <div className="ojtGalleryCont">
  //         <div className="gallery">
  //           { vidSources_BAV.map(
  //               vid => 
  //               <div key={vidSources_BAV.indexOf(vid)}>
  //                 <video onClick={() => openLightbox(vidSources_BAV.indexOf(vid))}>
  //                   <source src={vid} type="video/mp4" />
  //                 </video>
  //               </div>
  //             )
  //           }

  //           <FsLightbox
  //           toggler={toggler}
  //           sources={vidSources_BAV}
  //           sourceIndex={currentImageIndex}
  //           />

  //         </div>
  //       </div>
  //     </div>
  //   )
  // }

function OjtVideos() {
  // Updated data structure: array of objects with src and url
  const imageData = [
    { src: VID1, url: 'https://drive.google.com/open?id=1raIw3e8br2JZQEea4knPioaGtA_kDmHe&authuser=4&t=2' },
    { src: VID2, url: 'https://drive.google.com/open?id=1rvhbXqQ3Dbz2zEc-SdvmU2towDhNlWuD&authuser=4&t=1' },
    { src: VID3, url: 'https://drive.google.com/open?id=1NlQUJD9MxXKnPpCXyqpDi3R8WGdEqhb5&authuser=4&t=1' },
    { src: VID4, url: 'https://drive.google.com/open?id=1JhFmjJLejG4Dhywu3Cm0BXwmS_UE6VJN&authuser=4&t=1' },
  ];

  // Handler to open URL in a new tab
  const openUrl = (url) => {
    window.open(url, '_blank');
  };

  return (
    <div className="ojtOutputCont">
      <div className="ojt_buttons">
        <button>Videos</button>
      </div>
      <div className="ojtGalleryCont">
        <div className="gallery">
          {imageData.map((item, index) => (
            <div key={index}>
              <img
                src={item.src}
                onClick={() => openUrl(item.url)}
                alt={`Video thumbnail ${index + 1}`} // Add alt text for accessibility
                style={{ cursor: 'pointer' }} // Optional: make it look clickable
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
}

export default App;
