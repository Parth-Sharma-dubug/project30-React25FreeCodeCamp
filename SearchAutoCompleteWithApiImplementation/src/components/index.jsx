/* eslint-disable no-empty */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react"
import Suggestions from "./suggestions";

export default function SearchAutocomplete() {

    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(null)
    const [searchParam, setSearchParam] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)
    const [filteredUsers, setFilteredUsers] = useState()

    function handleChange(event) {
        const query = event.target.valuetoLowerCase()
        setSearchParam(query);
        if (query.length  > 1) {
            const filteredData = users && users.length ? users.filter((item) => item.toLowerCase().indexOf(query) > -1) : [];
            setFilteredUsers(filteredData)
            setShowDropdown(true)
        }
        else {
            showDropdown(false)
        }
    }


    function handleClick(event){
        
    }

    async function fetchListOfUsers() {
        try {
            setLoading(true)
            const response = await fetch('https://dummyjson.com/users');
            const data = await response.json()

            console.log(data)
            if (data && data.users && data.users.length) {
                setUsers(data.users.map(userItem => userItem.firstName))
                setLoading(false)
                setError(null)
            }
        }
        catch (error) {
            console.log(error);
            setError(error)
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchListOfUsers()
    }, [])


    return <div className="search-autocomplete-container">
        {
            loading?(
                <h1>Loading Data | Please wait</h1>
            ):(
                <input onChange={handleChange} value={searchParam} type="text" name="search-users" placeholder="search user here..." />
            )
        }
        {
            showDropdown && <Suggestions data={filteredUsers}/>
        }
    </div>
}