//import type data from '../EmployeeData/Information'

import type { Dispatch, SetStateAction } from "react"
import type { ProjectTask } from "./ProkectTasks"


export interface EmployeeOptions {
    name: string,
    path: string
}

export interface userEmail {
    email: string
}

export interface updatelogin {
    login: boolean,
    setlogin: Dispatch<SetStateAction<boolean>>,
    isManager: boolean,
    SetManager: Dispatch<SetStateAction<boolean>>
}
export interface Project {
    id: number;
    name: string;
    description: string;
    status: "Not Started" | "In Progress" | "Completed" | "On Hold";
    priority: "Low" | "Medium" | "High" | "Critical";
    startDate: string;
    dueDate: string;
    progress: number;
    TeamMembers: string[];
}

export interface ManagerProjects {
    ManagerId: number;
    ManagerEmail: string;
    Projects: Project[];
}

export interface projectItem {
    pid: number,
    name: string,

}

interface managerDetails {
    name: string,
    email: string
}
// interface TeamDetails {
//     name: string
// }
interface ProjectInformations {
    id: number,
    projectname: string,
    description: string,
    status: string
    priority: string
    startDate: string
    dueDate: string
    progress: number
    TeamMembers: string[]
}
export interface Userprofile {
    name: string,
    email: string,
    NickName: string,
    Address: string,
    JoinedDate: string,
    ContactNumber: string,
    IsManager: boolean,
    managerDetails: managerDetails,
    Team: string[],
    Projects: ProjectInformations[],
    Tasks: ProjectTask[]
}
export interface calendar {
    MonthName: string,
    NumberofDays: number
}