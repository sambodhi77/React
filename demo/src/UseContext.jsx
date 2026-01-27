import React from 'react'
import { createContext , useContext } from 'react'

const ThemeContext = createContext();

function Child()
{
    const theme = useContext(ThemeContext);
    return <> Theme is {theme}</>
}

function XYZ()
{
    const theme = useContext(ThemeContext);
    return <> Theme is {theme}</>
}

function ABC()
{
    const theme = useContext(ThemeContext);
    return <> Theme is {theme}</>
}

const UseContext = () => {
  return (
    <ThemeContext.Provider value="dark">

            <Child />

            <XYZ/>

            <ABC/>

    </ThemeContext.Provider>
  )
}

export default UseContext