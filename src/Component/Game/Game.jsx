import { useState , useEffect } from 'react';
import css from './Game.module.css';
import GameHeader from "./GameHeader";
import GameContent from "./GameContent";

const Game = ({startGame, characterImages, gameOption, quizeMode, gameTime, setSteps, setSetting }) => {
    const [questionIndex, setQuestiontionIndex] = useState({
        index : 0,
        result : null,
        timeout : null,
        selectedAnswer: null
    });
    const [userAnswers, setUserAnswers] = useState([]);

    const questions = gameOption[quizeMode];
    const isGameFinished = questionIndex.index >= questions.length;
    const question = !isGameFinished ? questions[questionIndex.index] : null;

    const [time, setTime] = useState(gameTime);
    const [isClickable, setIsClickable] = useState(true);
    useEffect(() => {
        setTime(gameTime); 
    }, [questionIndex.index, gameTime]); 

     useEffect(() => {
        if (time > 0) {
        const timerId = setInterval(() => {
            setTime(prevTime => prevTime - 1);
        }, 1000);
        return () => clearInterval(timerId);
        }
    }, [time]);
    useEffect(() => {
        if (isGameFinished) {
            const gameData = {
                quizeMode,
                gameOption,
                userAnswers
            };
            localStorage.setItem("gameRecord", JSON.stringify(gameData));
        }
    }, [isGameFinished, quizeMode, gameOption, userAnswers]);

    useEffect (() => {
        if (isGameFinished || !question) return;
        setIsClickable(true);
        const timer = setTimeout(() => {
            setQuestiontionIndex(prev => ({
                ...prev,
                result: `Zaman Doldu! Doğru Cevap: ${question.correct_answer}`
            }));

            setUserAnswers(prev => [
                ...prev,
                { 
                    question: question.question_name,
                    selected: null,
                    correct: question.correct_answer,
                    isCorrect: false
                }
            ]);

            setTimeout(() => {
                setQuestiontionIndex(prev => ({
                    ...prev,
                    index: prev.index + 1,
                    result: null
                }));
            }, 3000);
        }, gameTime * 1000);
        setQuestiontionIndex(prev => ({
            ...prev,
            timeout: timer
        }));
        return () => clearTimeout(timer);
    }, [questionIndex.index, question, gameTime, isGameFinished, question]);

    const checkAnswer = (value) => {
        if (!isClickable || !question) return;
        setIsClickable(false);
        if (questionIndex.timeout) {
            clearTimeout(questionIndex.timeout);
            setTime(0);
        }
        const isCorrect = value === question.correct_answer;
        const resultMessage = isCorrect ? 'Doğru Cevap!' : `Yanlış cevap! Doğru cevap: ${question.correct_answer}`;

        setUserAnswers(prev => [
            ...prev,
            { 
                question: question.question_name,
                selected: value,
                correct: question.correct_answer,
                isCorrect
            }
        ]);

        setQuestiontionIndex(prev => ({
            ...prev,
            result: resultMessage,
            selectedAnswer: value
        }));

        setTimeout(() => {
            setQuestiontionIndex(prev => ({
                ...prev,
                index: prev.index + 1,
                result: null,
                selectedAnswer: null
            }));
        }, 3000);
    };

    const checkRate = (value) => {
        if (value >= 8) {
            return 'Çok Başarılısın!';
        } else if (value >= 6) {
            return 'Başarılısın! Tekrar Etmeyi Unutma';
        } else if (value >= 4) {
            return 'İdare Eder! Tekrar Çalışmalara Başlamalısın!';
        } else if (value >= 2) {
            return 'Sonuç Çok Kötü! Çalışmaya Acil Başlamalısın!';
        } else if (value >= 0) {
            return 'Kimse Görmeden Sayfayı Yenile ve Çalışmaya Başla!';
        } else {
            return 'Sonuç Yok';
        }
    };
    const reStartGame = () => {
        setQuestiontionIndex({
            index: 0,
            result: null,
            timeout: null,
            selectedAnswer: null
        });
        setUserAnswers([]);
    };
     const goHome = () => {
        setSteps({
        start: true,
        settings: false,
        game: false,
        });
        setSetting({
            character : null,
            quizeMode : null,
            gameMode : null,
            timeMode : null
        });
    };

    return (
        <>
            <div className={css.header}>
                <GameHeader startGame={startGame} characterImages={characterImages} time={time}  isGameFinished = {isGameFinished}/>
            </div>
            <div className={css.questionContainer}>
                {isGameFinished ? (
                    <div className={css.gameResult}>
                        <h2>Tüm sorular bitti!</h2>
                        <p className={css.gameRate}>{questions.length} / {userAnswers.filter(ans => ans.isCorrect).length}</p>
                        <h2>{checkRate(userAnswers.filter(ans => ans.isCorrect).length)}</h2>
                        <button onClick={reStartGame}>Tekrar Başla</button>
                        <button onClick={goHome}>Anasayfaya Dön</button>
                    </div>
                ) : (
                    <>
                        {questionIndex.result && (
                            <div  className={css.resultBox}>
                                <div className={css.resultMessage}>{questionIndex.result}</div>
                            </div>
                        )}
                        <div className={css.questionBox}>
                            <h2>{question.question_name}</h2>
                        </div>
                        <div className={css.questionContainer}>
                            {question.anwers.map((answer, index) => {
                                let buttonClass = css.answerButton;
                                if (questionIndex.result) {
                                    if (answer === question.correct_answer) {
                                        buttonClass = `${css.answerButton} ${css.success}`;
                                    } else if (answer === questionIndex.selectedAnswer && answer !== question.correct_answer) {
                                        buttonClass = `${css.answerButton} ${css.wrong}`;
                                    }
                                }

                                return (
                                    <div key={index} className={`${css.question} ${buttonClass} `} onClick={() => isClickable && checkAnswer(answer)} >
                                        {answer}
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Game;
