import React, { createContext, useState } from 'react'
export const coursedatacontext=createContext()



function ContextAPI({children}) {
    const [getdata,setgetdata]=useState([])
  return (
    <>
    <coursedatacontext.Provider value={{getdata,setgetdata}}>
        {children}
    </coursedatacontext.Provider>




    </>
  )
}

export default ContextAPI