import Card from "./Card";
import PropTypes from "prop-types";
import Countdowns from "./Timer";
import Button from "./Button";

CardQuestion.prototype = {
  minute: PropTypes.number.isRequired,
  currentNumber: PropTypes.number.isRequired,
  end: PropTypes.number.isRequired,
  question: PropTypes.object.isRequired,
  incorrect_answers: PropTypes.array.isRequired,
  correct_answer: PropTypes.string.isRequired,
  setSelectedAnswer: PropTypes.func.isRequired,
  timeup: PropTypes.func.isRequired,
};

function CardQuestion({
  currentNumber,
  end,
  question,
  minute,
  incorrect_answers,
  correct_answer,
  setSelectedAnswer,
  timeup,
}) {
  return (
    <Card>
      <div className="flex justify-between">
        <h1 className="text-text font-bold text-2xl mb-3">
          Question {currentNumber} of {end}
        </h1>
        <h1 className="text-text font-bold text-2xl">
          <Countdowns minute={minute} onComplete={timeup} />
        </h1>
      </div>
      <hr className="border-accent/20" />
      <div className="mt-4">
        <p>{question?.question}</p>
        <div className="grid grid-cols-2 gap-2">
          {incorrect_answers?.concat(correct_answer).map((option) => (
            <Button
              disabled={false}
              onClick={() => setSelectedAnswer(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default CardQuestion;
