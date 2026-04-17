import React from "react";
import PropTypes, { func, number, string } from "prop-types";
import Card from "./Card";

CardTest.prototype = {
  title: string,
  totalQ: number,
  deadline: number,
  onClick: func,
};

function CardTest({ title, totalQ, deadline, onClick }) {
  return (
    <Card>
      <h1 className="text-primary font-bold text-2xl">{title}</h1>
      <p className="text-text">Question {totalQ}</p>
      <p className="text-text/50">{deadline} minute</p>
      <div className="flex justify-end items-center">
        <button
          className="bg-secondary p-3 text-text rounded-2xl"
          onClick={onClick}
        >
          Start
        </button>
      </div>
    </Card>
  );
}

export default CardTest;
