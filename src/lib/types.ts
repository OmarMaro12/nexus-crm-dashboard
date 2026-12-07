export type CustomerStatus = "Active" | "Lead" | "Inactive";
export type Customer = { id:string; name:string; company:string; email:string; phone:string; status:CustomerStatus; location:string; joined:string; value:number; notes:string[] };
export type DealStage = "Lead" | "Contacted" | "Proposal" | "Negotiation" | "Won" | "Lost";
export type Deal = { id:string; customer:string; company:string; value:number; closingDate:string; stage:DealStage };
export type TaskStatus = "To do" | "In progress" | "Completed";
export type Task = { id:string; title:string; description:string; priority:"High"|"Medium"|"Low"; status:TaskStatus; dueDate:string; owner:string };
export type User = { name:string; email:string; role:"Admin"|"Customer" };
