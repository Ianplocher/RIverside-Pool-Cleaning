import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site.config";
import {
  ServiceSchema,
  BreadcrumbSchema,
  FAQSchema,
} from "@/components/structured-data";
import { CTABanner } from "@/components/cta-banner";
import { LeadForm } from "@/components/lead-form";
import { ServiceIcon } from "@/components/service-icon";

/* ─────────────────────────── types ─────────────────────────── */

interface ServiceContent {
  title: string;
  metaDescription: string;
  intro: string;
  includedTitle: string;
  includedItems: string[];
  whyRiversideTitle: string;
  whyRiverside: string;
  processTitle: string;
  processSteps: { step: string; detail: string }[];
  pricingTitle: string;
  pricing: string;
  faqs: { question: string; answer: string }[];
}

/* ─────────────────────── content map ───────────────────────── */

const serviceContent: Record<string, ServiceContent> = {
  "weekly-pool-cleaning": {
    title: "Weekly Pool Cleaning in Riverside, CA",
    metaDescription:
      "Professional weekly pool cleaning service in Riverside CA. Crystal clear water year round with consistent skimming, brushing, vacuuming and chemical balancing. Trusted by 1,200+ Riverside pool owners.",
    intro: `Keeping a pool clean in Riverside is not a once-in-a-while chore. With 278 sunny days every year and summer temperatures that regularly push past 100 degrees, algae, debris and chemical imbalances can develop in a matter of days. That is exactly why weekly pool cleaning is the single most popular service we provide to Riverside homeowners. Our professional weekly pool cleaning service gives you a consistently sparkling pool without lifting a finger. Every week, a trained Riverside Pool Cleaning technician arrives at your home, performs a thorough cleaning, balances your water chemistry and inspects your equipment so small problems never become expensive repairs. Whether your pool sits in the shade of Canyon Crest oaks or bakes in full sun in Orangecrest, our weekly pool cleaning program is tailored to handle the unique demands that Riverside's desert-edge climate places on residential pools. Our clients stay with us year after year because the results speak for themselves.`,
    includedTitle: "What Our Weekly Pool Cleaning Includes in Riverside",
    includedItems: [
      "Complete surface skimming to remove leaves, insects and floating debris",
      "Brushing of all pool walls, steps, benches and the waterline tile",
      "Thorough vacuuming of the pool floor to remove settled dirt and sediment",
      "Emptying and cleaning skimmer baskets and pump strainer baskets",
      "Backwashing or cleaning the filter as needed based on pressure readings",
      "Full water chemistry testing for chlorine, pH, alkalinity, calcium hardness and cyanuric acid",
      "Adding and balancing all necessary chemicals including chlorine, acid and stabilizer",
      "Inspection of the pump, filter, heater, salt cell and all visible plumbing for leaks or issues",
      "Checking water level and advising on auto-fill adjustments",
      "Digital service report sent to your phone after every visit",
    ],
    whyRiversideTitle:
      "Why Weekly Pool Cleaning Is Essential for Riverside Pools",
    whyRiverside: `Riverside's climate is beautiful for swimming but brutal on pools. The city averages 278 sunny days per year and summer highs frequently exceed 105 degrees Fahrenheit. That intense UV radiation breaks down chlorine at an accelerated rate, meaning a perfectly balanced pool on Monday can be under-sanitized by Wednesday. Low chlorine combined with high temperatures creates ideal breeding conditions for algae, and once algae takes hold it can turn a clear pool green within 48 hours. Beyond the heat and sun, Riverside pools face challenges from Santa Ana winds that blow dust, ash, pollen and plant debris into uncovered water. The hard water sourced from the Colorado River is naturally high in calcium and minerals, causing scale buildup on tile, plaster and equipment if pH and calcium hardness are not kept in check every single week. Bi-weekly or monthly service simply cannot keep pace with these conditions. Weekly cleaning ensures that chemical levels never drift far enough to allow algae growth, that debris is removed before it clogs filters and that equipment operates efficiently all season long.`,
    processTitle: "Our Weekly Pool Cleaning Process",
    processSteps: [
      {
        step: "Arrival and Initial Assessment",
        detail:
          "Your technician arrives on the same day each week, checks pool condition and notes any changes since the last visit.",
      },
      {
        step: "Skim, Brush and Vacuum",
        detail:
          "We start with surface skimming to remove floating debris, then brush all walls, steps and the waterline tile. The pool floor is vacuumed to remove dirt and sediment.",
      },
      {
        step: "Basket and Filter Service",
        detail:
          "Skimmer baskets and pump strainer baskets are emptied. Filter pressure is checked and we backwash or clean the filter as needed to maintain proper flow.",
      },
      {
        step: "Water Chemistry Testing and Balancing",
        detail:
          "We test for free chlorine, pH, total alkalinity, calcium hardness and cyanuric acid. All chemicals are adjusted to keep your water safe, clear and comfortable.",
      },
      {
        step: "Equipment Inspection",
        detail:
          "Pump, motor, filter, heater and any automation systems are visually inspected for leaks, unusual noise or performance issues.",
      },
      {
        step: "Service Report",
        detail:
          "You receive a digital service summary showing chemical readings, work performed and any recommendations for upcoming maintenance.",
      },
    ],
    pricingTitle: "Weekly Pool Cleaning Pricing in Riverside",
    pricing: `Weekly pool cleaning in Riverside typically costs between $80 and $150 per month depending on pool size, whether the pool has a spa, and the type of sanitization system in use. Most standard residential pools in Riverside fall in the $95 to $120 per month range. We provide a free on-site quote so you know the exact cost before your first service. There are no long-term contracts required and you can pause or cancel at any time. This investment protects your pool surface, equipment and water quality while saving you the time, effort and chemical guesswork of doing it yourself.`,
    faqs: [
      {
        question: "What day of the week will my pool be cleaned?",
        answer:
          "We assign a consistent weekly service day based on your Riverside neighborhood route. Most customers receive service on the same day each week so you always know when to expect us.",
      },
      {
        question:
          "Do I need to provide pool chemicals for weekly cleaning?",
        answer:
          "No. Our weekly pool cleaning service includes all chemicals needed to maintain proper water balance. Chlorine, acid, stabilizer, algaecide and any specialty chemicals are included in your monthly rate.",
      },
      {
        question: "Can I switch from bi-weekly to weekly pool service?",
        answer:
          "Absolutely. Many Riverside customers start bi-weekly and switch to weekly once they see how quickly the heat and sun affect water chemistry. We can upgrade your service at any time with no additional setup fees.",
      },
      {
        question:
          "What happens if it rains on my scheduled cleaning day?",
        answer:
          "Light rain does not affect service. If heavy rain or severe weather prevents us from completing your service, we reschedule within one to two days and always communicate the change in advance.",
      },
    ],
  },

  "pool-maintenance": {
    title: "Pool Maintenance Service in Riverside, CA",
    metaDescription:
      "Comprehensive pool maintenance service in Riverside CA. Full chemical balancing, equipment inspections, filter care and preventive maintenance to keep your pool running perfectly year round.",
    intro: `Pool maintenance in Riverside goes far beyond simply scooping leaves off the surface. In a city where temperatures regularly exceed 100 degrees for months at a time and the intense California sun bombards your pool with UV radiation 278 days a year, every component of your pool system works harder, wears faster and demands more attention. Riverside Pool Cleaning delivers full-spectrum pool maintenance service designed specifically for the conditions that Riverside and Riverside County pools face every single day. Our pool maintenance program combines physical cleaning with professional chemical management, equipment diagnostics and preventive care that extends the life of your pool and its components. Our maintenance clients consistently avoid the costly emergency repairs that catch DIY pool owners off guard. Whether you own a plaster pool in La Sierra or a pebble-tech pool in Alessandro Heights, our Riverside pool maintenance service keeps every element of your system operating at peak performance so you can enjoy your pool instead of worrying about it.`,
    includedTitle: "What Our Pool Maintenance Service Includes in Riverside",
    includedItems: [
      "Complete weekly cleaning including skimming, brushing, vacuuming and tile scrubbing",
      "Professional water testing using reagent-grade test kits for accurate chemical readings",
      "Full chemical balancing of chlorine, pH, alkalinity, calcium hardness, cyanuric acid and TDS",
      "Salt cell inspection and cleaning for salt water pool systems",
      "Filter deep-clean on a scheduled rotation based on filter type and usage",
      "Pump and motor performance check including amperage draw and flow rate verification",
      "Heater inspection and operational testing during heating season",
      "O-ring and gasket inspection with replacement as needed",
      "Pool light functionality check and timer programming verification",
      "Seasonal maintenance adjustments for summer high-use and winter conservation periods",
      "Written quarterly pool health report with equipment condition assessment",
    ],
    whyRiversideTitle:
      "Why Riverside Pools Need Professional Maintenance",
    whyRiverside: `Riverside sits in the Inland Empire where the climate creates a uniquely demanding environment for pool systems. With 278 sunny days per year and some of the highest UV index readings in Southern California, chlorine degrades rapidly and pool surfaces are constantly exposed to photo-chemical stress. Summer air temperatures above 105 degrees heat pool water into the high 80s and low 90s, which accelerates algae reproduction and increases chemical consumption by 30 to 50 percent compared to coastal cities just 60 miles away. The hard water that feeds Riverside homes from the Colorado River aqueduct carries elevated calcium, magnesium and mineral content that deposits scale on tile, plaster, heat exchangers and salt cells if not managed proactively. Santa Ana wind events, common from October through March, dump enormous amounts of dust, pollen, ash and organic debris into pools in a matter of hours, overwhelming skimmers and straining filtration systems. Professional pool maintenance accounts for all of these Riverside-specific factors through adjusted chemical dosing schedules, more frequent filter service, and proactive equipment inspections that catch wear before it becomes failure.`,
    processTitle: "Our Pool Maintenance Process",
    processSteps: [
      {
        step: "Comprehensive Pool Assessment",
        detail:
          "On your first visit, we perform a full audit of your pool condition, equipment age and operational settings. This creates a maintenance baseline tailored to your specific pool.",
      },
      {
        step: "Weekly Service Visit",
        detail:
          "Every week your technician performs a complete cleaning, tests and balances water chemistry, empties all baskets and inspects all equipment for signs of wear or malfunction.",
      },
      {
        step: "Monthly Deep Maintenance",
        detail:
          "Once per month we perform additional maintenance tasks including filter deep-clean, salt cell inspection, gasket checks and a thorough review of all mechanical components.",
      },
      {
        step: "Seasonal Adjustments",
        detail:
          "We adjust chemical programs, run times, and maintenance schedules at the start of each season to match changing temperatures, usage patterns and environmental conditions in Riverside.",
      },
      {
        step: "Quarterly Equipment Report",
        detail:
          "Every quarter you receive a written report detailing equipment condition, remaining useful life estimates, and recommended preventive actions to avoid unplanned breakdowns.",
      },
    ],
    pricingTitle: "Pool Maintenance Pricing in Riverside",
    pricing: `Full-service pool maintenance in Riverside ranges from $100 to $175 per month depending on pool size, equipment complexity and whether the pool includes a spa or water features. This is more comprehensive than basic weekly cleaning because it includes scheduled deep maintenance, equipment diagnostics and quarterly reporting. Most Riverside homeowners find that professional maintenance actually saves money over time by preventing expensive repairs and extending equipment life by two to five years. We provide a free on-site consultation and quote with no obligation.`,
    faqs: [
      {
        question:
          "What is the difference between pool cleaning and pool maintenance?",
        answer:
          "Pool cleaning focuses on the physical cleaning of your pool such as skimming, brushing and vacuuming. Pool maintenance includes all of that plus chemical management, equipment inspections, filter service, and preventive care designed to keep your entire pool system running efficiently.",
      },
      {
        question:
          "How often do you inspect equipment during maintenance visits?",
        answer:
          "Equipment is visually inspected every weekly visit. A more thorough mechanical inspection including amperage testing, flow rate checks and component condition assessment is performed monthly as part of our full maintenance program.",
      },
      {
        question:
          "Do you maintain salt water pools in Riverside?",
        answer:
          "Yes. We service all pool types in Riverside including salt water, chlorine, ozone and UV sanitized systems. Salt water pools require specific cell cleaning and electrolyte monitoring that is included in our maintenance service.",
      },
      {
        question:
          "Can you maintain my pool if another company installed the equipment?",
        answer:
          "Absolutely. We maintain pools with equipment from all major manufacturers including Pentair, Hayward, Jandy and Zodiac regardless of who performed the original installation.",
      },
    ],
  },

  "green-pool-cleanup": {
    title: "Green Pool Cleanup in Riverside, CA",
    metaDescription:
      "Emergency green pool cleanup service in Riverside CA. We restore green, cloudy and algae-filled pools to crystal clear in 3 to 7 days. Fast response across all Riverside neighborhoods.",
    intro: `A green pool is more than an eyesore. It is a health hazard, a breeding ground for mosquitoes and a problem that gets worse with every day you wait. In Riverside, green pools develop faster and more aggressively than almost anywhere else in California thanks to extreme summer heat, relentless UV exposure and 278 sunny days that create perfect conditions for explosive algae growth. Whether your Riverside pool turned green after a vacation, a pump failure, or months of neglect, Riverside Pool Cleaning provides fast, effective green pool cleanup that restores your water to crystal clear condition in as few as three days. Our green pool cleanup service is one of the most requested services we provide in Riverside because the local climate is simply unforgiving when chemical levels drop. We have restored hundreds of green pools across every Riverside neighborhood from Wood Streets to Canyon Crest, and our systematic process handles everything from mild cloudiness to severely neglected pools with black algae. If your pool is green in Riverside, time is not on your side. The sooner treatment begins, the faster and less expensive the recovery.`,
    includedTitle: "What Our Green Pool Cleanup Includes in Riverside",
    includedItems: [
      "On-site assessment of algae type, severity level and pool system condition",
      "Heavy debris removal including leaves, branches and settled organic matter",
      "Aggressive shock treatment with professional-grade chlorine compounds",
      "Algaecide application targeted to the specific algae strain present",
      "Continuous filtration management with multiple filter cleanings during the treatment cycle",
      "Daily or every-other-day technician visits to monitor chemical levels and water clarity progress",
      "Brushing of all pool surfaces to break up algae colonies and expose them to treatment chemicals",
      "Complete water chemistry rebalancing once the pool clears",
      "Final vacuuming to waste to remove dead algae and settled particulate",
      "Post-cleanup equipment inspection to identify the root cause of the green pool",
    ],
    whyRiversideTitle:
      "Why Green Pools Are So Common in Riverside",
    whyRiverside: `Riverside is one of the fastest cities in California for a pool to turn green, and the reasons are entirely environmental. The city receives 278 days of sunshine annually with UV index readings that frequently reach extreme levels during summer. That intense UV radiation destroys free chlorine at a much faster rate than coastal or northern California cities, meaning a pool that tests perfectly on Monday can be dangerously under-chlorinated by Thursday. When chlorine drops below the threshold needed to prevent algae growth, Riverside's air temperatures of 100 to 115 degrees provide exactly the warmth that algae needs to reproduce rapidly. A neglected pool in Riverside can go from clear to fully green in as little as 48 to 72 hours during peak summer. Santa Ana winds compound the problem by blowing phosphate-rich dust and organic debris into the water, providing nutrients that fuel algae blooms. The hard water from the Colorado River also plays a role because high calcium levels can cloud water and make it difficult for pool owners to distinguish between early algae growth and simple mineral haze. By the time a Riverside homeowner realizes the pool is green, the problem often requires professional intervention to resolve safely and completely.`,
    processTitle: "Our Green Pool Cleanup Process",
    processSteps: [
      {
        step: "Emergency Assessment",
        detail:
          "A technician visits your Riverside home to evaluate the severity of the algae bloom, test the water and inspect your pump, filter and plumbing to ensure they can handle the treatment process.",
      },
      {
        step: "Heavy Debris Removal",
        detail:
          "We remove all large debris from the pool before chemical treatment begins. Leaves, branches and settled organic matter are extracted so the treatment chemicals can work directly on the algae.",
      },
      {
        step: "Shock Treatment and Algaecide",
        detail:
          "We administer a professional-strength shock treatment and targeted algaecide. The dosage is calculated based on pool volume, algae type and severity to ensure effective kill without damaging your pool surface.",
      },
      {
        step: "Filtration and Monitoring",
        detail:
          "Your pump runs continuously during treatment. We return every one to two days to clean the filter, retest chemical levels, brush surfaces and monitor the water as it transitions from green to cloudy to clear.",
      },
      {
        step: "Final Clearing and Rebalancing",
        detail:
          "Once the water clears, we vacuum all dead algae to waste, perform a final filter clean, and rebalance all chemical levels to proper ranges for ongoing maintenance.",
      },
      {
        step: "Root Cause and Prevention",
        detail:
          "We identify what caused the green pool, whether it was equipment failure, chemical neglect or environmental factors, and recommend a service plan to prevent recurrence.",
      },
    ],
    pricingTitle: "Green Pool Cleanup Pricing in Riverside",
    pricing: `Green pool cleanup in Riverside typically costs between $200 and $400 depending on pool size and the severity of the algae bloom. Mild green pools that still have some visibility may fall in the $200 to $275 range, while severely green or black pools with zero visibility can cost $300 to $400 due to the additional chemical treatments, filter cleanings and technician visits required. Some extremely neglected pools that require partial or full draining may cost more. We provide an exact quote after the initial assessment so there are no surprises. Many Riverside homeowners choose to transition to weekly service after a green pool cleanup to prevent the problem from ever returning.`,
    faqs: [
      {
        question:
          "How long does it take to clear a green pool in Riverside?",
        answer:
          "Most green pools in Riverside clear within 3 to 7 days. Mild cases with light green water may clear in 2 to 3 days. Severe cases with black or dark green water and zero visibility can take up to 10 to 14 days of treatment.",
      },
      {
        question: "Is it safe to swim in a green pool?",
        answer:
          "No. Green pool water contains algae, bacteria and potentially harmful microorganisms. It should not be used for swimming until the water has been fully treated, cleared and chemically balanced by a professional.",
      },
      {
        question:
          "Can you fix a green pool without draining it?",
        answer:
          "In most cases, yes. The vast majority of green pools in Riverside can be restored through chemical treatment and filtration without draining. Only extremely severe cases with very high TDS or heavy contamination may require a partial drain and refill.",
      },
      {
        question:
          "Why does my pool keep turning green in Riverside?",
        answer:
          "Recurring green pools in Riverside are usually caused by inconsistent chemical maintenance, an undersized or malfunctioning pump, a clogged or worn-out filter, or insufficient cyanuric acid levels that leave chlorine unprotected from UV degradation. We identify and fix the root cause during every green pool cleanup.",
      },
    ],
  },

  "pool-repair": {
    title: "Pool Repair Service in Riverside, CA",
    metaDescription:
      "Expert pool repair service in Riverside CA. Leak detection, plumbing repair, surface restoration and structural fixes for all pool types. Licensed and insured Riverside pool repair specialists.",
    intro: `When something goes wrong with your pool in Riverside, you need a repair service that understands both pool systems and the specific conditions that cause damage in the Inland Empire. Riverside Pool Cleaning provides professional pool repair service covering everything from minor plumbing fixes to major surface restoration and structural repairs. Riverside pools endure some of the harshest conditions in Southern California. The combination of extreme heat, 278 sunny days of UV exposure, hard water from the Colorado River and seasonal Santa Ana winds creates an environment that accelerates wear on every component of your pool. Cracks develop in plaster and decking. Plumbing joints stress and leak. Tile lifts and grout deteriorates. These are not signs of poor construction. They are the natural consequences of operating a pool in Riverside's demanding climate, and they require prompt, professional pool repair to prevent costly secondary damage. Our Riverside pool repair technicians are licensed and experienced with all pool types, ages and construction methods found throughout Riverside County. From mid-century pools in the Wood Streets to newer builds in Orangecrest and Victoria, we have seen and repaired it all.`,
    includedTitle: "What Our Pool Repair Service Includes in Riverside",
    includedItems: [
      "Leak detection using pressure testing, dye testing and electronic listening equipment",
      "Underground plumbing repair including cracked pipes, failed fittings and main drain lines",
      "Skimmer repair and replacement for cracked or separated skimmer bodies",
      "Pool light niche repair, conduit sealing and light fixture replacement",
      "Tile repair and replacement including waterline tile and decorative mosaics",
      "Plaster and pebble-tech surface patching for chips, cracks and delamination",
      "Expansion joint and coping repair for cracked or lifted pool decking",
      "Return fitting, eyeball jet and wall fitting repair and replacement",
      "Pool valve repair and replacement including diverter, check and gate valves",
      "Automatic pool cleaner line repair and dedicated booster pump plumbing",
    ],
    whyRiversideTitle:
      "Why Riverside Pools Need Regular Repair Attention",
    whyRiverside: `The Riverside climate is exceptionally hard on pool structures and plumbing. With 278 days of direct sun exposure per year, UV radiation degrades sealants, gaskets, PVC fittings and exposed plumbing at an accelerated rate. The extreme temperature swings between summer highs of 110 degrees and winter lows near freezing create expansion and contraction cycles that stress concrete, plaster, tile adhesive and plumbing connections. Over years, this thermal cycling causes cracks in pool shells, lifted coping stones, delaminating plaster and joint failures in underground plumbing. Riverside's water supply, drawn largely from the Colorado River, carries high mineral content that deposits calcium scale on tile, inside pipes and on heat exchanger surfaces. Left unchecked, scale buildup restricts flow, reduces heater efficiency and can cause localized corrosion that leads to leaks. Santa Ana winds carrying abrasive dust and debris accelerate surface wear on plaster and exposed equipment. Homeowners in Riverside should expect to address minor repairs regularly and plan for major surface and plumbing work every 8 to 15 years depending on pool age and construction quality.`,
    processTitle: "Our Pool Repair Process",
    processSteps: [
      {
        step: "Diagnosis and Inspection",
        detail:
          "We start with a thorough inspection of the reported issue and surrounding systems. For leak-related repairs, we use pressure testing, dye testing and electronic detection to pinpoint the exact location before any digging or demolition.",
      },
      {
        step: "Detailed Repair Estimate",
        detail:
          "After diagnosis, you receive a written estimate that includes the scope of work, materials, timeline and cost. We explain the issue clearly and discuss repair options so you can make an informed decision.",
      },
      {
        step: "Professional Repair",
        detail:
          "Our licensed technicians perform the repair using commercial-grade materials and manufacturer-approved methods. We do not cut corners because improper repairs in Riverside's climate fail quickly and cost more to redo.",
      },
      {
        step: "Testing and Verification",
        detail:
          "Every repair is pressure tested, leak tested or otherwise verified before we consider the job complete. We run equipment through full cycles and monitor for proper operation.",
      },
      {
        step: "Cleanup and Follow-Up",
        detail:
          "We clean the work area, restore landscaping disturbed by plumbing access, and schedule a follow-up check within two weeks to confirm the repair is holding.",
      },
    ],
    pricingTitle: "Pool Repair Pricing in Riverside",
    pricing: `Pool repair costs in Riverside vary widely depending on the type and scope of the repair. Minor repairs such as replacing a return fitting, fixing a pool light or patching small plaster areas typically cost $150 to $400. Leak detection services range from $250 to $500. Underground plumbing repairs generally cost $500 to $1,500 depending on depth, location and the extent of the damaged section. Major surface repairs like replastering or retiling are larger investments that start around $3,000 and can reach $10,000 or more for full pool resurfacing. We always provide a detailed written estimate before beginning any work, and we never pressure customers into unnecessary repairs.`,
    faqs: [
      {
        question:
          "How do I know if my Riverside pool has a leak?",
        answer:
          "Common signs include unexplained water loss of more than one inch per week beyond normal evaporation, wet spots in the yard near the pool or equipment, air bubbles in the return jets, cracks in the pool shell or deck, and a pump that frequently loses prime. We offer professional leak detection to identify the exact source.",
      },
      {
        question:
          "Can you repair my pool without draining it?",
        answer:
          "Many repairs can be performed underwater or with only a partial drain. Plumbing repairs, fitting replacements and minor patching often do not require a full drain. Surface repairs like replastering or extensive tile work typically do require draining.",
      },
      {
        question:
          "How long does a typical pool repair take in Riverside?",
        answer:
          "Simple repairs like fitting replacement or small plaster patches are usually completed in one visit of two to four hours. Leak detection and plumbing repairs generally take one to two days. Major surface work can take one to two weeks depending on scope and curing times.",
      },
    ],
  },

  "pool-equipment-repair": {
    title: "Pool Equipment Repair in Riverside, CA",
    metaDescription:
      "Professional pool equipment repair in Riverside CA. Expert pump, filter, heater, salt cell and automation system repair for all brands. Fast diagnosis and reliable fixes across Riverside County.",
    intro: `Pool equipment in Riverside works harder than in almost any other part of California. The extreme heat, intense UV exposure and mineral-heavy water supply put enormous stress on pumps, filters, heaters, salt cells and automation systems, causing them to wear faster and fail sooner than manufacturers estimate for moderate climates. When your pool equipment breaks down in Riverside, you need a repair service that can diagnose the problem accurately and fix it right the first time. Riverside Pool Cleaning provides expert pool equipment repair for all major brands and system types found in Riverside homes. Our technicians carry diagnostic tools, common replacement parts and the hands-on experience needed to repair the full range of pool equipment. We service Pentair, Hayward, Jandy, Zodiac, Raypak, Sta-Rite and other manufacturers across every Riverside neighborhood. From a noisy pump in La Sierra to a failed heater in Canyon Crest to a dead automation system in Victoria, our equipment repair team has handled thousands of equipment issues throughout Riverside and Riverside County. We understand how the local environment affects equipment lifespan, and we factor that into every diagnosis and repair recommendation.`,
    includedTitle:
      "What Our Pool Equipment Repair Includes in Riverside",
    includedItems: [
      "Pool pump diagnosis and repair including motor replacement, seal kits, impeller replacement and capacitor failures",
      "Variable speed pump programming, troubleshooting and drive board replacement",
      "Filter system repair for cartridge, DE and sand filters including manifold, grid and lateral replacement",
      "Pool heater repair including ignition systems, heat exchangers, thermostats, pressure switches and control boards",
      "Salt chlorine generator repair including cell replacement, control board repair and flow sensor replacement",
      "Pool automation system repair for Pentair IntelliCenter, Hayward OmniLogic, Jandy iAqualink and other platforms",
      "Timer and relay repair and replacement for equipment scheduling",
      "Pool cleaner repair including Polaris, Hayward Navigator, Pentair Rebel and robotic cleaners",
      "Booster pump repair for pressure-side pool cleaners",
      "Electrical troubleshooting including GFCI trips, bonding issues and wire degradation from UV exposure",
    ],
    whyRiversideTitle:
      "Why Pool Equipment Fails Faster in Riverside",
    whyRiverside: `Riverside's climate creates an unusually harsh operating environment for pool equipment. With 278 sunny days per year, equipment exposed to direct sunlight suffers accelerated degradation of plastic housings, rubber gaskets, wire insulation and electronic components from UV radiation. Summer temperatures that routinely exceed 105 degrees force pool pumps to work against warmer, less dense water while also running in equipment pads where ambient air temperatures can reach 130 degrees or more. This thermal stress reduces motor bearing life, dries out shaft seals and shortens capacitor lifespan. Heaters and heat pumps face the opposite challenge during brief but cold Riverside winters, cycling more frequently to maintain comfortable water temperatures. The Colorado River water supply introduces high calcium and mineral content that deposits scale inside heat exchangers, salt cells and pipe fittings. Scale buildup reduces efficiency, causes overheating and ultimately leads to component failure. Santa Ana winds blow fine grit and dust into equipment pad areas, clogging air intakes on heaters and heat pumps and accelerating wear on any moving parts with external exposure. Understanding these Riverside-specific stressors is essential for accurate diagnosis and durable repair.`,
    processTitle: "Our Equipment Repair Process",
    processSteps: [
      {
        step: "Diagnostic Evaluation",
        detail:
          "We test the failed equipment systematically, checking electrical supply, control signals, mechanical function and flow conditions to identify the exact failure point rather than guessing at the problem.",
      },
      {
        step: "Clear Repair Recommendation",
        detail:
          "We explain the diagnosis, present repair options, and provide transparent pricing. If a repair cost approaches the value of replacement, we advise honestly so you can make the best financial decision.",
      },
      {
        step: "On-Site Repair",
        detail:
          "Most equipment repairs are completed on site in a single visit. We carry common parts for popular brands and can source specialty components quickly for less common systems.",
      },
      {
        step: "Testing and Calibration",
        detail:
          "After repair, we run the equipment through full operating cycles, verify electrical draw is within specifications, confirm flow rates and pressures, and calibrate any digital controls or automation settings.",
      },
      {
        step: "Preventive Recommendations",
        detail:
          "We advise on steps to extend the life of your repaired equipment, including run-time optimization, shade solutions, and scheduled maintenance intervals appropriate for Riverside conditions.",
      },
    ],
    pricingTitle: "Pool Equipment Repair Pricing in Riverside",
    pricing: `Pool equipment repair costs in Riverside depend on the equipment type and the nature of the failure. Pump repairs including seal kits, bearings and capacitors typically range from $150 to $400. Motor replacements cost $300 to $700 depending on the motor size and type. Filter repairs range from $100 to $350 for grid, lateral or manifold replacements. Heater repairs vary widely from $200 for ignition components to $800 or more for heat exchanger or control board replacement. Salt cell replacement runs $400 to $900 depending on the brand and cell size. Automation system repairs range from $200 to $600 for board-level work. We always provide a written estimate before performing any repair and we carry no service call fee when you proceed with the recommended repair.`,
    faqs: [
      {
        question:
          "How do I know if my pool pump needs repair?",
        answer:
          "Common signs include unusual noise such as grinding, screeching or humming, reduced water flow, the pump losing prime and running dry, visible leaks from the pump housing, GFCI breaker tripping, and the pump failing to turn on at all. Any of these symptoms warrant a professional diagnosis.",
      },
      {
        question:
          "Should I repair or replace my pool equipment?",
        answer:
          "As a general guideline, if the repair cost exceeds 50 percent of the replacement cost and the equipment is past its typical lifespan, replacement is usually the better investment. Our technicians always present both options with transparent pricing so you can decide.",
      },
      {
        question:
          "Do you repair all brands of pool equipment?",
        answer:
          "Yes. We repair equipment from Pentair, Hayward, Jandy, Zodiac, Raypak, Sta-Rite and all other major and minor brands found in Riverside pools. We also work on older and discontinued models as long as parts are available.",
      },
      {
        question:
          "How long does a pool equipment repair take?",
        answer:
          "Most equipment repairs in Riverside are completed in a single visit of one to three hours. Repairs requiring ordered parts may take an additional two to five business days for parts to arrive before the follow-up installation visit.",
      },
    ],
  },

  "pool-chemical-service": {
    title: "Pool Chemical Service in Riverside, CA",
    metaDescription:
      "Professional pool chemical balancing service in Riverside CA. Expert water testing, chemical treatment and ongoing water chemistry management for safe, clear pool water year round.",
    intro: `Balanced pool chemistry is the foundation of a safe, clean and beautiful pool, and nowhere is that more critical than in Riverside. The combination of extreme heat, 278 days of intense sunlight, hard water from the Colorado River and environmental debris from Santa Ana winds makes water chemistry management in Riverside more complex and more important than in most other cities. Riverside Pool Cleaning provides professional pool chemical service that takes the guesswork, math and risk out of keeping your water balanced. Our pool chemical service is not just about dumping chlorine. It is a systematic approach to water chemistry management that considers every factor affecting your Riverside pool, from source water mineral content to UV-driven chlorine loss to bather load and seasonal temperature changes. We use professional-grade testing methods that measure multiple parameters simultaneously, and we maintain detailed chemical logs for every Riverside pool we service so we can track trends, predict needs and prevent problems before they occur. Whether your pool uses liquid chlorine, tablets, a salt system or an ozone generator, our chemical service program is customized to your specific pool and sanitization method.`,
    includedTitle:
      "What Our Pool Chemical Service Includes in Riverside",
    includedItems: [
      "Comprehensive water testing for free chlorine, combined chlorine, pH, total alkalinity, calcium hardness, cyanuric acid, TDS, phosphates and metals",
      "Precise chemical dosing calculated for your exact pool volume and current readings",
      "Chlorine management including liquid chlorine, tablet maintenance or salt system optimization",
      "pH and alkalinity adjustment using professional-grade muriatic acid and sodium bicarbonate",
      "Calcium hardness management critical for Riverside's high-calcium water supply",
      "Cyanuric acid monitoring and adjustment to protect chlorine from UV degradation",
      "Phosphate testing and removal to eliminate algae food sources",
      "Metal sequestrant application to prevent staining from iron and copper in Riverside water",
      "Seasonal chemical program adjustments for summer high-demand and winter low-use periods",
      "Detailed chemical log maintained for your pool with trend analysis and predictive dosing",
    ],
    whyRiversideTitle:
      "Why Water Chemistry Is Uniquely Challenging in Riverside",
    whyRiverside: `Riverside presents a perfect storm of conditions that make pool water chemistry exceptionally demanding. The city's 278 sunny days deliver extreme UV radiation that breaks down free chlorine at rates 30 to 50 percent faster than coastal California communities. Without adequate cyanuric acid stabilization, a freshly chlorinated Riverside pool can lose most of its sanitizer in a single afternoon of direct summer sun. This rapid chlorine loss is the number one reason Riverside pools develop algae, cloudy water and unsafe bacterial counts. The municipal water supply, sourced primarily from the Colorado River, arrives at Riverside homes with elevated calcium hardness, total dissolved solids and mineral content. This hard water naturally pushes pH and calcium levels upward, requiring more frequent acid additions and careful management to prevent scale formation on pool surfaces, heater elements, salt cells and plumbing. Santa Ana winds deposit phosphate-laden dust and organic matter that feeds algae growth and disrupts chemical balance. The extreme summer heat causes faster chemical reactions and higher chlorine demand, while winter temperature drops slow chemical activity and require different management approaches. Managing water chemistry in Riverside without professional knowledge and testing equipment is a constant battle that many homeowners understandably lose.`,
    processTitle: "Our Chemical Service Process",
    processSteps: [
      {
        step: "Baseline Water Analysis",
        detail:
          "We perform a comprehensive initial water test covering all major and secondary parameters. This establishes your pool's chemical baseline and identifies any existing imbalances or water quality issues.",
      },
      {
        step: "Custom Chemical Program Design",
        detail:
          "Based on your pool's volume, surface type, sanitization system and our baseline analysis, we design a chemical management program tailored specifically to your pool and Riverside's water conditions.",
      },
      {
        step: "Scheduled Chemical Service",
        detail:
          "On every visit, we test water chemistry, calculate exact dosing requirements and apply all necessary chemicals. We adjust for seasonal changes, recent weather events and usage patterns.",
      },
      {
        step: "Trend Monitoring",
        detail:
          "We maintain a detailed chemical log for your pool, tracking readings over time to identify trends, predict seasonal shifts and proactively adjust your program before problems develop.",
      },
      {
        step: "Quarterly Water Report",
        detail:
          "You receive a quarterly summary of your pool's water chemistry trends, chemical consumption and any recommendations for optimizing water quality or reducing chemical costs.",
      },
    ],
    pricingTitle: "Pool Chemical Service Pricing in Riverside",
    pricing: `Pool chemical service in Riverside is typically included as part of our weekly cleaning or maintenance programs at $80 to $175 per month. Standalone chemical-only service for homeowners who prefer to handle physical cleaning themselves is available at $60 to $100 per month depending on pool size and visit frequency. All chemicals are included in the service cost. There are no hidden fees for shock treatments, algaecide, acid or specialty chemicals used during normal maintenance. Green pool treatments and heavy chemical corrections beyond normal maintenance are quoted separately.`,
    faqs: [
      {
        question:
          "How often should pool chemicals be tested in Riverside?",
        answer:
          "We recommend professional testing at least once per week during the swimming season and every two weeks during winter. Riverside's intense heat and sun can shift chemical levels significantly within a few days, making weekly testing essential for maintaining safe, clear water.",
      },
      {
        question:
          "Why is my pool chemical cost so high in Riverside?",
        answer:
          "Riverside pools consume more chemicals than coastal pools due to faster UV-driven chlorine loss, higher calcium and mineral content in the water supply, and elevated temperatures that increase chemical demand. Professional chemical management optimizes dosing to reduce waste while maintaining proper levels.",
      },
      {
        question:
          "Is the hard water in Riverside bad for my pool?",
        answer:
          "Riverside water from the Colorado River is high in calcium and minerals. If not managed properly, it causes scale on tiles, cloudy water, clogged heater elements and shortened salt cell life. Professional chemical service includes calcium management to prevent these issues.",
      },
      {
        question:
          "Do you use liquid chlorine or tablets?",
        answer:
          "We use liquid chlorine (sodium hypochlorite) for primary sanitation on most Riverside pools because it does not add cyanuric acid to the water the way tablets do. This provides better chemical control in a high-sun environment where cyanuric acid management is critical.",
      },
    ],
  },

  "pool-filter-cleaning": {
    title: "Pool Filter Cleaning in Riverside, CA",
    metaDescription:
      "Professional pool filter cleaning service in Riverside CA. Deep cleaning, inspection and maintenance for cartridge, DE and sand filters. Improved flow, better water clarity and longer filter life.",
    intro: `Your pool filter is the unsung hero of your entire pool system, and in Riverside it works harder than almost anywhere else. Every gallon of pool water passes through your filter multiple times per day, trapping dirt, debris, algae, body oils, sunscreen and the fine desert dust that Riverside's Santa Ana winds deposit in your pool. Over time, even with regular backwashing, filters accumulate deep-seated contaminants that reduce flow, decrease water clarity and force your pump to work harder. Riverside Pool Cleaning provides professional pool filter cleaning for all filter types found in Riverside homes including cartridge, diatomaceous earth and sand filters. Our filter cleaning service goes far beyond what a garden hose rinse can accomplish. We fully disassemble your filter, deep clean every element, inspect for damage and reassemble it to factory specifications so your filtration system operates at peak efficiency. With 278 sunny days loading your pool with UV-degraded organics and Riverside's hard water depositing mineral scale inside filter media, professional filter cleaning is not optional. It is essential maintenance that protects your entire pool system and keeps your water crystal clear despite the demanding conditions that Riverside pools face year round.`,
    includedTitle:
      "What Our Pool Filter Cleaning Includes in Riverside",
    includedItems: [
      "Complete filter disassembly and removal of cartridge elements, DE grids or sand bed inspection",
      "Deep chemical soak cleaning to dissolve oils, minerals, scale and organic buildup that rinsing cannot remove",
      "High-pressure rinse of each individual cartridge pleat or DE grid after chemical treatment",
      "Thorough inspection of filter elements for tears, cracks, worn fabric, collapsed pleats and end cap damage",
      "Filter manifold, internal plumbing and assembly hardware inspection",
      "O-ring and gasket inspection with lubrication or replacement as needed",
      "Tank interior cleaning to remove accumulated sediment and biofilm",
      "Reassembly to factory torque specifications with proper seating of all components",
      "Post-cleaning pressure test and flow verification to confirm proper operation",
      "Filter condition report with remaining life estimate and replacement recommendations when applicable",
    ],
    whyRiversideTitle:
      "Why Riverside Pools Need Frequent Filter Cleaning",
    whyRiverside: `Riverside's environment places extraordinary demands on pool filtration systems. The 278 sunny days per year generate massive amounts of UV-degraded organic compounds, dead algae and chloramine byproducts that all end up trapped in your filter. Santa Ana winds, which blow through Riverside primarily from October through March, carry enormous quantities of fine dust, ash, pollen and airborne debris that can load a filter to capacity in a single wind event. The Colorado River water supply adds calcium and mineral deposits that embed in filter media, progressively reducing the filter's effective surface area and ability to trap particles. Standard backwashing removes surface debris but cannot dissolve the oils, minerals and organic compounds that build up deep within filter cartridges, DE grids or sand beds over time. Without periodic professional deep cleaning, filters in Riverside lose 20 to 40 percent of their filtration capacity within six to twelve months. This reduced capacity leads to cloudy water, higher chemical consumption, increased pump strain and shortened equipment life. Most Riverside pools benefit from professional filter deep cleaning every four to six months, with more frequent service for pools surrounded by trees, near construction or in areas with heavy Santa Ana wind exposure.`,
    processTitle: "Our Filter Cleaning Process",
    processSteps: [
      {
        step: "System Shutdown and Disassembly",
        detail:
          "We shut down the pump system, relieve filter pressure, and carefully disassemble the filter to access all internal components. Every element is removed for individual cleaning and inspection.",
      },
      {
        step: "Chemical Soak Treatment",
        detail:
          "Filter elements are soaked in a professional cleaning solution formulated to dissolve oils, scale, minerals and organic buildup. This soak penetrates deep into cartridge pleats and DE grid fabric where manual rinsing cannot reach.",
      },
      {
        step: "Pressure Rinse and Inspection",
        detail:
          "After soaking, each element is thoroughly rinsed with a pressure washer to remove dissolved contaminants. We inspect every element closely for tears, damage, collapsed sections and signs of excessive wear.",
      },
      {
        step: "Tank Cleaning and Reassembly",
        detail:
          "The filter tank interior is cleaned, O-rings and gaskets are inspected and lubricated, and the filter is reassembled to factory specifications with all components properly seated and secured.",
      },
      {
        step: "Startup and Verification",
        detail:
          "We restart the system, bleed air, verify clean operating pressure and confirm normal flow through all returns. Starting pressure is recorded as your new baseline for monitoring filter condition going forward.",
      },
    ],
    pricingTitle: "Pool Filter Cleaning Pricing in Riverside",
    pricing: `Professional pool filter cleaning in Riverside typically costs $75 to $175 per cleaning depending on filter type and size. Cartridge filter cleaning for standard residential sizes runs $75 to $125. Large cartridge filters and DE filter cleaning usually costs $100 to $175 due to the additional labor involved in grid removal, DE recharging and more complex reassembly. Sand filter service including backwash, rinse and inspection is $75 to $100, with sand replacement costing $250 to $450 when needed. Filter element replacement, when cleaning is no longer effective, is quoted separately based on the specific filter model and number of elements required. Most Riverside pools benefit from professional filter cleaning every four to six months.`,
    faqs: [
      {
        question: "How often should pool filters be cleaned in Riverside?",
        answer:
          "We recommend professional deep cleaning every four to six months for most Riverside pools. Pools with heavy tree coverage, those near ongoing construction, or pools in areas with strong Santa Ana wind exposure may benefit from cleaning every three to four months.",
      },
      {
        question:
          "What is the difference between backwashing and professional filter cleaning?",
        answer:
          "Backwashing removes surface-level debris from your filter using reverse water flow. Professional filter cleaning involves full disassembly, chemical soaking, pressure rinsing and inspection. It removes deep-seated oils, minerals and organic buildup that backwashing cannot reach, restoring full filtration capacity.",
      },
      {
        question:
          "How do I know if my pool filter needs cleaning or replacement?",
        answer:
          "If filter pressure rises 8 to 10 PSI above clean baseline, water clarity decreases, or the pump seems to work harder than normal, your filter needs cleaning. If professional cleaning no longer restores normal pressure and flow, or if elements show tears, collapsed pleats or degraded fabric, replacement is needed.",
      },
      {
        question:
          "Which filter type is best for Riverside pools?",
        answer:
          "Cartridge filters are the most popular in Riverside due to their fine filtration, energy efficiency and ease of maintenance. DE filters provide the finest filtration but require more involved service. Sand filters are the simplest but offer the coarsest filtration. The best choice depends on your pool size, usage and maintenance preferences.",
      },
    ],
  },

  "one-time-pool-cleaning": {
    title: "One-Time Pool Cleaning in Riverside, CA",
    metaDescription:
      "Professional one-time pool cleaning service in Riverside CA. No contracts, no commitments. Deep clean your pool for a party, home sale, seasonal opening or after a period of neglect.",
    intro: `Not every Riverside pool owner needs weekly service. Maybe you handle regular maintenance yourself but want a professional deep clean before a summer party. Perhaps you are preparing your Riverside home for sale and need the pool to look flawless for showings. You might be opening a pool that has been sitting unused over the winter, or you just moved into a Riverside home with a pool that needs attention before your family can enjoy it. Whatever the reason, Riverside Pool Cleaning offers one-time pool cleaning with no contracts, no subscriptions and no ongoing commitments. Our one-time pool cleaning service gives you the same thorough, professional-quality cleaning that our weekly clients receive, delivered as a single visit on your schedule. We bring all the equipment, chemicals and expertise needed to take your Riverside pool from neglected to sparkling in one comprehensive service call. With over a decade of experience cleaning pools across every Riverside neighborhood and an understanding of the unique challenges that Riverside's 278 sunny days, extreme heat and hard water create, our one-time deep clean addresses everything from surface debris to chemical imbalances to filter performance issues in a single appointment.`,
    includedTitle:
      "What Our One-Time Pool Cleaning Includes in Riverside",
    includedItems: [
      "Complete surface skimming and removal of all floating debris",
      "Thorough brushing of pool walls, steps, benches, ledges and waterline tile",
      "Full pool floor vacuuming to remove settled dirt, sediment and debris",
      "Skimmer basket and pump strainer basket cleaning",
      "Filter backwash or cartridge rinse to restore proper filtration flow",
      "Comprehensive water chemistry testing for all major parameters",
      "Full chemical balancing including chlorine, pH, alkalinity, calcium hardness and stabilizer",
      "Shock treatment if needed based on chlorine demand and water condition",
      "Equipment operational check including pump, filter, heater and automation systems",
      "Pool area tidying including equipment pad cleanup and deck surface blowing",
      "Written summary of pool condition, chemical readings and any recommended repairs or maintenance",
    ],
    whyRiversideTitle:
      "When Riverside Pool Owners Need a One-Time Clean",
    whyRiverside: `Riverside's climate creates situations where a one-time professional pool cleaning is the perfect solution. The city's 278 sunny days and summer temperatures exceeding 100 degrees mean that even a brief period of neglect can result in significant debris accumulation, chemical drift and surface staining. Homeowners who travel during the summer often return to find pools that have deteriorated rapidly in the Riverside heat. Families moving into Riverside neighborhoods like Canyon Crest, Orangecrest, Arlington Heights or Victoria frequently inherit pools from previous owners who may not have maintained them properly. Real estate agents across Riverside regularly call us for pre-listing pool cleanings because a clean, sparkling pool dramatically improves property showings and perceived home value. Santa Ana winds can dump so much debris into a pool in a single event that even well-maintained pools benefit from a professional deep clean to clear skimmer baskets, clean filters and restore water clarity. Spring pool openings in Riverside are another common reason for one-time service, as pools that sat through the cooler months typically need a thorough cleaning, chemical reset and equipment check before the swimming season begins.`,
    processTitle: "Our One-Time Pool Cleaning Process",
    processSteps: [
      {
        step: "Scheduling and Pre-Visit Assessment",
        detail:
          "We schedule your one-time cleaning at a time convenient for you. Before arrival, we may ask about your pool's current condition so our technician brings the right equipment and chemicals.",
      },
      {
        step: "Debris Removal and Surface Cleaning",
        detail:
          "We begin with thorough skimming, then brush all pool surfaces including walls, steps, ledges and the waterline tile. The pool floor is vacuumed to remove all settled debris and sediment.",
      },
      {
        step: "Basket and Filter Service",
        detail:
          "All skimmer and pump baskets are emptied and cleaned. The filter is backwashed or rinsed to restore proper flow and filtration capacity.",
      },
      {
        step: "Water Testing and Chemical Balancing",
        detail:
          "We perform a comprehensive water test and balance all chemical levels. If the pool requires shock treatment to restore sanitizer levels, we include that in the service.",
      },
      {
        step: "Equipment Check and Condition Report",
        detail:
          "We check pump, filter, heater and other equipment for proper operation and provide a written summary of your pool's condition, chemical readings and any issues we observe that may need future attention.",
      },
    ],
    pricingTitle: "One-Time Pool Cleaning Pricing in Riverside",
    pricing: `One-time pool cleaning in Riverside typically costs between $150 and $300 depending on pool size, current condition and the amount of work required. A well-maintained pool needing a tune-up before a party or event usually falls in the $150 to $200 range. Pools that have been neglected for several weeks or need extra attention with heavy debris, chemical correction or filter service are usually in the $200 to $300 range. Severely neglected pools that approach green pool territory may require our green pool cleanup service at $200 to $400. We provide a clear price estimate before your appointment so there are no surprises. No contracts or ongoing commitments are required.`,
    faqs: [
      {
        question:
          "How far in advance should I book a one-time pool cleaning?",
        answer:
          "We recommend booking three to five days in advance, especially during the summer months when demand is highest in Riverside. For urgent needs, we can often accommodate same-week appointments depending on our schedule.",
      },
      {
        question:
          "Will one cleaning be enough to get my pool ready for a party?",
        answer:
          "For pools that have been reasonably maintained, a single professional cleaning is usually sufficient to get the pool looking its best. If the pool has been neglected for an extended period, has green water or requires equipment repair, additional visits may be needed. We assess the situation and set realistic expectations before beginning.",
      },
      {
        question:
          "Can I switch to weekly service after a one-time cleaning?",
        answer:
          "Absolutely. Many of our weekly clients started with a one-time cleaning. After experiencing the difference professional service makes in Riverside's demanding climate, they chose to move to ongoing weekly service. There are no penalties or setup fees to upgrade.",
      },
      {
        question:
          "Do you clean pools for real estate listings in Riverside?",
        answer:
          "Yes. We work with Riverside real estate agents and homeowners regularly to prepare pools for listing photos and open houses. A clean, inviting pool significantly enhances property appeal in the Riverside market where pools are a major selling feature.",
      },
    ],
  },
};

