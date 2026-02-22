import React from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
const CreatePost = () => {
const navigate = useNavigate()
 const handleSubmit = async(e)=>{
        e.preventDefault()

        const formData = new FormData(e.target)
        axios.post("http://localhost:3000/create-post" , formData)
        .then((res)=>{
              navigate("/feed")
        })
 }
  return (
    <section className=' bg-black min-h-screen  flex items-center justify-center '>
        <form className='border-2 border-white  flex flex-col gap-4 bg-black p-8 rounded-xl ' onSubmit={handleSubmit} >
             
             <h1 className='text-[40px] font-bold bg-black text-white'>Create Post</h1>
               
             <input className='flex px-5 py-3   rounded-lg  bg-white '   type="file" name='image' accept='image/*' />
            <input className='bg-white px-5 py-3 rounded-lg' type="text" name="caption" placeholder='Enter Caption' required />
            <button className='bg-blue-400 font-bold rounded-full px-3 py-3'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost
