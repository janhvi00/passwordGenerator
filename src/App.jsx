import React, { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook : Create a reference for the input element
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(
    () => {
      let pass = "";
      let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (numberAllowed) {
        str += "0123456789";
      }
      if (charAllowed) {
        str += "!@#$%^&*()_+~`|}{[]:;?><,./-=";
      }
      // generating random password code
      for (let i = 0; i < length; i++) {
        let index = Math.floor(Math.random() * str.length + 1); // code to generate random index
        pass += str.charAt(index); // concatenating character at random index to pass no overriding previous value of pass
      }
      setPassword(pass);
    },
    [length, numberAllowed, charAllowed, setPassword] // dependencies
  );

  const copyPasswordtoClipboard = useCallback(() => {
    // Select the input field
    passwordRef.current?.select(); // Select the text field
    passwordRef.current?.setSelectionRange(0, 999);
    navigator.clipboard.writeText(password); // Copy the text inside the clipboard
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]); //whenever length , numberAllowed or charAllowed changes, recreate passwordGenerator function

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500   bg-gray-700 h-30">
      <h1 className="text-white text-center my-3">Password Generator</h1>
      <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-white text-orange-500">
        <input
          type="text"
          value={password}
          className="w-full px-3 py-1 outline-none"
          placeholder="Password"
          readOnly
          ref={passwordRef} // attaching ref to input field, now passwordRef.current will point to this input element
        />
        <button onClick={copyPasswordtoClipboard} 
        className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">
          Copy
        </button>
      </div>

      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {
              setLength(e.target.value);
            }} //Whenever the user moves the range slider, grab its new value and update my length state variable.
          />
          <label>Length: {length}</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numberAllowed}
            id="numberInput"
            className="cursor-pointer"
            onChange={(e) => {
              setNumberAllowed((prev) => !prev); //previous value ka opposite set karna hai
            }} //Whenever the user moves the range slider, grab its new value and update my length state variable.
          />
          <label>Numbers {numberAllowed}</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed}
            id="characterInput"
            onChange={() => {
              setCharAllowed((prev) => !prev);
            }}
          />
          <label htmlFor="characterInput"> Symbols</label>
        </div>
      </div>
    </div>
  );
}

export default App;
// why setpassword must be passed in callback dependencies ?
// setPassword is a state updater function provided by the useState hook in React.
// These functions are stable and do not change between renders, so they do not need to be included in the dependency array of useCallback or useEffect hooks.
// Including them in the dependency array does not cause any harm, but it's unnecessary.
// In general, you only need to include variables and functions that are defined outside the hook and can change between renders.
// In this case, since setPassword is stable, you can safely omit it from the dependency array of useCallback.
