export function money(value:number){return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(value)}
export function initials(name:string){return name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase()}
