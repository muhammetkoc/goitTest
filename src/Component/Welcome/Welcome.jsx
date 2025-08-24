import css from './Welcome.module.css';

const  Welcome =  ({handleStepChange}) => {
    return (
        <div>
            <h1 className={css.headline}>GoIT Testine Hoşgeldiniz!</h1>
            <h2>Bugüne kadar öğrendiklerini test etmek ister misin?</h2>
            <h3>Oyun Kuralları</h3>
            <h2>Zamana Karşı Tüm Soruları Cevapla</h2>
            <button onClick={() => {handleStepChange('settings')}}>Oyuna Başla!</button>
        </div>
    )
}
    export default Welcome