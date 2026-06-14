import React,{ useContext } from 'react'
import {UserContext} from './App'

// function UseContext() {
//   return (
//     <div>
//     <UserContext.Consumer>
//         {
//             user => {
//                 return <div>
//                     User Context value {user}
//                 </div>
//             }
//         }
//     </UserContext.Consumer>
//     </div>
//   )
// }


function UseContext() {
  const user = useContext(UserContext)
    return <div> The value passed from the App.jsx is : {JSON.stringify(user)}</div>
  
}

export default UseContext
 