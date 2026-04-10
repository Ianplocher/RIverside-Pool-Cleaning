import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin, ArrowRight, CheckCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { BreadcrumbSchema } from "@/components/structured-data";
import { CTABanner } from "@/components/cta-banner";
import { LeadForm } from "@/components/lead-form";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function fromSlug(slug: string): string | undefined {
  return siteConfig.neighborhoods.find((n) => toSlug(n) === slug);
}

// ---------------------------------------------------------------------------
// Neighborhood Content Map
// ---------------------------------------------------------------------------

interface NeighborhoodContent {
  intro: string;
  whyNeeds: string;
  nearby: string[];
}

const neighborhoodContent: Record<string, NeighborhoodContent> = {
  "arlington-heights": {
    intro:
      "Arlington Heights is one of Riverside's most desirable residential neighborhoods, sitting on the gentle hills south of Arlington Avenue with sweeping views of the Santa Ana River basin and the surrounding mountains. Homes in Arlington Heights range from mid-century ranch styles built in the 1950s and 1960s to newer custom builds, and many properties feature generously sized pools that have been a staple of this community for decades. The neighborhood's mature landscaping with large shade trees, established hedges, and expansive yards creates a beautiful setting, but it also means pool owners deal with consistent leaf and debris accumulation throughout the year. Residents of Arlington Heights take pride in their properties, and a well-maintained pool is a key part of the outdoor living experience that defines this hilltop community. Our technicians have been serving Arlington Heights homeowners since our founding and know the specific maintenance rhythms this neighborhood demands.",
    whyNeeds:
      "Pools in Arlington Heights face a unique combination of challenges that make professional service essential. Many pools in this neighborhood were built in the 1960s and 1970s and feature older plaster, tile, and plumbing systems that require experienced hands to maintain properly. The mature trees that give Arlington Heights its beautiful canopy also drop a steady supply of leaves, blossoms, seeds, and small branches into pools year-round, clogging skimmer baskets and filters faster than in newer neighborhoods. The hillside positioning of many homes means water runoff during Riverside's occasional heavy rains can carry dirt and organic matter toward pool areas. Additionally, the older pool equipment common in Arlington Heights benefits from regular inspection by professionals who can spot small issues before they become expensive failures. Our weekly service keeps Arlington Heights pools sparkling despite these ongoing challenges.",
    nearby: [
      "Magnolia Center",
      "Hawthorne",
      "Wood Streets",
      "Victoria",
      "Arlanza",
    ],
  },

  "canyon-crest": {
    intro:
      "Canyon Crest is Riverside's premier upscale neighborhood, located in the foothills adjacent to the University of California, Riverside and the Box Springs Mountain Reserve. Known for its winding streets, panoramic views, and executive-style homes, Canyon Crest attracts families, professionals, and university faculty who appreciate the combination of natural beauty and refined suburban living. Swimming pools in Canyon Crest tend to be larger than the Riverside average, with many homes featuring resort-style pool and spa combinations, water features, and custom hardscaping. The elevated terrain and proximity to the Box Springs foothills means properties here are exposed to wind-borne dust, seasonal pollen from native chaparral vegetation, and debris from the surrounding hillside ecology. Pool owners in Canyon Crest expect their outdoor spaces to reflect the premium quality of their homes, and that standard requires consistent professional pool maintenance from a company that understands the area.",
    whyNeeds:
      "Canyon Crest pools require a heightened level of professional care for several important reasons. The elevated terrain exposes pools to strong Santa Ana winds that sweep through the pass between Box Springs Mountain and the Jurupa Hills, depositing fine dust, sand, and wildfire ash into pool water during wind events. The proximity to undeveloped hillside means pools accumulate native plant debris including sycamore leaves, eucalyptus bark, and chaparral seeds that standard homeowner skimming cannot keep up with. Many Canyon Crest properties feature larger pools with integrated spas, waterfalls, and attached water features that increase the plumbing complexity and chemical demand. The higher elevation also means slightly more sun exposure, which accelerates chlorine breakdown and algae growth during Riverside's long, hot summers. Our technicians assigned to Canyon Crest routes carry additional supplies and allocate extra time per visit to meet the demands of these premium pools.",
    nearby: [
      "University District",
      "Box Springs",
      "Alessandro Heights",
      "Orangecrest",
      "Hunter Park",
    ],
  },

  "la-sierra": {
    intro:
      "La Sierra is a large, family-oriented neighborhood in western Riverside known for its wide residential streets, community parks, and proximity to La Sierra University. The area encompasses a broad range of housing from affordable starter homes to established family properties, many built during Riverside's suburban expansion in the 1970s through 1990s. Swimming pools are extremely common throughout La Sierra, reflecting the neighborhood's family-centric culture and Riverside's warm climate that makes pool ownership practically a necessity for comfortable outdoor living. La Sierra families use their pools heavily from March through November, hosting birthday parties, weekend barbecues, and everyday after-school swims that put significant demand on pool water quality and equipment. The neighborhood's flat terrain and open lots mean pools receive full sun exposure throughout the day, accelerating both chemical consumption and algae growth potential. Our La Sierra service routes are among our busiest because pool-owning families here understand the value of professional weekly care.",
    whyNeeds:
      "La Sierra pools are among the most heavily used residential pools in Riverside, and that usage drives the need for consistent professional maintenance. Families with children swimming daily introduce significantly more organic load into pool water through sunscreen, sweat, and general debris, which demands precise chemical management to maintain safe, balanced water. The flat, open layout of La Sierra lots means pools receive uninterrupted sunlight for 10 to 12 hours daily during summer, consuming chlorine at an accelerated rate and creating ideal conditions for rapid algae blooms if chemical levels slip even briefly. Many La Sierra homes were built with standard builder-grade pool equipment that requires regular professional inspection to maximize lifespan and efficiency. The area's proximity to agricultural land to the west also means seasonal dust and particulate matter settle into pool water, increasing filter load. Our weekly service ensures La Sierra families can enjoy their pools every day without worrying about water quality or equipment issues.",
    nearby: [
      "Arlanza",
      "Arlington Heights",
      "Hawthorne",
      "Magnolia Center",
      "Victoria",
    ],
  },

  "wood-streets": {
    intro:
      "The Wood Streets neighborhood is one of Riverside's most charming and historically significant residential areas, named for its tree-lined streets that carry the names of various wood species including Elm, Lime, Chestnut, Pine, Poplar, and Mulberry. Developed primarily in the early to mid-twentieth century, this neighborhood features a delightful mix of Craftsman bungalows, Spanish Colonial Revival homes, and mid-century architecture, many with pools added during the postwar swimming pool boom of the 1950s and 1960s. The defining characteristic of the Wood Streets is its magnificent canopy of mature trees that arch over the streets and extend deep into residential yards, creating a shaded, park-like atmosphere unlike anywhere else in Riverside. These towering trees are beautiful but present a constant challenge for pool owners, as the year-round cycle of leaf drop, seed dispersal, pollen release, and branch shedding sends a steady stream of organic material into any uncovered pool. Pool owners in the Wood Streets appreciate having a professional service that understands the unique demands of maintaining a pool under a heavy tree canopy.",
    whyNeeds:
      "The Wood Streets present what our technicians consider the most tree-debris-intensive pool environment in all of Riverside. The neighborhood's signature mature elms, sycamores, mulberries, and other large deciduous trees produce an enormous volume of leaves, seeds, flowers, and small twigs that fall into pools continuously from early spring through late autumn. During peak leaf drop in fall and the mulberry fruiting season in spring, pools in the Wood Streets can have their skimmer baskets completely full within a single day. This heavy organic load accelerates filter clogging, increases chlorine demand, and stains pool surfaces if not removed promptly. Many pools in this neighborhood are also older installations with aging plaster, original tile lines, and vintage plumbing that needs careful, knowledgeable maintenance. The smaller lot sizes typical of the Wood Streets mean pools are often situated close to fences and retaining walls where debris collects and circulation can be limited. Our Wood Streets route technicians perform extra skimming, more frequent basket clearing, and close chemical monitoring to keep these pools in top condition.",
    nearby: [
      "Downtown Riverside",
      "Magnolia Center",
      "Hawthorne",
      "Arlington Heights",
      "Victoria",
    ],
  },

  orangecrest: {
    intro:
      "Orangecrest is one of Riverside's newest and most popular master-planned communities, developed primarily in the 1990s and 2000s in the southeastern part of the city. The neighborhood features modern tract homes with open floor plans, two-story designs, and well-maintained common areas including parks, walking trails, and community recreation facilities. Pool ownership in Orangecrest is exceptionally high, as many homes were built with pools as a standard feature or had them added shortly after construction. The relatively new construction means most pools in Orangecrest feature modern equipment including variable-speed pumps, cartridge or DE filters, automated chlorinators, and in some cases salt chlorine generators. Young families dominate the demographic here, and pools see heavy use throughout Riverside's extended warm season from early spring through late October. Orangecrest homeowners are typically busy professionals who value reliable, hands-off pool service that keeps their backyard ready for spontaneous family pool time without the hassle of DIY maintenance.",
    whyNeeds:
      "While Orangecrest pools benefit from newer construction and modern equipment, they still require professional care for several compelling reasons. The southeastern location of Orangecrest places it directly in the path of wind-borne dust and fine sediment from the undeveloped hillsides and open land to the east, which deposits a persistent layer of particulate matter into pool water that clouds appearance and clogs filters. The newer landscaping throughout Orangecrest, while attractive, includes ornamental trees and shrubs that are still maturing and produce significant amounts of pollen, flower petals, and small leaves that end up in pools. Many Orangecrest pools were built with salt chlorine generators that require specific maintenance and cell inspection that most homeowners are not equipped to perform. The high usage rates from families with children mean chemical demand is elevated and water balance must be closely monitored to prevent issues. Our technicians servicing Orangecrest are specially trained on modern pool automation systems, salt cells, and variable-speed pump programming to provide the tech-savvy maintenance these newer pools require.",
    nearby: [
      "Alessandro Heights",
      "Canyon Crest",
      "Hunter Park",
      "Box Springs",
      "Victoria",
    ],
  },

  "hunter-park": {
    intro:
      "Hunter Park is a well-established residential neighborhood in southeastern Riverside, centered around the popular Hunter Park recreation area that gives the community its name. The neighborhood offers a mix of single-family homes built from the 1970s through the early 2000s, with generous lot sizes and a quiet suburban character that attracts families seeking space and affordability within Riverside proper. Many Hunter Park homes feature backyard pools that serve as the primary recreation space for families, particularly during the long, hot inland summers when temperatures in Riverside regularly push past triple digits. The neighborhood sits at a slightly higher elevation than central Riverside, providing modest relief from summer heat while still experiencing the full intensity of the Inland Empire sun. Hunter Park has a strong sense of community identity, and well-maintained pools and yards are a point of neighborhood pride. Homeowners here count on dependable weekly pool service to keep their outdoor spaces looking their best and ready for the family gatherings and neighborhood events that define life in this friendly community.",
    whyNeeds:
      "Hunter Park pools face the full brunt of Riverside's intense inland climate, making professional maintenance not a luxury but a necessity for safe and enjoyable swimming. The neighborhood's slightly elevated position means pools are fully exposed to the sun from sunrise to sunset, resulting in rapid chlorine degradation and water temperature increases that create perfect conditions for algae blooms if chemical management lapses. The mix of older and newer pools in Hunter Park means our technicians encounter a variety of equipment types and ages, from original single-speed pumps and sand filters to modern variable-speed systems, requiring broad expertise during each service visit. The proximity to undeveloped land and open hillsides to the east brings seasonal dust and windblown debris, especially during Santa Ana wind events that are common in fall and winter. Some Hunter Park properties also have larger pools on bigger lots that take longer to clean and require more chemicals to maintain balanced water. Our consistent weekly visits ensure every Hunter Park pool stays clear, safe, and properly balanced regardless of season or weather conditions.",
    nearby: [
      "Orangecrest",
      "Alessandro Heights",
      "Canyon Crest",
      "Box Springs",
      "Victoria",
    ],
  },

  "alessandro-heights": {
    intro:
      "Alessandro Heights is a sought-after residential area in the southeastern foothills of Riverside, named for Alessandro Boulevard that serves as its primary corridor. This neighborhood features a blend of custom and semi-custom homes on larger lots, many perched on hillsides with commanding views of the Riverside valley and the surrounding mountain ranges. Pool ownership is high in Alessandro Heights, with many homes featuring generously sized pools and attached spas that take advantage of the elevated vantage points and expansive outdoor living spaces common in this area. The hillside topography gives Alessandro Heights a distinctly different feel from the flatter neighborhoods of central Riverside, with winding streets, tiered lots, and mature desert-adapted landscaping that complements the natural terrain. Residents here enjoy a quieter, more private atmosphere while remaining just minutes from the shopping, dining, and services along Alessandro Boulevard. Our pool service team has maintained pools in Alessandro Heights since our earliest days, and we understand the specific demands that hillside pool ownership places on water balance, equipment performance, and debris management.",
    whyNeeds:
      "Hillside pools in Alessandro Heights face a distinctive set of maintenance challenges that require experienced professional attention. The elevated, exposed positioning of many pools means they are subject to stronger and more consistent wind patterns than pools in Riverside's valley floor neighborhoods, resulting in increased evaporation rates, faster chemical loss, and more wind-deposited debris accumulation. Hillside lots often have pools built on engineered pads with retaining walls and complex drainage systems that must be kept clear to prevent water intrusion and structural concerns. The grade changes common in Alessandro Heights mean pool equipment is sometimes located above or below pool level, creating additional hydraulic demands on pumps and plumbing. Many homes in this area have premium pool features including infinity edges, spillover spas, and built-in fire features that require specialized maintenance knowledge. The desert-adapted landscaping prevalent in Alessandro Heights, while drought-tolerant, drops fine needles, seed pods, and small leaves that sink quickly to pool bottoms and must be vacuumed regularly. Our Alessandro Heights technicians are experienced with hillside pool systems and carry the additional equipment needed to service these distinctive properties.",
    nearby: [
      "Orangecrest",
      "Canyon Crest",
      "Hunter Park",
      "Box Springs",
      "Victoria",
    ],
  },

  victoria: {
    intro:
      "Victoria is a large, well-established neighborhood in south-central Riverside that stretches along both sides of Victoria Avenue, one of the city's most historic and beautiful tree-lined boulevards. The neighborhood encompasses a wide range of housing from modest single-family homes to larger properties, all benefiting from the neighborhood's convenient central location with easy access to shopping, schools, and the 91 freeway. Victoria Avenue itself, with its towering palms and eucalyptus trees flanking a divided roadway, sets the aesthetic tone for a neighborhood where outdoor living and curb appeal matter to homeowners. Swimming pools are a common feature throughout the Victoria neighborhood, reflecting both the area's warm climate and the California tradition of backyard entertaining that is deeply rooted in this community. The neighborhood's flat terrain, wide lots, and established infrastructure make it one of the most accessible and well-serviced areas for our pool cleaning routes. Homeowners along and near Victoria Avenue appreciate consistent, professional pool care that matches the neighborhood's polished appearance.",
    whyNeeds:
      "Victoria neighborhood pools require consistent professional attention due to the area's mature landscaping and heavy use patterns. The iconic trees along Victoria Avenue and throughout the surrounding residential streets produce significant seasonal debris including eucalyptus bark and leaves, palm fronds and seeds, and ornamental tree blossoms that drift into pools from neighboring yards and common areas. The neighborhood's flat topography and central location within Riverside's heat island means summer pool temperatures climb quickly, accelerating chemical consumption and creating conditions where algae can establish in as little as 24 to 48 hours without proper chlorine levels. Many Victoria homes feature pools built during different eras of construction, from 1960s gunite pools to 1990s fiberglass installations, and each type requires different surface care and chemical approaches. The convenience of the Victoria location also means these pools tend to see high use as social gathering spots, increasing the organic load and requiring more precise chemical management than a lightly used pool. Our regular Victoria route ensures consistent water quality, timely equipment inspection, and thorough debris removal every single week.",
    nearby: [
      "Arlington Heights",
      "Magnolia Center",
      "Hawthorne",
      "La Sierra",
      "Orangecrest",
    ],
  },

  "magnolia-center": {
    intro:
      "Magnolia Center is a centrally located Riverside neighborhood situated around the bustling Magnolia Avenue commercial corridor, one of the city's primary arterial streets. Despite its proximity to the active shopping and dining scene along Magnolia Avenue, the residential streets just behind the commercial frontage are surprisingly quiet and well-maintained, featuring single-family homes from a variety of construction periods dating from the 1940s through the 1980s. The neighborhood has a conveniently urban feel while still offering the yard space and residential character that makes pool ownership practical and enjoyable. Many homes in Magnolia Center have pools that were added during the mid-century pool boom, and these pools have become central to the neighborhood's relaxed outdoor lifestyle. The area's central position within Riverside means our service trucks pass through Magnolia Center on nearly every route, allowing us to provide exceptionally responsive service to homeowners here. Magnolia Center residents value reliability and straightforward communication, and our weekly pool service delivers exactly that.",
    whyNeeds:
      "Magnolia Center pools present a specific set of maintenance needs driven by the neighborhood's mature landscaping and older pool construction. Many pools in this area date from the 1950s through 1970s and feature original plaster surfaces, decorative tile lines, and older copper or galvanized plumbing that requires careful chemical management to prevent staining, scale buildup, and corrosion. The mature magnolia, ficus, and citrus trees common in Magnolia Center yards produce heavy seasonal debris including large waxy leaves, sticky flower petals, and fruit that creates additional organic load in pool water and can stain plaster surfaces if not removed quickly. The neighborhood's central location within Riverside's urban heat island means summer air temperatures and pool water temperatures both run higher than in outlying areas, increasing chemical demand and evaporation rates. Older pool equipment found in many Magnolia Center homes requires more frequent professional inspection to catch developing issues with aging seals, bearings, and electrical connections before they cause failures. Our experienced technicians understand the nuances of maintaining these classic Riverside pools and provide the careful, knowledgeable service these older systems require.",
    nearby: [
      "Downtown Riverside",
      "Wood Streets",
      "Arlington Heights",
      "Victoria",
      "Hawthorne",
    ],
  },

  "downtown-riverside": {
    intro:
      "Downtown Riverside is the historic heart of the city, anchored by landmarks such as the Mission Inn Hotel and Spa, the Fox Performing Arts Center, and the Riverside County Courthouse. While the downtown core is largely commercial and civic, the surrounding residential blocks feature a fascinating mix of beautifully preserved historic homes, restored Victorians, Craftsman bungalows, and Spanish Colonial Revival residences that date back to Riverside's citrus-era heyday. Pool ownership in the downtown residential areas reflects a commitment to restoring and enhancing these historic properties with outdoor living features that complement their architectural character. Some downtown pools are newly built additions to renovated historic homes, while others are mid-century pools that have been maintained or refinished over the decades. The downtown area has experienced significant revitalization in recent years, attracting homeowners who appreciate walkability, culture, and urban convenience alongside the traditional comfort of a backyard pool. Maintaining a pool in the downtown historic district requires sensitivity to the area's architectural standards and the specific challenges of older properties with established landscaping and smaller lot footprints.",
    whyNeeds:
      "Pools in the Downtown Riverside area face unique challenges related to the historic character and urban density of the neighborhood. Smaller lot sizes mean pools are often positioned closer to structures, fences, and trees than in newer suburban neighborhoods, which can restrict sunlight, limit air circulation around the pool, and increase debris accumulation from overhanging branches and neighboring vegetation. Many downtown properties feature mature trees including citrus, palm, and deciduous varieties that were part of Riverside's original residential plantings and produce year-round debris. The proximity to the Santa Ana River corridor and older city infrastructure means groundwater and soil conditions in some downtown areas can affect pool shell integrity over time, making regular professional inspection important. Historic homes sometimes have older electrical systems that must be carefully evaluated when pool equipment is repaired or upgraded. The urban heat island effect is strongest in the downtown core, pushing summer temperatures and pool water temperatures higher than in peripheral neighborhoods and increasing chlorine consumption. Our downtown service team is experienced with the unique considerations of maintaining pools on historic properties while delivering the thorough weekly care every pool needs.",
    nearby: [
      "Wood Streets",
      "Magnolia Center",
      "University District",
      "Hawthorne",
      "Arlington Heights",
    ],
  },

  "university-district": {
    intro:
      "The University District encompasses the residential areas surrounding the University of California, Riverside campus, stretching from University Avenue south toward the Box Springs Mountain foothills. This vibrant neighborhood is home to a diverse mix of long-term families, university faculty and staff, graduate students, and young professionals drawn to the area by the university's presence and the neighborhood's walkable, intellectually active atmosphere. Housing ranges from established single-family homes built in the 1960s and 1970s to newer townhomes and condominiums, with many of the larger single-family properties featuring backyard pools. The university's cultural influence is felt throughout the neighborhood, with well-maintained homes, eclectic landscaping, and an emphasis on outdoor living that makes pool ownership a natural fit. The eastern portion of the University District rises toward the Box Springs foothills, where homes at higher elevations enjoy views but also encounter the wind and dust exposure common to Riverside's hillside areas. Our University District route serves a loyal base of homeowners who appreciate the combination of professional expertise and friendly, personalized service our team provides.",
    whyNeeds:
      "University District pools require professional maintenance for reasons that span both the area's physical environment and its distinctive usage patterns. Properties closer to the Box Springs foothills experience stronger wind exposure and accumulate fine dust and native plant debris that can quickly cloud pool water and overload filtration systems. The neighborhood's mature residential landscaping, planted decades ago when the area was first developed, now features full-grown trees that drop substantial leaf and seed litter throughout the year. Some University District homes serve as rental properties for graduate students or visiting faculty, and pools at rental properties are particularly vulnerable to deferred maintenance if professional service is not consistently maintained. The mix of older pool construction in the western portion of the district and somewhat newer builds to the east means our technicians must be adept with a wide range of equipment types and pool surface materials. During the academic year, some pools see varying occupancy patterns that can affect water chemistry stability if not professionally monitored. Our consistent weekly service provides the steady, expert attention University District pools need regardless of who is living in the home.",
    nearby: [
      "Canyon Crest",
      "Box Springs",
      "Downtown Riverside",
      "Magnolia Center",
      "Hunter Park",
    ],
  },

  arlanza: {
    intro:
      "Arlanza is a spacious residential neighborhood in western Riverside known for its large lot sizes, affordable housing, and quiet, rural-adjacent atmosphere that sets it apart from more densely developed parts of the city. Located west of Van Buren Boulevard and extending toward the Riverside-Jurupa Valley border, Arlanza features predominantly single-family homes on lots that are often a half-acre or larger, giving residents room for expansive yards, outdoor entertaining areas, and generously sized swimming pools. The neighborhood has a strong agricultural heritage, and some properties still maintain small orchards, horse facilities, or hobby farms alongside their residential pools. Arlanza attracts families and individuals who want the space and privacy of semi-rural living without leaving Riverside city limits. The wide-open lots and western exposure mean pools in Arlanza receive intense, all-day sun during the summer months, while the proximity to open agricultural land introduces seasonal dust, pollen, and organic debris that demands consistent pool maintenance. Our Arlanza service clients appreciate having a professional team that understands the unique needs of pools on larger properties.",
    whyNeeds:
      "Arlanza pools are often among the largest residential pools on our Riverside service routes, and their size combined with environmental factors makes professional maintenance essential. The oversized lots common in Arlanza mean pools are frequently built larger than the Riverside average to match the scale of the property, requiring more chemicals, more cleaning time, and more powerful equipment to maintain properly. The neighborhood's western location on the edge of Riverside's urban footprint exposes pools to agricultural dust, seasonal crop debris, and pollen from both cultivated and wild vegetation to the west. Many Arlanza properties have equestrian facilities or animal keeping areas that generate fine particulate matter settling into nearby pools. The intense, unobstructed sun exposure on these open lots drives rapid chlorine depletion and accelerated algae growth, particularly during the peak summer months when pool demand is highest. Some older Arlanza properties have pool equipment that was sized for the era when the pool was built and may be struggling to keep up with current filtration and circulation demands. Our technicians servicing Arlanza carry extra chemical supplies and allocate additional time for these larger pools to ensure thorough, complete service on every visit.",
    nearby: [
      "La Sierra",
      "Casa Blanca",
      "Hawthorne",
      "Arlington Heights",
      "Victoria",
    ],
  },

  "casa-blanca": {
    intro:
      "Casa Blanca is a historically rich neighborhood in western Riverside with deep cultural roots and a strong sense of community identity. Located south of the 60 freeway and west of downtown, Casa Blanca has experienced significant revitalization in recent years while maintaining its authentic neighborhood character and close-knit community bonds. Housing in Casa Blanca ranges from well-maintained mid-century homes to newer infill construction, and an increasing number of homeowners are investing in pool installations as part of broader property improvements and the neighborhood's ongoing renaissance. The area's flat terrain, sunny exposure, and warm microclimate make it naturally suited to pool ownership, and residents here are discovering what homeowners in other parts of Riverside have long known: a backyard pool transforms daily life in the Inland Empire's relentless summer heat. Casa Blanca's location provides convenient access to the 60 and 91 freeways while maintaining a neighborhood atmosphere that is quieter and more personal than many parts of Riverside. Our team is proud to serve the growing number of pool owners in Casa Blanca and to be part of this neighborhood's exciting trajectory.",
    whyNeeds:
      "Casa Blanca pools benefit from professional service for reasons related to both the area's environment and its evolving housing stock. As a neighborhood in revitalization, many Casa Blanca properties are undergoing improvements including new pool installations that need proper break-in maintenance during the critical first year of operation when new plaster cures and chemical balance is most sensitive. Existing older pools in the area may have deferred maintenance from previous years and require experienced attention to bring water chemistry, surface condition, and equipment function back to optimal levels. The neighborhood's flat western positioning exposes pools to wind-driven dust and debris from the Santa Ana River wash area to the south and agricultural parcels to the west. Casa Blanca's microclimate, sitting in the warmer western portion of Riverside's basin, means summer heat is intense and sustained, pushing pool chemical demand and evaporation rates higher than in elevated neighborhoods. Some properties in Casa Blanca feature older plumbing and electrical infrastructure that requires careful evaluation when connecting to or maintaining pool equipment. Our technicians bring both technical expertise and genuine care to every Casa Blanca pool on our route, helping homeowners protect their investment and enjoy their backyard oasis.",
    nearby: [
      "Arlanza",
      "La Sierra",
      "Hawthorne",
      "Arlington Heights",
      "Magnolia Center",
    ],
  },

  hawthorne: {
    intro:
      "Hawthorne is a centrally located Riverside neighborhood situated between Arlington Heights to the south and the commercial corridors of Magnolia Avenue and Arlington Avenue. This unpretentious, family-oriented neighborhood features a consistent stock of single-family homes built primarily from the 1950s through the 1970s, set along quiet residential streets that radiate a classic mid-century Riverside character. Many Hawthorne homes were built during the era when a backyard swimming pool was considered an essential feature of Southern California living, and pool ownership rates in the neighborhood remain high today. The neighborhood benefits from its central location, providing residents with quick access to shopping, schools, parks, and the major transportation routes that connect all parts of Riverside. Hawthorne's tree-lined streets and established landscaping give the area a mature, settled feel that attracts homeowners looking for value and stability in a conveniently located Riverside community. Our pool service team maintains a busy route through Hawthorne, serving homeowners who rely on us for dependable weekly maintenance of their classic Riverside pools.",
    whyNeeds:
      "Hawthorne's pool stock consists largely of mid-century installations that require the specific expertise and consistent attention that professional service provides. Pools built in the 1950s through 1970s typically feature marcite or plaster finishes that have been resurfaced one or more times, older tile lines, and plumbing systems that may include original copper or galvanized components. These older systems demand careful chemical management to prevent the accelerated surface degradation, metal staining, and scale formation that result from imbalanced water chemistry. The established landscaping throughout Hawthorne includes many mature deciduous and evergreen trees that produce a continuous supply of organic debris, with peak accumulation during fall leaf drop and spring bloom seasons. Hawthorne's position in central Riverside places it within the city's urban heat island, where summer temperatures run several degrees warmer than outlying areas, increasing both evaporation rates and chlorine demand. The neighborhood's older homes sometimes have original pool equipment that is approaching or past its expected service life, and our regular inspections help identify failing components before they cause a complete system shutdown. Professional weekly service is the most cost-effective way to protect the long-term condition and value of these classic Hawthorne pools.",
    nearby: [
      "Arlington Heights",
      "Magnolia Center",
      "Victoria",
      "Wood Streets",
      "Casa Blanca",
    ],
  },

  "box-springs": {
    intro:
      "Box Springs is a distinctive Riverside neighborhood nestled against the western slopes of the Box Springs Mountains, offering residents a semi-rural hillside living experience with dramatic views and direct access to miles of hiking and mountain biking trails in the Box Springs Mountain Reserve. Homes in the Box Springs area range from established properties built in the 1980s and 1990s to newer custom homes on larger hillside lots, and many feature pools and outdoor living spaces designed to take full advantage of the panoramic views stretching across the Riverside valley to the distant San Bernardino and San Gabriel mountain ranges. The neighborhood's proximity to both UC Riverside and the growing commercial areas along Pigeon Pass Road provides convenience while the hillside setting delivers a sense of retreat and privacy. Living adjacent to the mountain reserve gives Box Springs a natural, open feel that distinguishes it from Riverside's more urbanized neighborhoods, but it also means properties here are exposed to the wildlife, vegetation, and environmental conditions of the foothill ecosystem. Our pool technicians who service the Box Springs area are experienced with the particular challenges of hillside pool maintenance and the environmental factors unique to this mountain-adjacent community.",
    whyNeeds:
      "Box Springs pools face the most challenging environmental exposure of any neighborhood in Riverside due to their direct adjacency to the undeveloped mountain reserve. Wind sweeping down the mountain slopes carries fine dust, native plant material, ash from seasonal brush fires, and small organic debris directly into pools on exposed hillside lots. The mountain interface also means occasional visits from wildlife that can introduce contaminants or physically damage pool covers and equipment. The hillside positioning of many Box Springs pools creates specific engineering considerations including increased pump head pressure on sloped lots, drainage management during rare but intense rainstorms, and equipment access challenges on tiered properties. Evaporation rates in Box Springs run higher than the Riverside average due to consistent wind exposure and full sun on south and west-facing hillside lots. The foothill microclimate produces wider daily temperature swings than the valley floor, with cooler mornings and hotter afternoons that stress pool surfaces through thermal expansion and contraction cycles. Many Box Springs homes also feature elevated or infinity-edge pools that have unique maintenance requirements for their perimeter overflow systems. Our Box Springs technicians are among our most experienced, equipped to handle the full range of hillside pool challenges this remarkable neighborhood presents.",
    nearby: [
      "Canyon Crest",
      "University District",
      "Alessandro Heights",
      "Hunter Park",
      "Orangecrest",
    ],
  },
};

