import React from 'react'

function Search() {
  return (
    <>
    <div className="search mt-0 mt-md-3 position-relative">
      <input
        type='text'
        className="form-control"
        placeholder='Search for Products...'
        style={{width:"350px", maxWidth:"80vw", height:"40px", borderRadius:"20px", paddingRight:"40px"}}
      />
      <i className="bi bi-search position-absolute text-muted" style={{right:"15px", top:"50%", transform:"translateY(-50%)", cursor:"pointer"}}></i>
    </div>
    </>
  )
}

export default Search