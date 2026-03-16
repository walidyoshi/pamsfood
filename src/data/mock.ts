export interface PaymentPlan {
    id: string;
    planType: "One-Off" | "Daily Plan" | "Weekly Plan" | "Monthly Installment";
    amountPerPeriod: number;
    duration: string;
    totalCost: number;
}

export interface Package {
    id: string;
    name: string;
    image: string;
    contents: string[];
    plans: PaymentPlan[];
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    selectedPackageId: string;
    selectedPlanId: string;
    amountPaid: number;
    status: "Active" | "Completed";
}

export const packages: Package[] = [
    {
        id: "pkg-1",
        name: "Student Starter Pack",
        image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
        contents: [
            "1kg Peak Milk",
            "10x 500g Golden Penny Spaghetti",
            "1L Kings Cooking Oil",
            "2x 400g Titus Sardine",
            "1/2 Carton Indomie Noodles",
        ],
        plans: [
            { id: "pl-1-1", planType: "One-Off", amountPerPeriod: 25000, duration: "1 time", totalCost: 25000 },
            { id: "pl-1-2", planType: "Daily Plan", amountPerPeriod: 900, duration: "30 days", totalCost: 27000 },
            { id: "pl-1-3", planType: "Weekly Plan", amountPerPeriod: 6500, duration: "4 weeks", totalCost: 26000 },
        ],
    },
    {
        id: "pkg-2",
        name: "Family Month Maker",
        image: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&q=80&w=800",
        contents: [
            "5kg Ofada Rice",
            "2kg Milo",
            "2kg Peak Milk",
            "3L Kings Cooking Oil",
            "1 Carton Golden Penny Spaghetti",
            "1 Paint Bucket Garri",
        ],
        plans: [
            { id: "pl-2-1", planType: "One-Off", amountPerPeriod: 65000, duration: "1 time", totalCost: 65000 },
            { id: "pl-2-2", planType: "Weekly Plan", amountPerPeriod: 17000, duration: "4 weeks", totalCost: 68000 },
            { id: "pl-2-3", planType: "Monthly Installment", amountPerPeriod: 35000, duration: "2 months", totalCost: 70000 },
        ],
    },
    {
        id: "pkg-3",
        name: "Owanbe Special",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=800",
        contents: [
            "25kg Royal Stallion Rice",
            "5L Power Oil",
            "1/2 Carton Tomato Paste",
            "2 Mudu Sweet Beans",
            "Assorted Meat Box (Frozen)",
        ],
        plans: [
            { id: "pl-3-1", planType: "One-Off", amountPerPeriod: 95000, duration: "1 time", totalCost: 95000 },
            { id: "pl-3-2", planType: "Monthly Installment", amountPerPeriod: 50000, duration: "2 months", totalCost: 100000 },
            { id: "pl-3-3", planType: "Monthly Installment", amountPerPeriod: 35000, duration: "3 months", totalCost: 105000 },
        ],
    },
    {
        id: "pkg-4",
        name: "Breakfast Combo",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=800",
        contents: [
            "2 Loaves Sliced Bread",
            "1kg Bournvita",
            "1kg Dano Milk",
            "1 Medium Blue Band Butter",
            "1 Crate of Eggs",
            "1/2 Carton Indomie Chicken Flavor",
        ],
        plans: [
            { id: "pl-4-1", planType: "One-Off", amountPerPeriod: 18000, duration: "1 time", totalCost: 18000 },
            { id: "pl-4-2", planType: "Daily Plan", amountPerPeriod: 700, duration: "30 days", totalCost: 21000 },
            { id: "pl-4-3", planType: "Weekly Plan", amountPerPeriod: 5000, duration: "4 weeks", totalCost: 20000 },
        ],
    },
    {
        id: "pkg-5",
        name: "Healthy Living Basket",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
        contents: [
            "3 Paint Buckets Brown Beans",
            "2 Paint Buckets Guinea Corn",
            "2L Olive Oil",
            "Whole Wheat Flour (5kg)",
            "Assorted Fresh Fruits Basket",
        ],
        plans: [
            { id: "pl-5-1", planType: "One-Off", amountPerPeriod: 45000, duration: "1 time", totalCost: 45000 },
            { id: "pl-5-2", planType: "Weekly Plan", amountPerPeriod: 11500, duration: "4 weeks", totalCost: 46000 },
            { id: "pl-5-3", planType: "Monthly Installment", amountPerPeriod: 24000, duration: "2 months", totalCost: 48000 },
        ],
    },
    {
        id: "pkg-6",
        name: "Soup & Stew Kit",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800",
        contents: [
            "10kg Fresh Tomatoes & Peppers Combo",
            "3L Red Palm Oil",
            "Stockfish (Medium Cut)",
            "1kg Dried Catfish",
            "1 Paint Bucket Melon (Egusi) Seed",
            "Assorted Spices & Maggi",
        ],
        plans: [
            { id: "pl-6-1", planType: "One-Off", amountPerPeriod: 38000, duration: "1 time", totalCost: 38000 },
            { id: "pl-6-2", planType: "Daily Plan", amountPerPeriod: 1400, duration: "30 days", totalCost: 42000 },
            { id: "pl-6-3", planType: "Weekly Plan", amountPerPeriod: 10000, duration: "4 weeks", totalCost: 40000 },
        ],
    }
];

export const customers: Customer[] = [
    {
        id: "cust-1",
        name: "Amaka Eze",
        email: "amaka.eze@example.com",
        phone: "08012345678",
        address: "12 Admiralty Way, Lekki",
        selectedPackageId: "pkg-1",
        selectedPlanId: "pl-1-2",
        amountPaid: 9000,
        status: "Active",
    },
    {
        id: "cust-2",
        name: "Tunde Babalola",
        email: "tunde.b@example.com",
        phone: "09087654321",
        address: "4A GRA Ikeja, Lagos",
        selectedPackageId: "pkg-2",
        selectedPlanId: "pl-2-3",
        amountPaid: 70000,
        status: "Completed",
    },
    {
        id: "cust-3",
        name: "Ngozi Obi",
        email: "ng.obi@example.com",
        phone: "08123456789",
        address: "Block B, 1004 Estate, VI",
        selectedPackageId: "pkg-3",
        selectedPlanId: "pl-3-2",
        amountPaid: 50000,
        status: "Active",
    },
    {
        id: "cust-4",
        name: "Ibrahim Musa",
        email: "imusa@example.com",
        phone: "07011223344",
        address: "24 Aminu Kano Cres, Wuse 2",
        selectedPackageId: "pkg-4",
        selectedPlanId: "pl-4-1",
        amountPaid: 18000,
        status: "Completed",
    },
    {
        id: "cust-5",
        name: "Chidinma Okoro",
        email: "chidi.o@example.com",
        phone: "08055556666",
        address: "15 Herbert Macaulay Way, Yaba",
        selectedPackageId: "pkg-6",
        selectedPlanId: "pl-6-3",
        amountPaid: 20000,
        status: "Active",
    },
];
