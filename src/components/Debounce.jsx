import React, { useEffect, useState } from 'react'


const Debounce = () => {

    const [search, setSearch] = useState("");
    const [debounceSearch, setDebouncedSearch] = useState("");

    const users = ["Rahul", "Amit", "Neha", "simran"]

    useEffect(()=>{
       const timer = setTimeout(() => {
        setDebouncedSearch(search)
       }, 500);

        return () => clearTimeout(timer);
    }, [search])

    const filteredUsers = users.filter(user =>
        user.toLowerCase().includes(debounceSearch.toLowerCase())
    );

  return (
    <div>
        <input value={search} onChange={(e)=> setSearch(e.target.value)} placeholder='Search'/>

        {filteredUsers.map((user, i)=>(
            <p key={i}>{user}</p>
        ))}
    </div>
  )
}

export default Debounce