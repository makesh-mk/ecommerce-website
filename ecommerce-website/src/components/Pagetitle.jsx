import React, { useEffect } from 'react'

function Pagetitle({title}) {

    useEffect(()=>{
          document.title=title;
    },[title])
  return null;
}

export default Pagetitle