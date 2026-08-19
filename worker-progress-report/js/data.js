/**
 * data.js
 * ------------------------------------------------------------------
 * Data models for the Worker Progress Report.
 *
 * Each entry in `workerReports` is a self-contained dataset that maps
 * 1:1 onto the fields present in the source PDF. The `reference`
 * dataset mirrors the values found in the supplied reference PDF
 * exactly, including blank fields (blank fields are kept blank, not
 * invented). The other two datasets are clearly-labelled demo data
 * used to demonstrate that the renderer supports arbitrary values.
 *
 * Field values that map to a checkbox group use a short status code
 * (e.g. "returned", "notReturned") rather than a boolean per box.
 * This keeps "only one selected" logic in one place (see
 * renderer.js) instead of scattered booleans that could contradict
 * each other.
 * ------------------------------------------------------------------
 */

const workerReports = {

  /* ------------------------------------------------------------ *
   * Reference dataset — values transcribed directly from the
   * supplied "Worker Progress Report.pdf". Blank fields in the PDF
   * are left as empty strings / null here, per source-fidelity rule.
   * ------------------------------------------------------------ */
  reference: {
    meta: {
      label: "Reference Data",
      note: "Transcribed from the supplied reference PDF."
    },

    claimNumber: "20042047",
    claimType: "WP",
    workerName: "Madeleine Willson",
    workerAppId: "712041",
    submittedAt: "March 19, 2024 19:21",

    returnToWork: {
      status: "returned",              // "notMissed" | "notReturned" | "returned"
      returnDate: "March 15, 2024",
      workStatus: "modifiedReduced",   // "fullRegular" | "fullReduced" | "modifiedRegular" | "modifiedReduced" | "other"
      otherText: "",
      progress: "Terrible. Testing Testing",
      expectedReturnDate: "",
      concerns: "",
      employerContact: {
        name: "",
        date: ""
      }
    },

    recovery: {
      status: "fullyRecovered",        // "notRecovered" | "fullyRecovered"
      comments: ""
    },

    medical: {
      painLevel: null,                 // 1–10 or null when not answered

      treatment: {
        status: null,                  // "notContinuing" | "continuing" | null when not answered
        providerType: "",
        lastTreatment: { date: "", providerName: "" },
        nextTreatment: { date: "", providerName: "" },
        therapyFrequency: ""
      },

      medication: {
        status: null,                  // "notTaking" | "taking" | null
        name: ""
      },

      exercises: {
        status: null,                  // "notDoing" | "doing" | null
        list: ""
      }
    },

    additionalInformation: "No info Testing Testing",

    certification: {
      certified: true,
      privacyNoticeAccepted: true
    }
  },

  /* ------------------------------------------------------------ *
   * Demo dataset — worker who has not yet returned to work and is
   * still in active treatment. Used to demonstrate dynamic
   * behaviour only; not sourced from the reference PDF.
   * ------------------------------------------------------------ */
  alternative: {
    meta: {
      label: "Alternative Data (Demo)",
      note: "Demo dataset — not from the reference PDF."
    },

    claimNumber: "20118534",
    claimType: "WP",
    workerName: "Marcus Ondiek",
    workerAppId: "748229",
    submittedAt: "June 3, 2024 09:47",

    returnToWork: {
      status: "notReturned",
      returnDate: "",
      workStatus: "",
      otherText: "",
      progress: "",
      expectedReturnDate: "June 24, 2024",
      concerns: "Lower back pain flares up after sitting for more than 20 minutes, which makes a desk shift difficult right now.",
      employerContact: {
        name: "Dana Whitfield",
        date: "May 29, 2024"
      }
    },

    recovery: {
      status: "notRecovered",
      comments: "Mobility has improved since physiotherapy started, but I still have limited range of motion when bending or lifting."
    },

    medical: {
      painLevel: 8,

      treatment: {
        status: "continuing",
        providerType: "Physiotherapist",
        lastTreatment: { date: "May 28, 2024", providerName: "Dr. Aisha Rahman" },
        nextTreatment: { date: "June 11, 2024", providerName: "Dr. Aisha Rahman" },
        therapyFrequency: "Twice weekly"
      },

      medication: {
        status: "taking",
        name: "Naproxen 250mg"
      },

      exercises: {
        status: "doing",
        list: "Daily lumbar stretches, 15-minute walk, and core stabilization exercises as shown by physiotherapist."
      }
    },

    additionalInformation: "My employer has offered a modified desk role, but I need a sit/stand setup before I can safely start.",

    certification: {
      certified: true,
      privacyNoticeAccepted: true
    }
  },

  /* ------------------------------------------------------------ *
   * Demo dataset — worker who has returned to full duties and has
   * recovered. Used to demonstrate dynamic behaviour only; not
   * sourced from the reference PDF.
   * ------------------------------------------------------------ */
  recoveryComplete: {
    meta: {
      label: "Recovery Data (Demo)",
      note: "Demo dataset — not from the reference PDF."
    },

    claimNumber: "19987650",
    claimType: "WP",
    workerName: "Priya Natarajan",
    workerAppId: "693015",
    submittedAt: "February 8, 2024 14:03",

    returnToWork: {
      status: "returned",
      returnDate: "January 22, 2024",
      workStatus: "fullRegular",
      otherText: "",
      progress: "Going well. Back to my normal workload with no restrictions.",
      expectedReturnDate: "",
      concerns: "",
      employerContact: {
        name: "Robert Chan",
        date: "February 5, 2024"
      }
    },

    recovery: {
      status: "fullyRecovered",
      comments: "Full range of motion has returned and I have no ongoing pain during regular duties."
    },

    medical: {
      painLevel: 1,

      treatment: {
        status: "notContinuing",
        providerType: "",
        lastTreatment: { date: "January 15, 2024", providerName: "Dr. Elena Voss" },
        nextTreatment: { date: "", providerName: "" },
        therapyFrequency: ""
      },

      medication: {
        status: "notTaking",
        name: ""
      },

      exercises: {
        status: "notDoing",
        list: ""
      }
    },

    additionalInformation: "Thank you to the case management team for coordinating my treatment schedule.",

    certification: {
      certified: true,
      privacyNoticeAccepted: true
    }
  }
};
