1) React is a Single Page Application . It renders index.html on the browser . Through vite , a JS script is embeded in the index.html file
which takes up the element from main.jsx and connects it to the root and forms dom tree to render on the browser

2) To render a recat component , start its name with a uppercase letter

3) In JSX , we can render only one element , that is why we prefer creating a div. We can also return a 
empty div (<> ...... </>) -> This is called as fragment

4) For good practice , the first letter of file should also be in the upper case ( to indicate that these are the components )
Only main.jsx is in small letter case



5) Create own react element -> Modular Approach -> In main.jsx create element using React.createElement -> variables and evaluated expression

6) Use of hooks : Maintaing changes in the UI becomes easy ( dont hvae to do document.getId etc )

7) State changes are asynchronus . Doesn't immediately changes in the UI
let [counter , setCounter] = useState(5)
  
  //let counter = 15;
  const addValue = ()=>{
    
    setCounter(counter+1)  // Value has become 16
    console.log("value added" , counter); // UI will show only 15

    // fix is this 
    // setCounter(prevCounter => prevCounter+1) // now when new state has loaded , then summation will be done

  }

  8) Props : We can reuse a component 

