

// Manage Shelters Data
let sheltersData = [
  {
    id: 1,
    code: "GR",
    name: "Greenwood Rescue Center",
    location: "Portland, OR",
    address: "1427 Willow Avenue, Portland, OR",
    phone: "(503) 555-0142",
    email: "hello@greenwood.org",
    hours: "Mon–Sat, 8:00 AM – 6:00 PM",
    capacity: 60,
    availablePets: 42,
    status: "ACTIVE",
    color: "green",
    since: "March 2022",
    about: "Providing safe, compassionate care and thoughtful adoption matching for pets and families in the local community."
  },
  {
    id: 2,
    code: "HP",
    name: "Happy Paws Haven",
    location: "Seattle, WA",
    address: "882 Pine Street, Seattle, WA",
    phone: "(206) 555-0188",
    email: "care@happypaws.org",
    hours: "Daily, 9:00 AM – 5:30 PM",
    capacity: 50,
    availablePets: 36,
    status: "ACTIVE",
    color: "pink",
    since: "June 2022",
    about: "Dedicated to rescuing senior and special-needs pets and finding them loving forever homes."
  },
  {
    id: 3,
    code: "OA",
    name: "Oakridge Animal Shelter",
    location: "Denver, CO",
    address: "310 Oakridge Blvd, Denver, CO",
    phone: "(303) 555-0119",
    email: "team@oakridge.org",
    hours: "Tue–Sun, 9:00 AM – 6:00 PM",
    capacity: 45,
    availablePets: 28,
    status: "ACTIVE",
    color: "blue",
    since: "January 2023",
    about: "A community-driven shelter focused on rehabilitation, fostering, and responsible pet ownership."
  },
  {
    id: 4,
    code: "SC",
    name: "Second Chance Collective",
    location: "Austin, TX",
    address: "94 Congress Ave, Austin, TX",
    phone: "(512) 555-0164",
    email: "hello@secondchance.org",
    hours: "Mon–Sat, 8:30 AM – 5:30 PM",
    capacity: 48,
    availablePets: 31,
    status: "ACTIVE",
    color: "yellow",
    since: "April 2023",
    about: "Connecting rescued dogs and cats with caring families across Texas through thorough matching."
  },
  {
    id: 5,
    code: "WC",
    name: "Willow Creek Rescue",
    location: "Boston, MA",
    address: "55 Beacon Road, Boston, MA",
    phone: "(617) 555-0190",
    email: "adopt@willowcreek.org",
    hours: "Wed–Sun, 10:00 AM – 5:00 PM",
    capacity: 40,
    availablePets: 24,
    status: "INACTIVE",
    color: "purple",
    since: "November 2022",
    about: "Small volunteer-run rescue currently undergoing facility renovation and expansion."
  },
  {
    id: 6,
    code: "ST",
    name: "Safe Tails Society",
    location: "Chicago, IL",
    address: "1204 Lake Shore Dr, Chicago, IL",
    phone: "(312) 555-0175",
    email: "info@safetails.org",
    hours: "Mon–Sun, 8:00 AM – 6:00 PM",
    capacity: 55,
    availablePets: 39,
    status: "ACTIVE",
    color: "blue",
    since: "August 2023",
    about: "Verified partner providing emergency rescue, boarding, and adoption services."
  }
];

// Manage Staff Data
let staffData = [
  { id: 1, code: "MR", name: "Maya Rodriguez", email: "maya@greenwood.org", shelter: "Greenwood Rescue Center", role: "Shelter Manager", status: "ACTIVE", assignedTo: [1] },
  { id: 2, code: "TM", name: "Theo Morgan", email: "theo@happypaws.org", shelter: "Happy Paws Haven", role: "Care Coordinator", status: "ACTIVE", assignedTo: [1, 2] },
  { id: 3, code: "NP", name: "Nina Patel", email: "nina@oakridge.org", shelter: "Oakridge Animal Shelter", role: "Adoption Officer", status: "ACTIVE", assignedTo: [3] },
  { id: 4, code: "JL", name: "James Liu", email: "james@secondchance.org", shelter: "Second Chance Collective", role: "Veterinary Liaison", status: "INACTIVE", assignedTo: [4] },
  { id: 5, code: "AW", name: "Avery Woods", email: "avery@safetails.org", shelter: "Safe Tails Society", role: "Care Coordinator", status: "ACTIVE", assignedTo: [6] }
];

// Manage Users Data
let usersData = [
  { id: 1, code: "ET", name: "Emma Thompson", email: "emma.t@email.com", role: "ADOPTER", joined: "12 Jun 2025", status: "ACTIVE", apps: "4 total · 2 approved", lastActive: "Today at 9:42 AM" },
  { id: 2, code: "LC", name: "Liam Carter", email: "liam.c@email.com", role: "ADOPTER", joined: "09 Jun 2025", status: "ACTIVE", apps: "2 total · 1 approved", lastActive: "Yesterday at 4:15 PM" },
  { id: 3, code: "MR", name: "Maya Rodriguez", email: "maya@greenwood.org", role: "SHELTER STAFF", joined: "02 May 2025", status: "ACTIVE", apps: "Staff Account", lastActive: "Today at 8:30 AM" },
  { id: 4, code: "NW", name: "Noah Williams", email: "noah.w@email.com", role: "ADOPTER", joined: "28 Apr 2025", status: "SUSPENDED", apps: "1 total · 0 approved", lastActive: "3 weeks ago" },
  { id: 5, code: "OC", name: "Olivia Chen", email: "olivia@pawberry.com", role: "ADMIN", joined: "10 Jan 2025", status: "ACTIVE", apps: "Platform Admin", lastActive: "Online now" },
  { id: 6, code: "SB", name: "Sophia Bennett", email: "sophia.b@email.com", role: "ADOPTER", joined: "19 Mar 2025", status: "ACTIVE", apps: "3 total · 1 pending", lastActive: "Today at 10:05 AM" }
];

