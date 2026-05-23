import axios from "axios";
import React, { useEffect, useState } from "react";

const Example = () => {
  const [heroes, setHeroes] = useState([]);

  async function getData() {
    const response = await axios.get(
      "https://akabab.github.io/superhero-api/api/all.json"
    );
    setHeroes(response.data);
  }

  useEffect(() => {
    getData();
  }, []);

  if (heroes.length === 0) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <img
        src={heroes[0].images.xs}
        alt={heroes[0].name}
      />
    </div>
  );
};

export default Example;
