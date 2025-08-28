import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

function Aritecle() {
    const [art,setart]=useState(null);
    const {title}=useParams()

   useEffect(()=>{
    const fetchItem =async () => {
    try {
        const res= await fetch( `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            title
          )}`)
          const data=await res.json();
          setart(data)
    } catch (error) {
        console.log(error)
    }
   };
   fetchItem();
}, [title]);

if(!art){
    return<>
    <div>
        <p>loading</p>
    </div>
    </>
}
  return (
    <div >
        <div className='home-2' >
      <h2>{art.title}</h2>
        {art.thumbnail && (
          <img
            src={art.thumbnail.source}
            alt={art.title}
             className='image'
          />
        )}
        <br></br>
         <p className="para-1">{art.extract}</p>
         <br></br>
      

        <a
          href={art.content_urls.desktop.page}
          target="_blank"
          rel="noopener noreferrer"
          className="r"
          
        >
          Read more on Wikipedia
        </a><br></br><br></br><br></br>
        <Link
          to="/"
          className="r"
        >
          🔙 Back to Search
        </Link>
         </div>
    </div>
  )
}

export default Aritecle