// Quiz Questions Data (All 13 Questions)
let quizData = [
  { id: 1, category: "LIFESTYLE", weight: 8, question: "How many hours will the pet typically spend alone each weekday?", options: ["Less than 2 hours", "2–4 hours", "5–7 hours", "More than 7 hours"], active: true },
  { id: 2, category: "HOME ENVIRONMENT", weight: 10, question: "What best describes your current living arrangement?", options: ["Owned home", "Rented, pets allowed", "Rented, approval pending", "Temporary housing"], active: true },
  { id: 3, category: "PET CARE", weight: 12, question: "How would you handle an unexpected veterinary expense?", options: ["Pet insurance", "Dedicated savings", "Payment plan", "Not yet considered"], active: false },
  { id: 4, category: "PET CARE", weight: 8, question: "What would you arrange before leaving your pet during a holiday?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 5, category: "PET CARE", weight: 8, question: "What steps would you take to help a newly adopted pet settle into your home?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 6, category: "PET CARE", weight: 8, question: "How often should a pet receive routine veterinary wellness checks?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 7, category: "PET CARE", weight: 8, question: "Which approach best supports positive behavior during training?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 8, category: "PET CARE", weight: 8, question: "What would you arrange before leaving your pet during a holiday?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 9, category: "PET CARE", weight: 8, question: "What steps would you take to help a newly adopted pet settle into your home?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 10, category: "PET CARE", weight: 8, question: "How often should a pet receive routine veterinary wellness checks?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 11, category: "PET CARE", weight: 8, question: "Which approach best supports positive behavior during training?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 12, category: "PET CARE", weight: 8, question: "What would you arrange before leaving your pet during a holiday?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true },
  { id: 13, category: "PET CARE", weight: 8, question: "What steps would you take to help a newly adopted pet settle into your home?", options: ["A thoughtful, planned response", "An occasional response", "Ask someone else later", "No plan is needed"], active: true }
];

// Boarding Requests Data
let boardingData = [
  { id: "BR-2051", pet: "Milo", owner: "Emma Thompson", shelter: "Greenwood Rescue Center", dates: "14 Jun – 21 Jun", notes: "Daily allergy medication", status: "CURRENTLY BOARDING" },
  { id: "BR-2050", pet: "Luna", owner: "Sophia Bennett", shelter: "Happy Paws Haven", dates: "18 Jun – 24 Jun", notes: "Quiet room preferred", status: "PENDING" },
  { id: "BR-2047", pet: "Archie", owner: "Liam Carter", shelter: "Oakridge Animal Shelter", dates: "10 Jun – 16 Jun", notes: "Two walks daily", status: "COMPLETED" },
  { id: "BR-2044", pet: "Coco", owner: "Ava Martin", shelter: "Safe Tails Society", dates: "12 Jun – 20 Jun", notes: "Grain-free food only", status: "CURRENTLY BOARDING" },
  { id: "BR-2041", pet: "Pepper", owner: "Ethan Lee", shelter: "Second Chance Collective", dates: "22 Jun – 28 Jun", notes: "First boarding stay", status: "PENDING" }
];

// Notifications Data
let notificationsData = [
  { id: 1, title: "Boarding request needs review", desc: "Luna's stay at Happy Paws Haven begins tomorrow.", time: "8 minutes ago", unread: true },
  { id: 2, title: "New shelter verification", desc: "Safe Tails Society submitted all required verification documents.", time: "42 minutes ago", unread: true },
  { id: 3, title: "Application overdue", desc: "Application PA-10432 has been awaiting a decision for 8 days.", time: "2 hours ago", unread: true },
  { id: 4, title: "Weekly adoption milestone", desc: "The community completed 52 successful adoptions this week.", time: "Yesterday", unread: false },
  { id: 5, title: "Staff account activated", desc: "Maya Rodriguez activated her new shelter manager account.", time: "Yesterday", unread: false }
];

// Report Preview Sample Rows
const reportRowsData = [
  { id: "PA-10482", adopter: "Emma Thompson", pet: "Milo", species: "Dog", shelter: "Greenwood Rescue", status: "APPROVED", date: "12 Jun 2025" },
  { id: "PA-10479", adopter: "Liam Carter", pet: "Daisy", species: "Cat", shelter: "Happy Paws Haven", status: "APPROVED", date: "11 Jun 2025" },
  { id: "PA-10474", adopter: "Sophia Bennett", pet: "Archie", species: "Dog", shelter: "Oakridge Shelter", status: "PENDING", date: "10 Jun 2025" },
  { id: "PA-10469", adopter: "Noah Williams", pet: "Coco", species: "Cat", shelter: "Safe Tails Society", status: "REJECTED", date: "08 Jun 2025" }
];
