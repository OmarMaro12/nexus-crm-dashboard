import type { Customer, Deal, Task } from "./types";
export const customers:Customer[] = [
 {id:"cus-001",name:"Alex Morgan",company:"Acme Inc.",email:"alex@acme.com",phone:"+1 (555) 010-2040",status:"Active",location:"New York, USA",joined:"Jan 12, 2025",value:24500,notes:["Interested in the enterprise plan.","Follow up about onboarding next week."]},
 {id:"cus-002",name:"Sophia Chen",company:"Bright Labs",email:"sophia@brightlabs.com",phone:"+1 (555) 010-8821",status:"Active",location:"San Francisco, USA",joined:"Feb 03, 2025",value:18200,notes:["Requested a product walkthrough."]},
 {id:"cus-003",name:"Liam Patel",company:"Northstar Co.",email:"liam@northstar.com",phone:"+1 (555) 010-4412",status:"Lead",location:"Austin, USA",joined:"Mar 18, 2025",value:9600,notes:["New lead from website form."]},
 {id:"cus-004",name:"Olivia Garcia",company:"Studio Verde",email:"olivia@studioverde.com",phone:"+1 (555) 010-7734",status:"Active",location:"Miami, USA",joined:"Apr 09, 2025",value:32100,notes:["Renewal discussion started."]},
 {id:"cus-005",name:"Noah Williams",company:"Vertex Systems",email:"noah@vertex.io",phone:"+1 (555) 010-1922",status:"Inactive",location:"Chicago, USA",joined:"May 22, 2025",value:5400,notes:["Revisit in the next quarter."]},
 {id:"cus-006",name:"Emma Wilson",company:"Cloudline",email:"emma@cloudline.com",phone:"+1 (555) 010-5589",status:"Lead",location:"Boston, USA",joined:"Jun 02, 2025",value:12800,notes:["Asked for pricing details."]},
 {id:"cus-007",name:"Mason Lee",company:"Orbit Digital",email:"mason@orbit.co",phone:"+1 (555) 010-6651",status:"Active",location:"Seattle, USA",joined:"Jun 19, 2025",value:27400,notes:["Very engaged with the team."]},
 {id:"cus-008",name:"Isabella Brown",company:"Maple & Co.",email:"isabella@maple.co",phone:"+1 (555) 010-1098",status:"Inactive",location:"Denver, USA",joined:"Jul 07, 2025",value:7100,notes:["Waiting for internal approval."]}
];
export const deals:Deal[] = [
 {id:"D-1042",customer:"Alex Morgan",company:"Acme Inc.",value:24500,closingDate:"Dec 18, 2026",stage:"Negotiation"},
 {id:"D-1043",customer:"Sophia Chen",company:"Bright Labs",value:18200,closingDate:"Dec 22, 2026",stage:"Proposal"},
 {id:"D-1044",customer:"Liam Patel",company:"Northstar Co.",value:9600,closingDate:"Jan 08, 2027",stage:"Lead"},
 {id:"D-1045",customer:"Olivia Garcia",company:"Studio Verde",value:32100,closingDate:"Dec 15, 2026",stage:"Won"},
 {id:"D-1046",customer:"Emma Wilson",company:"Cloudline",value:12800,closingDate:"Jan 14, 2027",stage:"Contacted"},
 {id:"D-1047",customer:"Mason Lee",company:"Orbit Digital",value:27400,closingDate:"Jan 20, 2027",stage:"Lost"},
 {id:"D-1048",customer:"Isabella Brown",company:"Maple & Co.",value:7100,closingDate:"Feb 02, 2027",stage:"Lead"},
 {id:"D-1049",customer:"Alex Morgan",company:"Acme Inc.",value:12000,closingDate:"Jan 25, 2027",stage:"Proposal"}
];
export const initialTasks:Task[] = [
 {id:"T-01",title:"Prepare Acme proposal",description:"Finalize pricing and send the proposal to Alex.",priority:"High",status:"In progress",dueDate:"2026-12-09",owner:"You"},
 {id:"T-02",title:"Schedule product demo",description:"Book a walkthrough with Bright Labs.",priority:"Medium",status:"To do",dueDate:"2026-12-10",owner:"You"},
 {id:"T-03",title:"Review Q4 pipeline",description:"Check deal stages and update forecasts.",priority:"High",status:"To do",dueDate:"2026-12-11",owner:"You"},
 {id:"T-04",title:"Send onboarding guide",description:"Share the getting-started guide with Acme.",priority:"Low",status:"Completed",dueDate:"2026-12-05",owner:"You"},
 {id:"T-05",title:"Follow up with Emma",description:"Answer questions about the pricing tiers.",priority:"Medium",status:"In progress",dueDate:"2026-12-12",owner:"You"}
];
export const activities = [
 {name:"Alex Morgan",action:"moved a deal to Negotiation",time:"12 minutes ago",initials:"AM"},
 {name:"Sophia Chen",action:"requested a product demo",time:"1 hour ago",initials:"SC"},
 {name:"Olivia Garcia",action:"completed onboarding",time:"3 hours ago",initials:"OG"},
 {name:"Mason Lee",action:"added a new note",time:"Yesterday",initials:"ML"}
];
export const salesData = [
 {month:"Jul",revenue:18000, deals:12},{month:"Aug",revenue:23000,deals:16},{month:"Sep",revenue:21000,deals:14},
 {month:"Oct",revenue:31000,deals:22},{month:"Nov",revenue:28000,deals:19},{month:"Dec",revenue:39000,deals:27}
];
