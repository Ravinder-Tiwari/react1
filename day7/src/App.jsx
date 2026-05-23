import React from 'react';


const App = () => {
  function btnclick() {
    console.log("hey click krdiya tune");

  }
  //   function handleSubmit(e){
  //     e.preventDefault();
  //     console.log("submitted");
  //   }
  // return (
  //   <div>
  //     <form onSubmit={handleSubmit}>
  //       <button type="submit">Submit</button>
  //     </form>
  //   </div>

  // );
  function handleChange() {
console.log("value changed");
  }

return(
  <input onInput={() =>console.log("typing")} />
)
};

export default App;