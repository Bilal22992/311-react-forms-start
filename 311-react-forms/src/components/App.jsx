import React, {useState} from "react";

function App() {

const [inputValue,setinputValue]=useState("");
const [h1Value,seth1Value]=useState("");
  function valueChanged(event){
  

  setinputValue(event.target.value);
  }

function InputValueSubmit(){

seth1Value(inputValue);

}




  return (
    <div className="container">
      <h1>{h1Value} </h1>
      <input onChange={valueChanged} type="text" placeholder="What's your name?" value={inputValue} />
      <button  onClick={InputValueSubmit}>Submit</button>
    </div>
  );
}

export default App;
