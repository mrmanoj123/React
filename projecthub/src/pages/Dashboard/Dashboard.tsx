import React from 'react'
import Tiles from '../../Components/ManagerTiles.tsx/Tiles/Tiles'
import Charts from '../../Components/ManagerTiles.tsx/charts/charts'
import useCustomHook from '../../hooks/Logincheck'
import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Usercontext from '../../utils/conteaxtApi/UserConteaxt'
function Dashboard() {
    const context = useContext(Usercontext)
    useCustomHook(context?.login, '/dashboard')
    const navigate = useNavigate()
    return (
        <>
            <Tiles text='rahul@projecthub.com' />
            <Charts text='rahul@projecthub.com' />
        </>
    )
}

export default Dashboard