// ---------------------------------------------------------------------------
// Static Params
// ---------------------------------------------------------------------------

export function generateStaticParams() {
  return siteConfig.neighborhoods.map((name) => ({
    slug: toSlug(name),
  }));
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const name = fromSlug(params.slug);
  if (!name) return {};

  return {
    title: `Pool Cleaning Service in ${name}, Riverside CA | ${siteConfig.brand}`,
    description: `Professional pool cleaning and maintenance in ${name}, Riverside CA. Weekly service, green pool cleanup, equipment repair. Licensed & insured. Call ${siteConfig.phone} for a free quote.`,
    alternates: {
      canonical: `https://${siteConfig.domain}/service-areas/${params.slug}`,
    },
  };
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function NeighborhoodPage({
  params,
}: {
  params: { slug: string };
}) {
  const name = fromSlug(params.slug);
  if (!name) notFound();

  const content = neighborhoodContent[params.slug];
  if (!content) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", href: "/" },
          { name: "Service Areas", href: "/service-areas" },
          { name: name, href: `/service-areas/${params.slug}` },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-pool-900 via-pool-800 to-pool-700 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-white/70">
            <Link href="/service-areas" className="hover:text-white">
              Service Areas
            </Link>
            <span>/</span>
            <span className="text-white">{name}</span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Pool Cleaning Service in {name}, Riverside CA
          </h1>
          <p className="mt-4 flex items-center gap-2 text-lg text-white/80">
            <MapPin className="h-5 w-5" />
            Serving {name} and all surrounding Riverside neighborhoods
          </p>
        </div>
      </section>

      {/* Intro + Form */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Professional Pool Service for {name} Homeowners
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                {content.intro}
              </p>

              {/* Trust signals */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-lg bg-pool-50 p-4 text-center">
                  <p className="text-2xl font-bold text-pool-700">
                    {siteConfig.rating}
                  </p>
                  <p className="text-xs text-gray-600">Star Rating</p>
                </div>
                <div className="rounded-lg bg-pool-50 p-4 text-center">
                  <p className="text-2xl font-bold text-pool-700">
                    {siteConfig.reviewCount}
                  </p>
                  <p className="text-xs text-gray-600">Reviews</p>
                </div>
                <div className="rounded-lg bg-pool-50 p-4 text-center">
                  <p className="text-2xl font-bold text-pool-700">
                    {siteConfig.poolsCleaned}
                  </p>
                  <p className="text-xs text-gray-600">Pools Serviced</p>
                </div>
                <div className="rounded-lg bg-pool-50 p-4 text-center">
                  <p className="text-2xl font-bold text-pool-700">
                    100%
                  </p>
                  <p className="text-xs text-gray-600">Satisfaction Guaranteed</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900">
                Get a Free Quote in {name}
              </h3>
              <LeadForm source={`service-area-${params.slug}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="border-t bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            Pool Services Available in {name}
          </h2>
          <p className="mt-2 text-gray-600">
            Every pool service we offer is available to homeowners in {name}.
            Click a service to learn more about what is included.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-lg border bg-white p-5 shadow-sm transition hover:border-pool-500 hover:shadow-md"
              >
                <h3 className="font-semibold text-gray-900 group-hover:text-pool-700">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {service.shortDesc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-pool-600 group-hover:text-pool-700">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Neighborhood Needs Pro Service */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Why {name} Pools Need Professional Service
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              {content.whyNeeds}
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Weekly skimming, brushing, and vacuuming",
                "Professional water testing and chemical balancing",
                "Filter cleaning and equipment inspection",
                "Green pool rescue and algae treatment",
                "Pump, heater, and automation system repair",
                "Seasonal maintenance adjusted for Riverside climate",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-lg border-l-4 border-pool-500 bg-pool-50 p-5">
              <p className="font-medium text-gray-900">
                Ready to get started? Call us today at{" "}
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="text-pool-700 hover:underline"
                >
                  {siteConfig.phone}
                </a>{" "}
                or fill out the form above for a free, no-obligation pool
                service quote for your {name} home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Neighborhoods */}
      <section className="border-t bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Pool Service in Nearby Riverside Neighborhoods
          </h2>
          <p className="mt-2 text-gray-600">
            We also serve these neighborhoods near {name}:
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {content.nearby.map((neighbor) => (
              <Link
                key={neighbor}
                href={`/service-areas/${toSlug(neighbor)}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200 transition hover:bg-pool-50 hover:text-pool-700 hover:ring-pool-300"
              >
                <MapPin className="h-4 w-4" />
                {neighbor}
              </Link>
            ))}
          </div>

          <p className="mt-6 text-sm text-gray-500">
            <Link
              href="/service-areas"
              className="font-medium text-pool-600 hover:underline"
            >
              View all Riverside service areas
            </Link>
          </p>
        </div>
      </section>

      <CTABanner
        title={`Ready for Crystal Clear Pool Water in ${name}?`}
        subtitle={`Join hundreds of ${name} homeowners who trust ${siteConfig.brand} for weekly pool cleaning and maintenance. Free quotes within 2 hours.`}
      />
    </>
  );
}
