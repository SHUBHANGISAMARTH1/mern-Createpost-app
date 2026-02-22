import React, { useState , useEffect } from 'react'
import axios from "axios"

const Feed = () => {
  
  const [posts, setPosts] = useState([])

  useEffect(()=>{
    axios.get("http://localhost:3000/posts")
    .then((res)=>{
      setPosts(res.data.posts)
    })
  } , [])

  return (
    <section className='bg-black min-h-screen w-full flex flex-wrap p-15'  >
      {posts.length > 0 && posts.map((posts) => (
        <div key={posts._id} className='w-80 flex  flex-col items-start justify-start   ml-5 mb-10px'>
          <img  className="w-150 h-100 mt-20 p-5 rounded-md border-2 border-white"  src={posts.image} alt={posts.caption} />
          <p className='text-white font-bold'>Caption  :  {posts.caption}</p>
        </div>
        
      ))}

    </section>
  )
}

export default Feed
