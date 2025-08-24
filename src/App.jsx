import 'normalize.css';
import { useState,  } from 'react';
import css from './App.module.css'
import Welcome from './Component/Welcome/Welcome';
import Settings from './Component/Settings/Settings';
import Game from './Component/Game/Game';
import version1 from './assets/version1.png'
import version2 from './assets/version2.png'

import TimeQuestions from './data/timeQuestion.json';
import multipleQuestions from './data/multipleQuestions.json'
function App() {
  const [steps , setSteps] = useState({
    start : true,
    settings : false,
    game : false,
  });
  const [setting, setSetting] = useState({
    character : null,
    quizeMode : null,
    gameMode : null,
    timeMode : null

  });
  const characterImages = {
    version1,
    version2 
  }
  const handleStepChange = (step) => {
    setSteps(prev => {
      return {
        ...prev,
        start : step === 'start',
        settings: step === 'settings',
        game : step === 'game'
      }
    });
  }
  const SettingSelect = (type,value) => {
    setSetting(prev => {
      return {
        ...prev,
        [type]: value
      }
    })
  }
  let gameOption = [];
  if (setting.gameMode === 'time') {
    gameOption = TimeQuestions;
  } else {
    gameOption = multipleQuestions;
  }
  return (
    <div className={css.container} >
      <div className={css.row}>
        {steps.start && <Welcome handleStepChange={handleStepChange}/>}
        {steps.settings &&
         <Settings 
         SettingSelect={SettingSelect}
         handleStepChange={handleStepChange}
         setting = {setting}
         characterImages = {characterImages}
        />}
        {steps.game && <Game startGame={setting} 
        characterImages = {characterImages} 
        quizeMode = {setting.quizeMode}
        gameOption ={gameOption}
        gameTime = {setting.timeMode}
        setSteps = {setSteps}
        setSetting = {setSetting}
        /> }

      </div>
    </div>
  )
}

export default App