/* ─────────────────── static params & metadata ──────────────── */

export function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const { slug } = params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  const content = serviceContent[slug];

  if (!service || !content) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${content.title} | ${siteConfig.brand}`,
    description: content.metaDescription,
    alternates: {
      canonical: `https://${siteConfig.domain}/services/${slug}`,
    },
  };
}

/* ────────────────────── page component ─────────────────────── */

export default function ServicePage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  const content = serviceContent[slug];

  if (!service || !content) {
    notFound();
  }

  return (
    <>
      {/* Structured Data */}
      <ServiceSchema
        name={service.name}
        description={content.metaDescription}
        slug={slug}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${slug}` },
        ]}
      />
      <FAQSchema faqs={content.faqs} />

      {/* Hero / Intro */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <a href="/" className="hover:text-blue-600">
              Home
            </a>
            <span>/</span>
            <a href="/services" className="hover:text-blue-600">
              Services
            </a>
            <span>/</span>
            <span className="text-gray-900">{service.name}</span>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <ServiceIcon name={service.icon} className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                {content.title}
              </h1>
            </div>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-gray-700">
            {content.intro}
          </p>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {content.includedTitle}
          </h2>
          <ul className="mt-8 space-y-3">
            {content.includedItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg
                  className="mt-1 h-5 w-5 shrink-0 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Riverside Needs This */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {content.whyRiversideTitle}
          </h2>
          <div className="mt-6 text-lg leading-relaxed text-gray-700">
            {content.whyRiverside}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {content.processTitle}
          </h2>
          <div className="mt-8 space-y-8">
            {content.processSteps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {step.step}
                  </h3>
                  <p className="mt-1 text-gray-600">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {content.pricingTitle}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-700">
            {content.pricing}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 space-y-6">
            {content.faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-lg border bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>
                <p className="mt-2 text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form CTA */}
      <section className="bg-blue-50 py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Get a Free {service.name} Quote
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Fill out the form and a {siteConfig.brand} specialist will
                contact you within 2 hours with a personalized quote for your
                Riverside pool. No obligation, no pressure.
              </p>
              <div className="mt-6 space-y-3 text-gray-600">
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Free, no-obligation quote
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Response within 2 hours
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Licensed and insured in California
                </div>
                <div className="flex items-center gap-2">
                  <svg
                    className="h-5 w-5 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {siteConfig.rating}/5 rating from {siteConfig.reviewCount}{" "}
                  reviews
                </div>
              </div>
            </div>
            <div>
              <LeadForm source={`service-${slug}`} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner
        title={`Ready for Professional ${service.name} in Riverside?`}
        subtitle={`Join ${siteConfig.poolsCleaned} Riverside homeowners who trust ${siteConfig.brand} with their pool. Call ${siteConfig.phone} or request your free quote online today.`}
      />
    </>
  );
}
