
import type { ManagerProjects } from "../Interfaces/types";

const ProjectInformation: ManagerProjects[] = [

    // MANAGER 1 - Arun Kumar
    {
        ManagerId: 1,
        ManagerEmail: "arun@projecthub.com",
        Projects: [
            {
                id: 101,
                name: "Employee Management Portal",
                description: "Develop a centralized employee management application.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-10-01",
                dueDate: "2026-12-15",
                progress: 65,
                TeamMembers: ["manoj@projecthub.com", "suresh@projecthub.com"]
            },
            {
                id: 102,
                name: "Payroll Automation",
                description: "Automate monthly payroll and salary calculations.",
                status: "Not Started",
                priority: "Medium",
                startDate: "2026-11-10",
                dueDate: "2027-01-20",
                progress: 0,
                TeamMembers: ["anjali@projecthub.com", "vikram@projecthub.com"]
            },
            {
                id: 103,
                name: "Attendance Tracking System",
                description: "Build an application to track employee attendance.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-09-15",
                dueDate: "2026-12-10",
                progress: 80,
                TeamMembers: ["divya@projecthub.com", "manoj@projecthub.com"]
            },
            {
                id: 104,
                name: "Leave Management",
                description: "Create a leave request and approval workflow.",
                status: "Completed",
                priority: "High",
                startDate: "2026-07-01",
                dueDate: "2026-10-15",
                progress: 100,
                TeamMembers: ["suresh@projecthub.com", "anjali@projecthub.com"]
            },
            {
                id: 105,
                name: "Internal Communication Portal",
                description: "Develop an internal communication platform for employees.",
                status: "In Progress",
                priority: "Medium",
                startDate: "2026-10-20",
                dueDate: "2027-02-15",
                progress: 35,
                TeamMembers: ["vikram@projecthub.com", "divya@projecthub.com"]
            },
            {
                id: 106,
                name: "Employee Document Management",
                description: "Centralize employee documents and records.",
                status: "On Hold",
                priority: "Low",
                startDate: "2026-09-01",
                dueDate: "2027-01-30",
                progress: 25,
                TeamMembers: ["manoj@projecthub.com", "divya@projecthub.com"]
            },
            {
                id: 107,
                name: "Recruitment Management",
                description: "Manage recruitment, interviews and candidate records.",
                status: "Not Started",
                priority: "High",
                startDate: "2026-12-01",
                dueDate: "2027-03-15",
                progress: 0,
                TeamMembers: ["suresh@projecthub.com", "vikram@projecthub.com"]
            }
        ]
    },

    // MANAGER 2 - Priya Sharma
    {
        ManagerId: 2,
        ManagerEmail: "priya@projecthub.com",
        Projects: [
            {
                id: 201,
                name: "Customer Relationship Management",
                description: "Build a centralized CRM application.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-09-01",
                dueDate: "2026-12-20",
                progress: 75,
                TeamMembers: ["ravi@projecthub.com", "neha@projecthub.com"]
            },
            {
                id: 202,
                name: "Customer Support Portal",
                description: "Create a portal for customer complaints and support requests.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-10-05",
                dueDate: "2027-01-15",
                progress: 45,
                TeamMembers: ["karthik@projecthub.com", "pooja@projecthub.com"]
            },
            {
                id: 203,
                name: "Online Booking Platform",
                description: "Develop an online booking and reservation system.",
                status: "Not Started",
                priority: "Medium",
                startDate: "2026-12-01",
                dueDate: "2027-03-10",
                progress: 0,
                TeamMembers: ["ravi@projecthub.com", "karthik@projecthub.com"]
            },
            {
                id: 204,
                name: "Customer Feedback System",
                description: "Collect and analyze customer feedback.",
                status: "Completed",
                priority: "Medium",
                startDate: "2026-07-10",
                dueDate: "2026-10-20",
                progress: 100,
                TeamMembers: ["neha@projecthub.com", "pooja@projecthub.com"]
            },
            {
                id: 205,
                name: "E-Commerce Application",
                description: "Build a complete online shopping application.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-09-20",
                dueDate: "2027-01-30",
                progress: 60,
                TeamMembers: ["ravi@projecthub.com", "pooja@projecthub.com"]
            },
            {
                id: 206,
                name: "Customer Notification Service",
                description: "Implement automated email and SMS notifications.",
                status: "On Hold",
                priority: "Low",
                startDate: "2026-10-01",
                dueDate: "2027-02-01",
                progress: 20,
                TeamMembers: ["neha@projecthub.com", "karthik@projecthub.com"]
            },
            {
                id: 207,
                name: "Customer Analytics Dashboard",
                description: "Visualize customer engagement and business insights.",
                status: "Not Started",
                priority: "High",
                startDate: "2026-12-15",
                dueDate: "2027-04-15",
                progress: 0,
                TeamMembers: ["ravi@projecthub.com", "neha@projecthub.com"]
            }
        ]
    },

    // MANAGER 3 - Rahul Reddy
    {
        ManagerId: 3,
        ManagerEmail: "rahul@projecthub.com",
        Projects: [
            {
                id: 301,
                name: "Inventory Management System",
                description: "Manage stock, inventory and warehouse operations.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-09-15",
                dueDate: "2027-01-15",
                progress: 55,
                TeamMembers: ["ajay@projecthub.com", "swathi@projecthub.com"]
            },
            {
                id: 302,
                name: "Vendor Management Portal",
                description: "Manage vendor registration and documentation.",
                status: "Completed",
                priority: "Medium",
                startDate: "2026-06-01",
                dueDate: "2026-10-15",
                progress: 100,
                TeamMembers: ["naveen@projecthub.com", "ajay@projecthub.com"]
            },
            {
                id: 303,
                name: "Order Processing System",
                description: "Automate order creation and processing.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-10-01",
                dueDate: "2027-02-20",
                progress: 40,
                TeamMembers: ["swathi@projecthub.com", "naveen@projecthub.com"]
            },
            {
                id: 304,
                name: "Warehouse Tracking",
                description: "Track warehouse operations and product movement.",
                status: "Not Started",
                priority: "High",
                startDate: "2026-12-01",
                dueDate: "2027-03-20",
                progress: 0,
                TeamMembers: ["ajay@projecthub.com", "naveen@projecthub.com"]
            },
            {
                id: 305,
                name: "Product Catalog Management",
                description: "Create and maintain a centralized product catalog.",
                status: "In Progress",
                priority: "Medium",
                startDate: "2026-09-20",
                dueDate: "2027-01-10",
                progress: 70,
                TeamMembers: ["swathi@projecthub.com", "ajay@projecthub.com"]
            },
            {
                id: 306,
                name: "Supply Chain Automation",
                description: "Automate supply chain operations and tracking.",
                status: "On Hold",
                priority: "Low",
                startDate: "2026-10-15",
                dueDate: "2027-03-15",
                progress: 15,
                TeamMembers: ["naveen@projecthub.com", "swathi@projecthub.com"]
            },
            {
                id: 307,
                name: "Purchase Order Management",
                description: "Manage purchase orders and approval processes.",
                status: "Not Started",
                priority: "Medium",
                startDate: "2027-01-01",
                dueDate: "2027-04-15",
                progress: 0,
                TeamMembers: ["ajay@projecthub.com", "swathi@projecthub.com"]
            }
        ]
    },

    // MANAGER 4 - Sneha Rao
    {
        ManagerId: 4,
        ManagerEmail: "sneha@projecthub.com",
        Projects: [
            {
                id: 401,
                name: "Business Analytics Dashboard",
                description: "Develop dashboards for business performance analysis.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-09-01",
                dueDate: "2026-12-30",
                progress: 80,
                TeamMembers: ["harish@projecthub.com", "keerthi@projecthub.com"]
            },
            {
                id: 402,
                name: "Financial Reporting System",
                description: "Automate financial reports and statements.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-10-01",
                dueDate: "2027-01-20",
                progress: 50,
                TeamMembers: ["sandeep@projecthub.com", "lakshmi@projecthub.com"]
            },
            {
                id: 403,
                name: "Sales Performance Tracker",
                description: "Track sales targets and team performance.",
                status: "Completed",
                priority: "Medium",
                startDate: "2026-06-15",
                dueDate: "2026-10-10",
                progress: 100,
                TeamMembers: ["harish@projecthub.com", "sandeep@projecthub.com"]
            },
            {
                id: 404,
                name: "Expense Management System",
                description: "Manage employee expenses and reimbursements.",
                status: "Not Started",
                priority: "High",
                startDate: "2026-12-01",
                dueDate: "2027-03-01",
                progress: 0,
                TeamMembers: ["keerthi@projecthub.com", "lakshmi@projecthub.com"]
            },
            {
                id: 405,
                name: "Performance Evaluation Portal",
                description: "Manage employee performance reviews.",
                status: "In Progress",
                priority: "Medium",
                startDate: "2026-10-15",
                dueDate: "2027-02-15",
                progress: 35,
                TeamMembers: ["harish@projecthub.com", "lakshmi@projecthub.com"]
            },
            {
                id: 406,
                name: "Budget Planning Application",
                description: "Plan and monitor departmental budgets.",
                status: "On Hold",
                priority: "Low",
                startDate: "2026-09-10",
                dueDate: "2027-02-28",
                progress: 25,
                TeamMembers: ["sandeep@projecthub.com", "keerthi@projecthub.com"]
            },
            {
                id: 407,
                name: "Business Intelligence Integration",
                description: "Integrate multiple business data sources for reporting.",
                status: "Not Started",
                priority: "Critical",
                startDate: "2027-01-01",
                dueDate: "2027-04-30",
                progress: 0,
                TeamMembers: ["harish@projecthub.com", "sandeep@projecthub.com"]
            }
        ]
    },

    // MANAGER 5 - Kiran Kumar
    {
        ManagerId: 5,
        ManagerEmail: "kiran@projecthub.com",
        Projects: [
            {
                id: 501,
                name: "Document Management System",
                description: "Centralized document storage and management.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-09-01",
                dueDate: "2026-12-20",
                progress: 70,
                TeamMembers: ["vamsi@projecthub.com", "meghana@projecthub.com"]
            },
            {
                id: 502,
                name: "Workflow Automation Platform",
                description: "Automate internal business workflows.",
                status: "In Progress",
                priority: "Critical",
                startDate: "2026-10-01",
                dueDate: "2027-02-15",
                progress: 45,
                TeamMembers: ["chandu@projecthub.com", "deepika@projecthub.com"]
            },
            {
                id: 503,
                name: "IT Asset Management",
                description: "Track company hardware and software assets.",
                status: "Completed",
                priority: "Medium",
                startDate: "2026-06-01",
                dueDate: "2026-10-01",
                progress: 100,
                TeamMembers: ["vamsi@projecthub.com", "chandu@projecthub.com"]
            },
            {
                id: 504,
                name: "Helpdesk Ticketing System",
                description: "Manage IT support tickets and resolutions.",
                status: "In Progress",
                priority: "High",
                startDate: "2026-09-20",
                dueDate: "2027-01-30",
                progress: 60,
                TeamMembers: ["meghana@projecthub.com", "deepika@projecthub.com"]
            },
            {
                id: 505,
                name: "Application Security Audit",
                description: "Evaluate application security and access controls.",
                status: "Not Started",
                priority: "Critical",
                startDate: "2026-12-01",
                dueDate: "2027-03-15",
                progress: 0,
                TeamMembers: ["vamsi@projecthub.com", "deepika@projecthub.com"]
            },
            {
                id: 506,
                name: "Cloud Migration Project",
                description: "Migrate internal applications to cloud infrastructure.",
                status: "On Hold",
                priority: "Medium",
                startDate: "2026-10-10",
                dueDate: "2027-03-30",
                progress: 20,
                TeamMembers: ["chandu@projecthub.com", "meghana@projecthub.com"]
            },
            {
                id: 507,
                name: "Internal Knowledge Portal",
                description: "Create a knowledge-sharing platform for employees.",
                status: "Not Started",
                priority: "Low",
                startDate: "2027-01-01",
                dueDate: "2027-04-15",
                progress: 0,
                TeamMembers: ["vamsi@projecthub.com", "meghana@projecthub.com"]
            }
        ]
    }
];

export default ProjectInformation;
