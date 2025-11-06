import {StrictMode} from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'

function MyApp(){
    return (
        <div>
            <h1>Custom App</h1>
        </div>
    )
}

const anotherUser = "New user"
// let us create our own react element
const reactElement = React.createElement(
    'a',
    {
       href : 'https://google.com' ,
       target:'_blank' 
    },
    'click me to visit google',

    // now the variables will be injected bcz the tree is
    // already formed
    anotherUser

)

createRoot(document.getElementById('root')).render(
  
    reactElement

)
