import React from 'react'
import Calendar from '../../Components/Calendar/Calendar'
import "./Calendar.css"
import useCustomHook from '../../hooks/Logincheck'
import { useContext } from 'react'


import Usercontext from '../../utils/conteaxtApi/UserConteaxt'
const Calendarp = () => {
    const context = useContext(Usercontext)
    useCustomHook(context?.login, '/calendar')
    //const navigate = useNavigate()
    return (
        <Calendar />
    )
}

export default Calendarp