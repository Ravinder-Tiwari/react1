import { useState } from "react";

function Card() {
  const [formData, setFormData] = useState([]);
  const [input, setInput] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
    console.log(input)
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData([...formData, input]);
    setInput({ name: "", email: "" });
  };

  return (
    <div className="container">
      {/* FORM */}
      <div className="card-form">
        <form className="formContainer" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={input.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={input.email}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>
        </form>
      </div>
<div  className="cardContainer">
      {/* CARDS */}
      {formData.map((elem, key) => (
          <div key={key} className="card">
            <p>{elem.name}</p>
            <p>{elem.email}</p>
          </div>
       
      ))}
    </div>
     </div>
  );
}

export default Card;
