const employees = [
  {
    id: 1,
    firstName: "Arjun",
    email: "employee1@example.com",
    password: "123",
    taskNo: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newtask: true,
        completed: false,
        faild: false,
        taskTitle: "Prepare Report",
        taskDescription: "Prepare monthly sales report",
        taskDate: "2025-01-05",
        taskCategory: "Reporting"
      },
      {
        active: false,
        newtask: false,
        completed: true,
        faild: false,
        taskTitle: "Team Meeting",
        taskDescription: "Attend weekly team meeting",
        taskDate: "2025-01-02",
        taskCategory: "Meeting"
      },
      {
        active: false,
        newtask: false,
        completed: false,
        faild: true,
        taskTitle: "Client Follow-up",
        taskDescription: "Follow up with inactive client",
        taskDate: "2025-01-01",
        taskCategory: "Client"
      }
    ]
  },
  {
    id: 2,
    firstName: "Amit",
    email: "employee2@example.com",
    password: "123",
    taskNo: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        active: true,
        newtask: true,
        completed: false,
        faild: false,
        taskTitle: "Bug Fix",
        taskDescription: "Fix login page bug",
        taskDate: "2025-01-06",
        taskCategory: "Development"
      },
      {
        active: false,
        newtask: false,
        completed: true,
        faild: false,
        taskTitle: "Code Review",
        taskDescription: "Review teammate code",
        taskDate: "2025-01-03",
        taskCategory: "Development"
      },
      {
        active: false,
        newtask: false,
        completed: false,
        faild: true,
        taskTitle: "Deploy Update",
        taskDescription: "Deploy new version to server",
        taskDate: "2025-01-04",
        taskCategory: "Deployment"
      }
    ]
  },
  {
    id: 3,
    firstName: "Priya",
    email: "employee3@example.com",
    password: "123",
    taskNo: {
      active: 1,
      newTask: 3,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newtask: true,
        completed: false,
        faild: false,
        taskTitle: "Design Banner",
        taskDescription: "Create banner for campaign",
        taskDate: "2025-01-07",
        taskCategory: "Design"
      },
      {
        active: false,
        newtask: false,
        completed: true,
        faild: false,
        taskTitle: "Logo Update",
        taskDescription: "Update company logo",
        taskDate: "2025-01-02",
        taskCategory: "Design"
      },
      {
        active: false,
        newtask: false,
        completed: false,
        faild: true,
        taskTitle: "UI Review",
        taskDescription: "Review UI feedback",
        taskDate: "2025-01-01",
        taskCategory: "Review"
      }
    ]
  },
  {
    id: 4,
    firstName: "Suresh",
    email: "employee4@example.com",
    password: "123",
    taskNo: {
      active: 2,
      newTask: 0,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newtask: true,
        completed: false,
        faild: false,
        taskTitle: "Inventory Check",
        taskDescription: "Check warehouse inventory",
        taskDate: "2025-01-08",
        taskCategory: "Operations"
      },
      {
        active: false,
        newtask: false,
        completed: true,
        faild: false,
        taskTitle: "Supplier Call",
        taskDescription: "Call supplier for updates",
        taskDate: "2025-01-04",
        taskCategory: "Operations"
      },
      {
        active: false,
        newtask: false,
        completed: false,
        faild: true,
        taskTitle: "Delivery Schedule",
        taskDescription: "Schedule delivery dates",
        taskDate: "2025-01-03",
        taskCategory: "Logistics"
      }
    ]
  },
  {
    id: 5,
    firstName: "Neha",
    email: "employee5@example.com",
    password: "123",
    taskNo: {
      active: 0,
      newTask: 3,
      completed: 0,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newtask: true,
        completed: false,
        faild: false,
        taskTitle: "Customer Support",
        taskDescription: "Respond to customer tickets",
        taskDate: "2025-01-09",
        taskCategory: "Support"
      },
      {
        active: false,
        newtask: false,
        completed: true,
        faild: false,
        taskTitle: "FAQ Update",
        taskDescription: "Update FAQ section",
        taskDate: "2025-01-05",
        taskCategory: "Documentation"
      },
      {
        active: false,
        newtask: false,
        completed: false,
        faild: true,
        taskTitle: "Live Chat Shift",
        taskDescription: "Handle live chat support",
        taskDate: "2025-01-02",
        taskCategory: "Support"
      }
    ]
  }
];


const admin = [
    {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];

export const setLocalStorage = ()=>{
  localStorage.setItem('employees', JSON.stringify(employees));
  localStorage.setItem('admin', JSON.stringify(admin));
}


export const getLocalStorage = ()=>{
  const employees = JSON.parse(localStorage.getItem('employees'))
  const admin = JSON.parse(localStorage.getItem('admin'))
  return{employees, admin}
}  