import React, { useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const key = '1816fc6bfeb0dd480dab7ad723961e3f';

  async function getData() {
    try {
      const response = await axios.get(
        `https://cors-anywhere.herokuapp.com/https://superheroapi.com/api/${key}/1/image`
      );
      console.log(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return <div>App</div>;
};

export default App;
