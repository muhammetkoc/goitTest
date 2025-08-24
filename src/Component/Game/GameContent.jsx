import css from './Game.module.css';
const GameContent= () => {
    return (
        <>  
            <h2>Soru Başlığı!</h2>
            <div className={css.questionContainer}>
                <div className={css.question}>
                    1.cevap
                </div>
                <div className={css.question}>
                    2.cevap
                </div>
                <div className={css.question}>
                    3.cevap
                </div>
                <div className={css.question}>
                    4.cevap
                </div>
            </div>
        </>
    )
}

export default GameContent;