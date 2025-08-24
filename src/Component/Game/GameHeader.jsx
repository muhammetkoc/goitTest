import css from './Game.module.css';
const GameHeader= ({startGame, characterImages, time, isGameFinished}) => {
    let mode = '';
    switch (startGame.gameMode) {
        case 'time':
            mode = "Zamana Karşı";
            break;
    
        default:
            mode = "Çoktan Seçmeli";
            break;
    }
    return (
        <>
            <img 
            src={startGame.character == 'version1' ? characterImages.version1 : characterImages.version2}
            alt={startGame.character} 
            className={css.headerImg}
             />
            <p className={css.headerTitle}>{mode}-{startGame.quizeMode}</p>
            {isGameFinished && (
                <> 
                    <p></p>
                </>
            )}
            {!isGameFinished && (
                <> 
                    <p className={css.headerTimer}> <b>{time}</b> SN</p>
                </>
            )}
        </>
    )
}

export default GameHeader;