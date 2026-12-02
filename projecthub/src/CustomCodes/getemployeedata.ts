
import ProjectInformation from "../Interfaces/projects";
export const GetemployeeInformation = (employee?: string) => {
    const myprojects = ProjectInformation.flatMap((el) => el.Projects)
    const onemorelevel = myprojects.filter((e) => e.TeamMembers.some((er) => er === employee))
    return onemorelevel
}