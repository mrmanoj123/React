//import data from "../EmployeeData/Information";
import ProjectInformation from "../Interfaces/projects";
import ProjectTasks from "../Interfaces/ProkectTasks";

export const getsingleproject = (id: number, employee: string | "") => {
    const getemployeeProjects = ProjectInformation.filter((ele) => ele.ManagerEmail === employee);
    const actualproject = getemployeeProjects.map((ele) => ele.Projects.filter((item) => item.id === id))
    return actualproject[0]
}

export const getTasks = (id: number) => {
    const getTasks = ProjectTasks.filter((ele) => ele.projectId === id)
    return getTasks
}