/**
 * data.js
 * -----------------------------------------------------------------------
 * Holds ONLY dataset definitions. No rendering logic and no DOM access
 * lives in this file — see renderer.js and app.js.
 *
 * Each dataset is shaped identically so the renderer never has to branch
 * on which dataset is active. Arrays may be empty; renderer.js is
 * responsible for showing an appropriate empty state.
 * -----------------------------------------------------------------------
 */

const datasets = {
    /* ---------------------------------------------------------------
     * 1. REFERENCE DATA
     * Reproduces the exact values shown in the supplied PDF. This is
     * the dataset that proves layout/content fidelity.
     * ------------------------------------------------------------- */
    reference: {
        label: "Reference Data",

        workerName: "Madeleine Willson",
        claimNumber: "20042047",
        workerAppId: "712041",
        submittedAt: "March 28, 2024 20:43",

        prescriptionDrugs: [
            {
                drugName: "Naproxen",
                prescriptionDate: "February 28, 2024",
                datePurchased: "February 29, 2024",
                healthcareProvider: "Dr. Best",
                paidAmount: "$20.00"
            }
        ],

        overTheCounterDrugs: [
            {
                drugName: "Advil",
                datePurchased: "March 28, 2024",
                paidAmount: "$8.00",
                sellerName: "Shoppers Drug Mart",
                reason: "Pain"
            }
        ],

        medicalSupplies: [
            {
                itemPurchased: "Tensor",
                datePurchased: "February 28, 2024",
                prescribed: "Yes",
                healthcareProvider: "Dr. Best",
                paidAmount: "$10.00",
                sellerName: "Shoppers DrugMart"
            }
        ],

        parking: [
            {
                facilityAddress: "333 St Mary Ave, Winnipeg MB R3C4A5, Canada",
                date: "March 28, 2024",
                paidAmount: "$10.00",
                meterUsed: "yes",
                meterNumber: "12245"
            }
        ],

        mileage: [
            {
                appointmentDate: "March 28, 2024",
                healthcareFacility: "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
                workplace: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
                kilometers: "20 km"
            }
        ],

        busTaxi: [
            {
                appointmentDate: "March 28, 2024",
                startingPoint: "",
                healthcareFacility: "HSC Winnipeg Women\u2019s Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada",
                transportType: "Bus",
                totalFare: "$3.00"
            },
            {
                appointmentDate: "March 27, 2024",
                startingPoint: "25 Furby St, Winnipeg MB R3C2A2, Canada",
                healthcareFacility: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada",
                transportType: "Taxi",
                totalFare: "$15.00"
            }
        ],

        privacyNoticeAccepted: true
    },

    /* ---------------------------------------------------------------
     * 2. MULTIPLE EXPENSES DEMO
     * Realistic demo data with several rows per table, to demonstrate
     * that every table is generated dynamically from arrays.
     * ------------------------------------------------------------- */
    multiple: {
        label: "Multiple Expenses Demo",

        workerName: "Jordan T. Lachance",
        claimNumber: "20088173",
        workerAppId: "845210",
        submittedAt: "June 14, 2024 09:27",

        prescriptionDrugs: [
            {
                drugName: "Amoxicillin",
                prescriptionDate: "May 02, 2024",
                datePurchased: "May 02, 2024",
                healthcareProvider: "Dr. N. Okafor",
                paidAmount: "$14.50"
            },
            {
                drugName: "Naproxen",
                prescriptionDate: "May 10, 2024",
                datePurchased: "May 11, 2024",
                healthcareProvider: "Dr. N. Okafor",
                paidAmount: "$22.00"
            },
            {
                drugName: "Cyclobenzaprine",
                prescriptionDate: "May 28, 2024",
                datePurchased: "May 29, 2024",
                healthcareProvider: "Dr. L. Fontaine",
                paidAmount: "$18.75"
            }
        ],

        overTheCounterDrugs: [
            {
                drugName: "Tylenol Extra Strength",
                datePurchased: "May 03, 2024",
                paidAmount: "$11.25",
                sellerName: "Shoppers Drug Mart",
                reason: "Pain"
            },
            {
                drugName: "Robaxacet",
                datePurchased: "May 15, 2024",
                paidAmount: "$16.99",
                sellerName: "Rexall",
                reason: "Muscle spasm"
            },
            {
                drugName: "Polysporin",
                datePurchased: "June 01, 2024",
                paidAmount: "$9.49",
                sellerName: "Walmart Pharmacy",
                reason: "Wound care"
            }
        ],

        medicalSupplies: [
            {
                itemPurchased: "Wrist Brace",
                datePurchased: "May 04, 2024",
                prescribed: "Yes",
                healthcareProvider: "Dr. N. Okafor",
                paidAmount: "$34.00",
                sellerName: "Shoppers Drug Mart"
            },
            {
                itemPurchased: "Elastic Tensor Bandage",
                datePurchased: "May 12, 2024",
                prescribed: "No",
                healthcareProvider: "",
                paidAmount: "$7.50",
                sellerName: "London Drugs"
            },
            {
                itemPurchased: "Lumbar Support Belt",
                datePurchased: "May 30, 2024",
                prescribed: "Yes",
                healthcareProvider: "Dr. L. Fontaine",
                paidAmount: "$46.20",
                sellerName: "Rexall"
            }
        ],

        parking: [
            {
                facilityAddress: "409 Tache Ave, Winnipeg MB R2H 2A6, Canada",
                date: "May 04, 2024",
                paidAmount: "$8.00",
                meterUsed: "yes",
                meterNumber: "30871"
            },
            {
                facilityAddress: "2109 Portage Ave, Winnipeg MB R3J 0K2, Canada",
                date: "May 30, 2024",
                paidAmount: "$6.50",
                meterUsed: "no",
                meterNumber: ""
            }
        ],

        mileage: [
            {
                appointmentDate: "May 04, 2024",
                healthcareFacility: "St. Boniface Hospital, 409 Tache Ave, Winnipeg MB R2H 2A6, Canada",
                workplace: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
                kilometers: "14 km"
            },
            {
                appointmentDate: "May 12, 2024",
                healthcareFacility: "Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada",
                workplace: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
                kilometers: "9 km"
            },
            {
                appointmentDate: "May 30, 2024",
                healthcareFacility: "Grace Hospital, 300 Booth Dr, Winnipeg MB R3K 2A2, Canada",
                workplace: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
                kilometers: "22 km"
            }
        ],

        busTaxi: [
            {
                appointmentDate: "May 06, 2024",
                startingPoint: "18 Ellen St, Winnipeg MB R3A 1K7, Canada",
                healthcareFacility: "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
                transportType: "Bus",
                totalFare: "$3.15"
            },
            {
                appointmentDate: "May 15, 2024",
                startingPoint: "",
                healthcareFacility: "Pan Am Clinic, 75 Poseidon Bay, Winnipeg MB R3M 3E4, Canada",
                transportType: "Taxi",
                totalFare: "$18.40"
            },
            {
                appointmentDate: "May 24, 2024",
                startingPoint: "25 Furby St, Winnipeg MB R3C 2A2, Canada",
                healthcareFacility: "440 Edmonton St, Winnipeg MB R3B 2M4, Canada",
                transportType: "Bus",
                totalFare: "$3.15"
            },
            {
                appointmentDate: "June 01, 2024",
                startingPoint: "204 Edison Ave, Winnipeg MB R2G 0S6, Canada",
                healthcareFacility: "Grace Hospital, 300 Booth Dr, Winnipeg MB R3K 2A2, Canada",
                transportType: "Taxi",
                totalFare: "$24.10"
            }
        ],

        privacyNoticeAccepted: true
    },

    /* ---------------------------------------------------------------
     * 3. MINIMAL EXPENSES DEMO
     * Demonstrates the document still renders cleanly with very little
     * data, including one fully empty table (OTC drugs).
     * ------------------------------------------------------------- */
    minimal: {
        label: "Minimal Expenses Demo",

        workerName: "Priya Sandhu",
        claimNumber: "20099456",
        workerAppId: "601398",
        submittedAt: "July 02, 2024 14:05",

        prescriptionDrugs: [
            {
                drugName: "Ibuprofen 600mg",
                prescriptionDate: "June 28, 2024",
                datePurchased: "June 28, 2024",
                healthcareProvider: "Dr. A. Reyes",
                paidAmount: "$12.00"
            }
        ],

        overTheCounterDrugs: [],

        medicalSupplies: [
            {
                itemPurchased: "Ankle Brace",
                datePurchased: "June 29, 2024",
                prescribed: "Yes",
                healthcareProvider: "Dr. A. Reyes",
                paidAmount: "$28.00",
                sellerName: "Shoppers Drug Mart"
            }
        ],

        parking: [
            {
                facilityAddress: "155 Carlton St, Winnipeg MB R3C 3H8, Canada",
                date: "June 29, 2024",
                paidAmount: "$5.00",
                meterUsed: "yes",
                meterNumber: "48820"
            }
        ],

        mileage: [
            {
                appointmentDate: "June 29, 2024",
                healthcareFacility: "155 Carlton St, Winnipeg MB R3C 3H8, Canada",
                workplace: "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
                kilometers: "6 km"
            }
        ],

        busTaxi: [
            {
                appointmentDate: "June 29, 2024",
                startingPoint: "",
                healthcareFacility: "155 Carlton St, Winnipeg MB R3C 3H8, Canada",
                transportType: "Bus",
                totalFare: "$3.15"
            }
        ],

        privacyNoticeAccepted: false
    }
};
