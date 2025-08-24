import css from './Setting.module.css';

const Settings = ({SettingSelect , handleStepChange , setting, characterImages}) => {
    return (
        <div className={css.deneme}>
            <h1>Oyun Ayarları</h1>
            <div className={css.characterSelection}>
                <h2>Karakter Seçimi</h2>
                <img src={characterImages.version1} alt="" onClick={() => SettingSelect('character', 'version1')}/>
                <img src={characterImages.version2} alt="" onClick={() => SettingSelect('character', 'version2')}/>
            </div>
            {setting.character && 
                <div>
                    <h2>Test Konusu</h2>
                    <button onClick={() => SettingSelect('quizeMode', 'html')}>HTML</button>
                    <button onClick={() => SettingSelect('quizeMode', 'css')}>CSS</button>
                    <button onClick={() => SettingSelect('quizeMode', 'js')}>JS</button>
                    <button onClick={() => SettingSelect('quizeMode', 'react')}>React</button>
                </div>
            }
             {setting.quizeMode && 
                <div>
                <h2>Oyun Modu</h2>
                    <button onClick={() => SettingSelect('gameMode', 'multiple')} className={css.disabledBtn} disabled>Çoktan Seçmeli(Yakında)</button>
                    <button onClick={() => SettingSelect('gameMode', 'time')}>Zamana Karşı</button>
                </div>
             }
            {setting.gameMode && 
            <div>
                <h2>Zaman Ayarı / Soru</h2>
                
                {setting.gameMode === 'time' && 
                    <div className={css.timeSettings}>
                        <button onClick={() => SettingSelect('timeMode', '5')}>5 Saniye</button>
                        <button onClick={() => SettingSelect('timeMode', '7')}>7 Saniye</button>
                        <button onClick={() => SettingSelect('timeMode', '10')}>10 Saniye</button>
                    </div>
                }
                {setting.gameMode === 'multiple' && 
                    <div className={css.timeSettings}>
                        <button onClick={() => SettingSelect('timeMode', '5')}>10-soru 5 Dakika</button>
                        <button onClick={() => SettingSelect('timeMode', '7')}>10-soru 7 Dakika</button>
                        <button onClick={() => SettingSelect('timeMode', '10')}>10-soru 10 Dakika</button>
                    </div>
                }
            </div>
            }
            {setting.timeMode && 
                <div>
                    <button onClick={() => {handleStepChange('game')}}>Oyuna Başla</button>
                </div>
            }
        </div>
    )
}

export default Settings;
