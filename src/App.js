import { React, useState } from "react";
import Axios from "axios";
import './App.css';
import { FaSearch } from "react-icons/fa";
import { FcSpeaker } from "react-icons/fc";

function App() {
  // Setting up the initial states using react hook 'useState'
  const [data, setData] = useState("");
  const [searchWord, setSearchWord] = useState("");

  // Function to fetch information on button 
  // click, and set the data accordingly

 function getMeaning() {
    Axios.get(
      'https://api.dictionaryapi.dev/api/v2/entries/en_US/' + searchWord
    ).then((response) => {
      setData(response.data[0]);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      setData(""); // Сбросить данные при ошибке
    });
  }

  // Function to play and listen the 
  // phonetics of the searched word
  function playAudio() {
    if (data && data.phonetics && data.phonetics[0] && data.phonetics[0].audio) {
      let audio = new Audio(data.phonetics[0].audio);
      audio.play();
    } else {
      console.warn("Audio is not available for this word.");
    }
  }

  return (
    <div className="App">
      <h1>🌈 Free Dictionary 🦋</h1>
      <div className="searchBox">

        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => {
            setSearchWord(e.target.value);
          }}
        />
        <button
          onClick={() => {
            getMeaning();
          }}
        >
          <FaSearch size="20px" />
        </button>
      </div>
      {data && (
        <div className="showResults">
          <h2>
            {data.word}{" "}
            {data.phonetics && data.phonetics[0] && data.phonetics[0].audio && (
              <button
                onClick={() => {
                  playAudio();
                }}
              >
                <FcSpeaker size="26px" />
              </button>
            )}
          </h2>
          <h4>Parts of speech:</h4>
       
          {data.meanings && data.meanings[0] && (
            <p>{data.meanings[0].partOfSpeech}</p>
          )}

          <h4>Definition:</h4>
          
          {data.meanings && data.meanings[0] && data.meanings[0].definitions && data.meanings[0].definitions[0] && (
            <p>{data.meanings[0].definitions[0].definition}</p>
          )}

          <h4>Example:</h4>
         
          {data.meanings && data.meanings[0] && data.meanings[0].definitions && data.meanings[0].definitions[0] && (
            <p>{data.meanings[0].definitions[0].example}</p>
          )}

        </div>
      )}
    </div>
  );
}

export default App;