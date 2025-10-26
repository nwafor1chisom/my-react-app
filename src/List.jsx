


function List(){
    const fruits=['apple', 'mango', 'sugarcane','orange']
    const listItems= fruits.map(fruit=> <li>{fruit}</li>);
    return(<ol>{listItems}</ol>);
}

export default List