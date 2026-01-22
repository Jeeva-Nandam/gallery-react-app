import React from 'react'
import './index.css'
const Thambnail = (props) => {
    const {imageDetails, thumbnailImage, isActive} = props
    const {thumbnailUrl, id} = imageDetails

    const clickImage = () => {
        thumbnailImage(id)
    }

    const active = isActive ? 'active' : 'inactive'
  return (
    <li className='list-container'>
        <button className={`btn ${active}`} onClick={clickImage}>
            <img src={thumbnailUrl} />
        </button>
    </li>
  )
}

export default Thambnail