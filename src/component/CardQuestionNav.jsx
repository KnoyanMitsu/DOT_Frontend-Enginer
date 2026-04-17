import Card from "./Card";
import PropTypes from "prop-types";

CardQuestionNav.prototype = {
  totalQ: PropTypes.array.isRequired,
  current: PropTypes.number.isRequired,
};

function CardQuestionNav({ totalQ, current }) {
  return (
    <Card>
      <h1 className="mb-5">Question List</h1>
      <hr className="border-accent/20 mb-5" />
      <div className="grid grid-cols-4 gap-2">
        {totalQ.map((_, index) => (
          <button
            key={index}
            className={`border-2 border-accent/20 p-3 text-text rounded-2xl  ${index + 1 === current ? "bg-accent text-white" : ""}`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </Card>
  );
}

export default CardQuestionNav;
