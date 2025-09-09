// const fruits=[
//         {id: 1, name:"apple", calories:66},
//         {id: 2, name:"banana", calories:89},
//         {id: 3, name:"grapes", calories:70},
//         {id: 4, name:"pine-apple", calories:90},
//     ];

// return(
//     <>
//     <List item={fruits} category="Fruits"/>
//      </>
//   );

// THE ABOVE MENTIONED LINES ARE USED IN APP.JSX, imported thourgh props!!1

function List(props){
    
    const itemList=props.item
    const cato=props.category
    const items=itemList.map(fruit=>(
        <li key={fruit.id}>{fruit.name}-{fruit.calories} calories</li>
    ));
    return(
    <div>
    <h1>{cato}</h1>
    <ol>{items}</ol>
        </div>);
}

export default List;