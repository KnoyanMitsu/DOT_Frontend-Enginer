import React from "react";
import CardTest from "../component/CardTest";

function Home() {
  return (
    <div className="grid grid-cols-4 gap-5">
      <CardTest title="Title" totalQ={2} />
    </div>
  );
}

export default Home;
