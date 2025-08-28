import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Home() {
    const [query,setquery]=useState("")
    const [suggestion,setsuggestion]=useState([])
    const navigate =useNavigate();

    const fethsuggestion=async(value)=>{
      if(value.length<2){
        setsuggestion([])
        return ;
      }
      try{
      const res=await fetch(
           `https://en.wikipedia.org/w/api.php?action=opensearch&search=${value}&limit=5&namespace=0&format=json&origin=*`
      
      )
      const data=await res.json();
      setsuggestion(Array.isArray(data[1]) ? data[1] : []); 
    }catch(err){
      console.log(err)
    }}
    const handelclick=(e)=>{
const value=e.target.value;
setquery(value);
fethsuggestion(value)
    }
    
  return (
    <div className='home-1' >
      <div className='search'>

     <h1 >Wikipedia Search</h1><br></br>
     <input type='text'  value={query} onChange={handelclick} id='searchinput' placeholder='Enter your Topic'></input>
      </div>
      <div className='title-1'>
 {query.length > 2 && (
          <>
            {suggestion.length === 0 ? (
              <p className="title">Title not found</p>
            ) : (
              <>
              <div className='title'>

                <p className="paragraph">Please select your topic</p>
                <ul>
                  {suggestion.map((title, i) => (
                    <li
                      key={i}
                      onClick={() =>
                        navigate(`/wiki/${encodeURIComponent(title)}`)
                      }
                      className="cursor-pointer hover:underline"
                    >
                      {title}
                    </li>
                  ))}
                </ul>
              </div>
              </>
            )}
          </>
        )}
      </div>
     {/* <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="standard-basic" label="Standard" variant="standard" />
    </Box> */}
    
    </div>
  )
}

export default Home
