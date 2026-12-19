import React from 'react'
import click from '../../assets/click.mp3'

export default function Button({buttonName, func, type, btnClassname}) {
    const sound = () => {  new Audio(click).play() }
    return (
        <button 
        // className= 'button'
        className={btnClassname ? btnClassname : 'button'}
        onClick={(e) => { sound(); func(e); }}
        type={type}
        >
            {/* {` ݁₊ ${buttonName} ⊹`} */}
            {buttonName}
        </button>
    )
}
