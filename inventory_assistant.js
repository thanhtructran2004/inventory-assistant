// Create and Initiliaze Variables
const itemName = "Keyboard";
let unitCost = 17.00;
let currentStock = 50;
let reorderLevel = 60;
let targetStock = 300;
let weeklyDemand = 40;
let supplierLeadTimeWeeks = 2;

//Calculate Inventory Metrics
let weeksOfCover = weeklyDemand > 0 ? (currentStock / weeklyDemand).toFixed(2) : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) 
? Math.ceil(stockDeficit) : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

//Print to Console
console.log ("Item Name:", itemName);
console.log ("Weeks of cover:",weeksOfCover);
console.log ("Reorder now?", reorderNow);
console.log ("Recommened reorder quantity:",reorderQuantity );
console.log ("Estimated reorder cost: $" + estimatedReorderCost);
