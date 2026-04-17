import React, { useEffect, useState } from "react";
import CardQuestion from "../component/CardQuestion";
import CardQuestionNav from "../component/CardQuestionNav";
import axiosGet from "../utils/axiosGet";
import saveAnswer from "../utils/saveAnswer";
import result from "../utils/result";

function Test() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const question = questions[currentIndex];
  const end = questions?.length || 0;
  useEffect(() => {
    const questions = JSON.parse(localStorage.getItem("questions"));
    if (questions) {
      const currentIndex = localStorage.getItem("current-index");
      if (currentIndex) {
        setCurrentIndex(Number(currentIndex));
      }
      setQuestions(questions);
      return;
    }

    const fetchQuestions = async () => {
      try {
        const data = await axiosGet(
          "https://opentdb.com/api.php?amount=20&category=11&difficulty=easy&type=multiple",
        );
        setQuestions(data.results);
        localStorage.setItem("questions", JSON.stringify(data.results));
      } catch (err) {
        console.error(err);
      }
    };
    fetchQuestions();
  }, []);

  const [userAnswers, setUserAnswers] = useState(() => {
    const savedAnswers = localStorage.getItem("answer");
    return savedAnswers ? JSON.parse(savedAnswers) : {};
  });

  const handleAnswerSelected = (answer) => {
    if (currentIndex < end - 1) {
      setCurrentIndex(currentIndex + 1);
      localStorage.setItem("current-index", currentIndex + 1);
    }

    if (currentIndex === end - 1) {
      handleSubmit();
    }
    setUserAnswers((prevAnswers) => {
      const updateAnswers = {
        ...prevAnswers,
        [currentIndex]: answer,
      };
      saveAnswer(updateAnswers);
      return updateAnswers;
    });
  };

  const handleSubmit = () => {
    result(questions, userAnswers);
  };

  return (
    <div className="flex flex-col md:grid md:grid-cols-3 gap-5">
      <div className="col-span-2">
        <CardQuestion
          currentNumber={currentIndex + 1}
          end={end}
          question={question}
          incorrect_answers={question?.incorrect_answers}
          correct_answer={question?.correct_answer}
          minute={1}
          setSelectedAnswer={handleAnswerSelected}
          timeup={handleSubmit}
        />
      </div>
      <div className="col-span-1">
        <CardQuestionNav totalQ={questions} current={currentIndex + 1} />
      </div>
    </div>
  );
}

export default Test;
