import React , { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
   const [userdata,setUserdata] = useState([])


   const getdata = async () =>{
       const response = await axios.get('https://picsum.photos/v2/list?page=7&limit=10')
       setUserdata(response.data)
       console.log(userdata);
    }

    useEffect(function(){
       getdata()
    },[])
    let PrintUserData = <h3 className='text-gray-600 text-2xl font-bold '>No User Avalible</h3>
    if (userdata.length>0) {
        PrintUserData = userdata.map(function(elem,idx){
          return <div key={idx}>
            <a href={elem.url}>
                 <div className='bg-white h-60 w-70 rounded-xl overflow-hidden'>
               <img src={elem.download_url} className=' h-full w-full object-cover '/>
          </div>
          <h2>{elem.author}</h2>
            </a>
          </div>
        })
    }

  return (
    <div className='bg-black text-white p-4 overflow-auto '>
      <div className='flex flex-wrap gap-9'>{PrintUserData}</div>
    </div>
  
  )
}

export default App
