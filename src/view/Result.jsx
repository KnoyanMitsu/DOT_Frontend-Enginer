import React from "react";
import Card from "../component/Card";
import Button from "../component/Button";
import { useNavigate } from "react-router-dom";

function Result() {
  const score = localStorage.getItem("score");
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Card>
        <h1 className="text-primary font-bold text-2xl mb-3">Result</h1>
        <p className="text-text mb-3">Score: {score}</p>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </Card>
    </div>
  );
}

export default Result;
