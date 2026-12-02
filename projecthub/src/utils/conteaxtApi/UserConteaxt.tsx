import { createContext } from "react";
import type
{
    Dispatch,
    SetStateAction
} from 'react'


interface usertype {
    isManager: boolean;
    SetManager: Dispatch<SetStateAction<boolean>>;
    login: boolean,
    userdetails: string | ""
}
const Usercontext = createContext<usertype | undefined>(undefined)

export default Usercontext;