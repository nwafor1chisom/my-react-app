import React,{useState} from "react";


function Food(){


    const [foods, setFood]=useState(['Apple', 'Orange','Mango', 'Cashew'])

    function handleAddFood(){
        const newFood= document.getElementById('foodInput').value;
        document.getElementById('foodInput').value="";

        setFood( f=> [...foods, newFood]);
    }
    
    function handleRemoveFood(index){
        setFood(foods.filter((_,i)=>i !==index));
    }

    return(<div>
            <h2>List of food</h2>
            <ul>
                {foods.map((food, index)=> <li key={index} onChange={()=>handleRemoveFood(index)}>{food} </li>)}
            </ul>
            <input type="text" id="foodInput" placeholder="Enter your name" />
            <button onClick={handleAddFood}>Add Food</button>
          </div>);
}

export default Food