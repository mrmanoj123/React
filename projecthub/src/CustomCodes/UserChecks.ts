import data from "../EmployeeData/Information";
import ProjectInformation from "../Interfaces/projects";
import type { Userprofile } from "../Interfaces/types";
import ProjectTasks from "../Interfaces/ProkectTasks";
import calendarEvents from "../EmployeeData/meetings";


const addresses = [
    "12, MG Road, Bengaluru, Karnataka, India - 560001",
    "24, Jubilee Hills, Hyderabad, Telangana, India - 500033",
    "15, T. Nagar, Chennai, Tamil Nadu, India - 600017",
    "8, Banjara Hills, Hyderabad, Telangana, India - 500034",
    "32, Satellite Road, Ahmedabad, Gujarat, India - 380015",
    "19, Anna Nagar, Chennai, Tamil Nadu, India - 600040",
    "45, Sector 62, Noida, Uttar Pradesh, India - 201309",
    "7, Residency Road, Bengaluru, Karnataka, India - 560025",
    "21, Koregaon Park, Pune, Maharashtra, India - 411001",
    "16, MVP Colony, Visakhapatnam, Andhra Pradesh, India - 530017",
    "123 Main Street, New York, NY, USA - 10001",
    "456 Sunset Boulevard, Los Angeles, CA, USA - 90028",
    "789 Market Street, San Francisco, CA, USA - 94103",
    "321 Michigan Avenue, Chicago, IL, USA - 60601",
    "654 Congress Avenue, Austin, TX, USA - 78701",
    "987 Peachtree Street, Atlanta, GA, USA - 30309",
    "147 Ocean Drive, Miami Beach, FL, USA - 33139",
    "258 Broadway, Seattle, WA, USA - 98101",
    "369 Park Avenue, Boston, MA, USA - 02108",
    "741 Main Street, Dallas, TX, USA - 75201"
];

const contactNumbers = [
    "+91 90000 10001",
    "+91 90000 10002",
    "+91 90000 10003",
    "+91 90000 10004",
    "+91 90000 10005",
    "+91 90000 10006",
    "+91 90000 10007",
    "+91 90000 10008",
    "+91 90000 10009",
    "+91 90000 10010",

    "+1 202-555-0101",
    "+1 202-555-0102",
    "+1 202-555-0103",
    "+1 202-555-0104",
    "+1 202-555-0105",
    "+1 202-555-0106",
    "+1 202-555-0107",
    "+1 202-555-0108",
    "+1 202-555-0109",
    "+1 202-555-0110"
];



const usercheck = (user: string) => {

    const isManager = data.find((ele) => ele.Email === user);

    if (isManager) {
        return {
            role: "Manager",
            user: isManager
        };
    }

    const isEmployee = data
        .flatMap((ele) => ele.Employees)
        .find((e) => e.Email === user);

    if (isEmployee) {
        return {
            role: "Employee",
            user: isEmployee
        };
    }

    return null;
};


export
    const getuserdetails = (text: string) => {
        const userinofrmation: Userprofile = {
            name: "",
            email: "",
            NickName: "",
            Address: "",
            JoinedDate: "",
            ContactNumber: "",
            Team: [],
            Projects: []
            ,
            managerDetails: {
                name: "",
                email: ""
            },
            IsManager: false,
            Tasks: []
        }
        const userprofile = data.flatMap((item) => item.Employees.filter((user) => user.Email === text))
        const userproject = ProjectInformation.flatMap((project) => project.Projects.filter((userdata) => userdata.TeamMembers.includes(text)))
        const userTeam = data.find((e) =>
            e.Employees.some((item) => item.Email === text)
        );
        const userTasks = ProjectTasks.filter((e) => e.assignedTo.toLowerCase() === text)


        userinofrmation.name = userprofile[0].name
        userinofrmation.email = userprofile[0].Email
        userinofrmation.NickName = userprofile[0].name.slice(0, 2)
        userinofrmation.Address = addresses[Math.floor(Math.random() * addresses.length)]
        userinofrmation.ContactNumber = contactNumbers[Math.floor(Math.random() * contactNumbers.length)]
        userinofrmation.JoinedDate = "10/5/2022"
        userproject.forEach((ele) => {
            userinofrmation.Projects.push({
                id: ele.id,
                projectname: ele.name,
                description: ele.description,
                status: ele.status,
                priority: ele.priority,
                startDate: ele.startDate,
                dueDate: ele.dueDate,
                progress: ele.progress,
                TeamMembers: [...ele.TeamMembers]
            });
        });
        userinofrmation.Team = userTeam?.Employees.map((e) => e?.Email) ?? []
        userinofrmation.managerDetails = {
            name: userTeam?.name ?? "",
            email: userTeam?.Email ?? ""

        }
        userinofrmation.Tasks = userTasks
        console.log(userinofrmation)
        return userinofrmation




    }
export default usercheck;



export const getmanagermeetings = (user: string) => {
    const ManagercalendarEvents = calendarEvents.filter((ele) => ele.managerEmail === user)
    return ManagercalendarEvents

}

