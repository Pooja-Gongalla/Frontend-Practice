

import React, {useState} from 'react';
import Child from './Child';
function Parent()
{
       const [inputValue,setinputValue]=useState("");
       const handleInputChange=(value)=>
       {
         setinputValue(value);
       };
       
       return (
         <div>
              <h2>Parent Component</h2>
              <Child onInputChange={handleInputChange} />
         </div>
         )
  
  }


import React from "react";
function Child({onInputChange})
{
      const handleChange=(e)=>
      {
        onInputChange(e.target.value);
      };
      return 
      (
        <div>
            <h3>Child Component</h3>
            <input type="text" placeholder="Type something..." onChange={handleChange} />
        </div>
        )
  }
