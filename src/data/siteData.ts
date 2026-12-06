export const IMAGES = {
  heroCrane: '/src/assets/images/hero_mobile_crane_lift_1795367969898.jpg',
  capabilitySite: '/src/assets/images/capability_tower_crane_site_1795367969608.jpg',
  equipmentProfile: '/src/assets/images/equipment_crane_side_profile_1795367969095.jpg',
  industrialMachinery: '/src/assets/images/service_industrial_machinery_1795367970524.jpg',
  loadingUnloading: '/src/assets/images/service_loading_unloading_1795367972116.jpg',
  structuralSteel: '/src/assets/images/service_structural_steel_1795367996314.jpg',
  infrastructureBridge: '/src/assets/images/service_infrastructure_bridge_1795367996581.jpg',
  warehouseFactory: '/src/assets/images/service_warehouse_factory_1795367979153.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Meridian Heavy Lifting',
  wordmark: 'MERIDIAN LIFTING',
  tagline: 'Heavy Lifting. Engineered with Precision.',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  email: 'enquiries@meridianlifting.com',
  emailHref: 'mailto:enquiries@meridianlifting.com',
  addressLine1: '420 Industrial Corridor Parkway, Operations Yard B',
  addressLine2: 'Houston, TX 77015 (Sample Business Address — Update on Deployment)',
  hoursWeekday: 'Monday – Friday: 07:00 – 18:00',
  hoursSaturday: 'Saturday: 08:00 – 13:00 (Scheduled Lifting Support)',
  hoursSunday: 'Sunday: Planned Project Dispatch Only',
  mapCoordinates: { lat: 29.7604, lng: -95.218 },
} as const;

export type ServiceLayoutVariant = 'split-dark' | 'editorial-band' | 'asymmetric-left' | 'blueprint-focus';

export interface LiftingService {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  extendedOverview: string;
  technicalMarker: string;
  image: string;
  imageAlt: string;
  layoutVariant: ServiceLayoutVariant;
  applications: string[];
  considerations: { title: string; detail: string }[];
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: LiftingService[] = [
  {
    number: '01',
    slug: 'lifting-heavy-construction-materials',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Construction Materials',
    summary:
      'Support the lifting and positioning of heavy construction materials at building sites and major development projects.',
    description:
      'Coordinated crane rental support for vertical and horizontal movement of precast concrete elements, rebar bundles, curtain wall assemblies, and bulk structural deliveries across active building sites.',
    extendedOverview:
      'Active construction sites depend on dependable vertical logistics to maintain structural schedules. We provide crane rental support tailored to the load geometry, laydown zone access, and reach geometry of commercial, residential, and mixed-use developments.',
    technicalMarker: 'Vertical Hoist & Site Reach',
    image: IMAGES.capabilitySite,
    imageAlt: 'Heavy crane lowering a precast concrete structural panel onto a commercial building foundation',
    layoutVariant: 'split-dark',
    applications: [
      'Hoisting precast concrete panels, beams, and architectural cladding',
      'Elevating palletised masonry, formwork tables, and reinforcing steel cages',
      'Transferring rooftop mechanical units and HVAC plant onto upper slabs',
      'Coordinating timed material lifts directly from incoming delivery vehicles',
    ],
    considerations: [
      {
        title: 'Ground Bearing & Outrigger Footprint',
        detail: 'Assessing site slab conditions, underground utilities, and load-spreading mat space prior to crane setup.',
      },
      {
        title: 'Working Radius & Boom Clearance',
        detail: 'Reviewing building elevation, adjacent structures, and overhead lines along the planned swing path.',
      },
      {
        title: 'Delivery Sequencing',
        detail: 'Aligning crane availability with supplier arrival windows to minimise street staging and site congestion.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'loading-and-unloading-equipment', 'supporting-infrastructure-projects'],
    faqs: [
      {
        q: 'What details help assess a construction material lift?',
        a: 'Approximate load weights, dimensions, pick-up and placement elevations, and distance from the crane setup area to the landing zone.',
      },
      {
        q: 'Can crane rental be scheduled around multi-stage site deliveries?',
        a: 'Yes. We discuss delivery timing and site access requirements upfront so lifting support aligns with your construction schedule.',
      },
    ],
  },
  {
    number: '02',
    slug: 'moving-industrial-machinery',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery',
    summary:
      'Crane rental and lifting assistance for moving heavy machinery within industrial facilities and between project locations.',
    description:
      'Controlled lifting support for transferring heavy production equipment, CNC centres, presses, turbines, and process machinery inside manufacturing facilities or across inter-site transitions.',
    extendedOverview:
      'Industrial machinery frequently carries uneven centres of gravity, sensitive exterior assemblies, and strict clearance envelopes. Our lifting support focuses on careful preparation, balanced rigging geometry, and steady movement across shop floors and yards.',
    technicalMarker: 'Centre-of-Gravity Control',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Heavy crane rigging with spreader bar moving an industrial turbine housing inside a manufacturing facility',
    layoutVariant: 'editorial-band',
    applications: [
      'Moving injection moulding machines, stamping presses, and industrial lathes',
      'Lifting heavy generators, compressors, and chiller plant components',
      'Supporting line reorganisations inside operational manufacturing plants',
      'Coordinating crane picks between indoor bay access points and transport vehicles',
    ],
    considerations: [
      {
        title: 'Overhead & Doorway Clearances',
        detail: 'Evaluating roof trusses, bridge cranes, pipework, and bay doors that define boom angle and hook height.',
      },
      {
        title: 'Lifting Points & Load Balance',
        detail: 'Confirming manufacturer-designated lifting lugs, spreader bar needs, and centre-of-gravity documentation.',
      },
      {
        title: 'Facility Operations Coordination',
        detail: 'Planning lift windows around active shifts or scheduled plant shutdowns to reduce operational disruption.',
      },
    ],
    relatedSlugs: ['relocating-heavy-equipment', 'machinery-installation-and-positioning', 'handling-materials-at-factories-and-warehouses'],
    faqs: [
      {
        q: 'Do you support machinery moves inside enclosed industrial buildings?',
        a: 'We evaluate doorway dimensions, floor slab conditions, and overhead height during requirement assessment to determine suitable lifting equipment.',
      },
      {
        q: 'Should manufacturer lifting drawings be shared before the lift?',
        a: 'Yes. Machine weight specifications, lifting point diagrams, and centre-of-gravity notes help ensure appropriate equipment planning.',
      },
    ],
  },
  {
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading',
    summary:
      'Support loading and unloading operations involving heavy equipment, industrial components, and construction materials.',
    description:
      'Structured crane rental assistance for transferring heavy industrial assemblies, vessels, transformers, and oversized freight safely between flatbeds, low-loaders, and staging zones.',
    extendedOverview:
      'Loading and unloading heavy freight requires synchronised coordination between crane setup, haulage trailers, and receiving site teams. We support efficient transfers at ports, staging yards, project sites, and industrial bays.',
    technicalMarker: 'Transport Interface Transfer',
    image: IMAGES.loadingUnloading,
    imageAlt: 'Mobile hydraulic crane lifting a heavy industrial heat exchanger onto a multi-axle transport trailer',
    layoutVariant: 'asymmetric-left',
    applications: [
      'Unloading heavy fabricated vessels, heat exchangers, and modular skids',
      'Loading industrial machinery onto multi-axle low-loaders and flatbed trailers',
      'Transferring oversized crates, steel assemblies, and prefabricated units',
      'Staging incoming project equipment at laydown yards prior to installation',
    ],
    considerations: [
      {
        title: 'Trailer Approach & Turning Space',
        detail: 'Ensuring haulage vehicles can position cleanly within the optimal lifting radius of the crane.',
      },
      {
        title: 'Sling & Spreader Configuration',
        detail: 'Selecting lifting geometry that protects equipment casings, pipe nozzles, and painted surfaces during transfer.',
      },
      {
        title: 'Arrival Window Coordination',
        detail: 'Aligning crane arrival with confirmed transport schedules to keep yard turnaround smooth and predictable.',
      },
    ],
    relatedSlugs: ['lifting-heavy-construction-materials', 'relocating-heavy-equipment', 'handling-materials-at-factories-and-warehouses'],
    faqs: [
      {
        q: 'Can you assist with one-off heavy equipment deliveries?',
        a: 'Yes. We support single-day and multi-day loading and unloading requirements based on your transport and site schedule.',
      },
      {
        q: 'What information is required for an unloading quote?',
        a: 'Equipment weight, overall dimensions, trailer type, exact unloading site address, and whether the load goes to ground level or an elevated pad.',
      },
    ],
  },
  {
    number: '04',
    slug: 'installing-structural-components',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Components',
    summary:
      'Lifting and positioning assistance for structural steel, large components, and other construction elements.',
    description:
      'Precision crane support for hoisting and holding structural steel girders, roof trusses, columns, precast stair cores, and heavy architectural elements during erection.',
    extendedOverview:
      'Structural installation demands smooth hoist control and sustained positioning stability while ironworkers and structural crews complete bolted or welded connections. We coordinate crane placement and lifting sequence around your erection plan.',
    technicalMarker: 'Elevated Structural Alignment',
    image: IMAGES.structuralSteel,
    imageAlt: 'Heavy structural steel I-beam suspended from crane rigging being guided into a building steel framework',
    layoutVariant: 'blueprint-focus',
    applications: [
      'Hoisting primary structural steel columns, girders, and portal frames',
      'Positioning long-span roof trusses, mezzanine decks, and canopy assemblies',
      'Placing precast structural wall units, bridge decks, and stair flights',
      'Supporting architectural feature beams and steel facade frames',
    ],
    considerations: [
      {
        title: 'Erection Sequence & Crane Mobility',
        detail: 'Planning crane pad positions so structural bays can be erected progressively without blocking crane exit paths.',
      },
      {
        title: 'Wind & Environmental Exposure',
        detail: 'Accounting for large surface-area structural panels and elevated wind conditions during scheduling.',
      },
      {
        title: 'Signal & Crew Coordination',
        detail: 'Establishing clear communication protocols between crane operators and steel erection personnel.',
      },
    ],
    relatedSlugs: ['lifting-heavy-construction-materials', 'supporting-infrastructure-projects', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can crane support stay positioned while structural connections are bolted?',
        a: 'Yes. Structural erection planning accounts for controlled hold times while certified site crews complete primary fixings.',
      },
      {
        q: 'How early should structural lifting requirements be discussed?',
        a: 'Sharing erection drawings and key component weights as early as possible helps coordinate crane suitability and site setup geometry.',
      },
    ],
  },
  {
    number: '05',
    slug: 'relocating-heavy-equipment',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Heavy Equipment Relocation',
    summary:
      'Lifting and relocation support for industrial equipment and machinery requiring careful handling and positioning.',
    description:
      'End-to-end lifting coordination for decommissioning, extracting, loading, and re-setting heavy industrial equipment across site expansions or plant relocations.',
    extendedOverview:
      'Relocating capital equipment involves tightly sequenced extraction, transfer, and re-installation phases. We work closely with project managers, millwrights, and logistics coordinators to support each lift stage reliably.',
    technicalMarker: 'Multi-Stage Equipment Transfer',
    image: IMAGES.heroCrane,
    imageAlt: 'All-terrain mobile crane hoisting a heavy industrial assembly at twilight for site relocation',
    layoutVariant: 'split-dark',
    applications: [
      'Plant consolidation and full production line equipment moves',
      'Extracting legacy transformers, boilers, and processing vessels',
      'Relocating heavy industrial skids between regional manufacturing sites',
      'Coordinating dual-site lifting at origin and destination facilities',
    ],
    considerations: [
      {
        title: 'Origin & Destination Site Assessment',
        detail: 'Reviewing access constraints, ground conditions, and overhead limits at both the removal and receiving sites.',
      },
      {
        title: 'Disassembly & Lifting Readiness',
        detail: 'Verifying utility disconnects, anchor bolt removal, and load weight verification before crane mobilisation.',
      },
      {
        title: 'Synchronised Transport Timing',
        detail: 'Aligning lifting phases with heavy haulage scheduling to prevent idle standby at either location.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can you coordinate lifting at both the origin and destination sites?',
        a: 'Yes. Share both project locations and timelines in your enquiry so we can review lifting support requirements for each stage.',
      },
      {
        q: 'What if an older machine lacks printed weight documentation?',
        a: 'Let us know during the initial enquiry so our team can discuss how to verify approximate equipment weights and lifting geometry before scheduling.',
      },
    ],
  },
  {
    number: '06',
    slug: 'supporting-infrastructure-projects',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Projects',
    summary:
      'Crane rental support for infrastructure developments, construction activities, and large-scale engineering projects.',
    description:
      'Dependable heavy lifting support for bridges, highway viaducts, rail corridors, utilities, water treatment plants, and civil engineering works requiring disciplined execution.',
    extendedOverview:
      'Civil infrastructure projects demand strict programme adherence, clear site access planning, and reliable crane availability across extended phases. We partner with civil contractors and EPC teams to support major structural and utility lifts.',
    technicalMarker: 'Civil & EPC Scale Execution',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy crawler and mobile cranes hoisting precast bridge box girders along a civil viaduct corridor',
    layoutVariant: 'editorial-band',
    applications: [
      'Bridge girder placement, pier formwork lifting, and culvert installation',
      'Heavy piping, pumping units, and tank placement at utility facilities',
      'Substation transformers, transmission portals, and energy infrastructure',
      'Rail corridor structures, pedestrian overpasses, and transit gantries',
    ],
    considerations: [
      {
        title: 'Corridor Access & Traffic Management',
        detail: 'Coordinating crane mobilisation around road closures, night possession windows, and site haul roads.',
      },
      {
        title: 'Ground Stabilisation & Civil Pads',
        detail: 'Reviewing crane pad engineering requirements near embankments, excavations, or bridge abutments.',
      },
      {
        title: 'Multi-Phase Scheduling',
        detail: 'Aligning crane rental durations with staged civil milestones and inspection hold points.',
      },
    ],
    relatedSlugs: ['installing-structural-components', 'lifting-heavy-construction-materials', 'loading-and-unloading-equipment'],
    faqs: [
      {
        q: 'Can crane rental be arranged for night-shift or weekend possession windows?',
        a: 'Yes. Infrastructure projects frequently operate within restricted traffic or rail windows; share your target hours during project planning.',
      },
      {
        q: 'Do you support long-term infrastructure programmes?',
        a: 'We discuss both short-term milestone lifts and ongoing crane rental arrangements tailored to your project schedule.',
      },
    ],
  },
  {
    number: '07',
    slug: 'handling-materials-at-factories-and-warehouses',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factories & Warehouses',
    summary:
      'Material handling support for factory operations, warehouses, industrial facilities, and storage environments.',
    description:
      'Practical lifting and material handling solutions tailored for high-bay warehouses, manufacturing yards, and industrial storage centres handling dense or oversized stock.',
    extendedOverview:
      'Industrial facilities and logistics centres regularly encounter heavy coils, oversized crated assemblies, racking components, or plant spares that exceed standard forklift capacity. We provide targeted crane support matched to indoor and yard layouts.',
    technicalMarker: 'Facility & Bay Material Handling',
    image: IMAGES.warehouseFactory,
    imageAlt: 'Compact hydraulic industrial crane handling heavy steel equipment inside a modern high-ceiling warehouse',
    layoutVariant: 'asymmetric-left',
    applications: [
      'Moving heavy steel coils, dies, moulds, and fabricated weldments',
      'Assisting warehouse racking expansions and mezzanine steel installation',
      'Lifting oversized freight into or out of open-top containers and bays',
      'Supporting periodic plant maintenance lifts inside production halls',
    ],
    considerations: [
      {
        title: 'Floor Slab Capacity & Turning Geometry',
        detail: 'Checking industrial concrete floor limits, aisle widths, and pedestrian segregation zones.',
      },
      {
        title: 'Clearance Under Roof Trusses & Lighting',
        detail: 'Planning compact crane profiles and low-headroom rigging where ceiling height is constrained.',
      },
      {
        title: 'Zero-Disruption Workflow',
        detail: 'Coordinating lifting paths around active dispatch docks and adjacent warehouse storage racks.',
      },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'moving-industrial-machinery', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can you assist when loads exceed our warehouse forklift capacity?',
        a: 'Yes. Share the load weight, dimensions, and indoor or yard access details so we can discuss suitable lifting support.',
      },
      {
        q: 'Is site review available for tight warehouse interiors?',
        a: 'Where spatial constraints exist, reviewing access dimensions, photographs, and site layout helps determine the most practical approach.',
      },
    ],
  },
  {
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Installation',
    summary:
      'Lifting and positioning assistance for machinery installation, equipment placement, and industrial setup requirements.',
    description:
      'Fine-control crane support for setting heavy industrial equipment onto anchor bolts, foundation plinths, elevated platforms, and integrated production lines.',
    extendedOverview:
      'Final machinery placement is where millimetres matter. From lifting new production hardware directly off transport to carefully lowering units over foundation studs, we focus on controlled descent, clear signalling, and disciplined coordination with commissioning teams.',
    technicalMarker: 'Precision Foundation Placement',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Precision rigging lowering a heavy industrial machine housing directly onto concrete foundation anchor bolts',
    layoutVariant: 'blueprint-focus',
    applications: [
      'Setting heavy presses, extruders, and fabrication lines onto concrete plinths',
      'Lowering chillers, boilers, and air handling units onto rooftop steel frames',
      'Positioning silos, storage vessels, and process skids onto anchor rings',
      'Supporting OEM commissioning engineers during new facility fit-outs',
    ],
    considerations: [
      {
        title: 'Anchor Bolt & Plinth Alignment',
        detail: 'Ensuring smooth micro-hoist lowering speed and clear sightlines for ground alignment personnel.',
      },
      {
        title: 'Pre-Lift Foundation Readiness',
        detail: 'Confirming grout pockets, steel shims, and access clearances are complete before lifting begins.',
      },
      {
        title: 'OEM Team Coordination',
        detail: 'Synchronising crane availability with equipment manufacturers and mechanical installation contractors.',
      },
    ],
    relatedSlugs: ['moving-industrial-machinery', 'relocating-heavy-equipment', 'installing-structural-components'],
    faqs: [
      {
        q: 'Can crane operations be coordinated directly with our OEM installation engineers?',
        a: 'Yes. Clear pre-lift communication between project leads, installation engineers, and lifting teams is central to accurate placement.',
      },
      {
        q: 'What should we prepare before machinery positioning day?',
        a: 'Verified foundation readiness, clear crane access pads, equipment weight data, and designated lifting points from the machine manufacturer.',
      },
    ],
  },
];

export interface EquipmentHotspot {
  id: string;
  label: string;
  code: string;
  x: number; // percentage
  y: number; // percentage
  headline: string;
  summary: string;
  considerations: string[];
}

export const EQUIPMENT_HOTSPOTS: EquipmentHotspot[] = [
  {
    id: 'lifting-equipment',
    label: 'Lifting Equipment',
    code: 'PT-01',
    x: 16,
    y: 62,
    headline: 'Counterweight & Crane Platform Selection',
    summary:
      'Every lifting requirement starts with matching the crane configuration and counterweight balance to the actual load weight, working radius, and site layout rather than guessing.',
    considerations: [
      'Matched to verified project load weights and lift radii',
      'Assessed against available counterweight setup space',
      'Specific equipment details confirmed during quotation',
    ],
  },
  {
    id: 'crane-boom',
    label: 'Crane Boom',
    code: 'PT-02',
    x: 56,
    y: 35,
    headline: 'Boom Geometry, Reach & Elevation',
    summary:
      'Boom length, angle, and extension configuration govern how cleanly a load clears existing structures, parapet walls, or industrial roof lines during hoist and slew.',
    considerations: [
      'Evaluated for horizontal reach and target hook height',
      'Checked for overhead clearance and swing path obstacles',
      'Configured around site geometry and lift angle',
    ],
  },
  {
    id: 'load-positioning',
    label: 'Load Positioning',
    code: 'PT-03',
    x: 92,
    y: 47,
    headline: 'Hook Block, Rigging & Controlled Placement',
    summary:
      'Controlled hoist descent and appropriate rigging geometry protect high-value machinery and structural elements while guiding loads accurately into landing zones.',
    considerations: [
      'Smooth line control for anchor-bolt and structural alignment',
      'Balanced rigging tailored to load lifting points',
      'Coordinated with ground signalling and receiving crews',
    ],
  },
  {
    id: 'operational-support',
    label: 'Operational Support',
    code: 'PT-04',
    x: 41,
    y: 65,
    headline: 'Coordinated Operation & Communication',
    summary:
      'Dependable lifting relies on clear communication between project managers, crane operators, and site personnel from pre-lift briefing through final load set-down.',
    considerations: [
      'Structured pre-lift discussion of objectives and sequence',
      'Single point of coordination for scheduling and changes',
      'Aligned with active site rules and project milestones',
    ],
  },
  {
    id: 'site-requirements',
    label: 'Site Requirements',
    code: 'PT-05',
    x: 57,
    y: 83,
    headline: 'Outriggers, Ground Conditions & Access',
    summary:
      'Stable crane positioning requires reviewing entry routes, turning space, outrigger spread, and load-bearing ground surfaces before equipment arrives on site.',
    considerations: [
      'Assessment of access road width and overhead gates',
      'Review of slab, compacted soil, or utility-corridor bearings',
      'Planned outrigger footprint and staging clearance',
    ],
  },
];

export interface EquipmentCategory {
  id: string;
  code: string;
  name: string;
  summary: string;
  bestFor: string[];
  planningNote: string;
  image: string;
  imageAlt: string;
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-hydraulic-cranes',
    code: 'CAT-01',
    name: 'Mobile Hydraulic Crane Support',
    summary:
      'Versatile road-going crane solutions designed for rapid mobilisation across commercial construction sites, industrial yards, and multi-stop loading operations.',
    bestFor: [
      'General construction material hoisting',
      'Loading and unloading heavy machinery',
      'Commercial rooftop plant and structural placement',
    ],
    planningNote:
      'Exact equipment availability, boom reach, and load charts are matched to your project specifics upon enquiry.',
    image: IMAGES.equipmentProfile,
    imageAlt: 'Hydraulic mobile crane positioned on outriggers in an industrial yard',
  },
  {
    id: 'heavy-site-crawler-cranes',
    code: 'CAT-02',
    name: 'Heavy Structural & Civil Lifting Support',
    summary:
      'High-stability lifting configurations suited to sustained infrastructure works, major structural steel erection, and complex civil engineering corridors.',
    bestFor: [
      'Bridge viaducts and precast civil girders',
      'Extended structural steel erection programmes',
      'Heavy foundation and industrial plant construction',
    ],
    planningNote:
      'Site ground-bearing reviews and mobilisation logistics are discussed in detail during requirement assessment.',
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy cranes operating along a major civil bridge construction corridor',
  },
  {
    id: 'compact-industrial-lifting',
    code: 'CAT-03',
    name: 'Compact & Indoor Industrial Lifting',
    summary:
      'Space-conscious crane support suited to factory bays, warehouse floors, and constrained industrial environments with restricted headroom or narrow aisles.',
    bestFor: [
      'Factory floor machinery positioning',
      'Warehouse heavy material handling',
      'Tight-access industrial facility upgrades',
    ],
    planningNote:
      'Doorway clearances, floor slab capacity, and overhead truss height are reviewed prior to confirming setup.',
    image: IMAGES.warehouseFactory,
    imageAlt: 'Compact hydraulic lifting crane positioned inside a high-bay warehouse',
  },
  {
    id: 'rigging-spreader-support',
    code: 'CAT-04',
    name: 'Rigging, Spreader & Load Handling Coordination',
    summary:
      'Structured lift preparation covering rigging geometry, load balance considerations, and safe transfer interfaces between haulage trailers and project foundations.',
    bestFor: [
      'Asymmetrical industrial machinery moves',
      'Sensitive equipment requiring spreader beam clearance',
      'Multi-stage equipment relocations',
    ],
    planningNote:
      'Verified equipment specifications and lifting arrangements are confirmed exclusively against your submitted load data.',
    image: IMAGES.loadingUnloading,
    imageAlt: 'Spreader bar and wire rope rigging lifting an industrial pressure vessel',
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  typicalLifts: string[];
  image: string;
  imageAlt: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-building',
    number: '01',
    title: 'Construction & Building',
    shortTitle: 'Construction',
    headline: 'Keeping vertical build programmes on schedule.',
    description:
      'Supporting main contractors, builders, and structural subcontractors with scheduled crane rental for precast panels, steelwork, formwork, and rooftop building services.',
    typicalLifts: [
      'Structural steel and precast concrete components',
      'Curtain wall modules and facade materials',
      'Mechanical chillers and rooftop HVAC plant',
    ],
    image: IMAGES.capabilitySite,
    imageAlt: 'Construction site heavy lifting of concrete structural wall panels',
  },
  {
    id: 'infrastructure-development',
    number: '02',
    title: 'Infrastructure Development',
    shortTitle: 'Infrastructure',
    headline: 'Heavy lifting across civil corridors and public works.',
    description:
      'Supporting highway viaducts, bridges, utility installations, energy substations, and transport infrastructure developments with disciplined planning and execution.',
    typicalLifts: [
      'Bridge beams, box girders, and culvert sections',
      'Water treatment vessels and utility pipework',
      'Rail and transport gantry assemblies',
    ],
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Heavy cranes hoisting precast bridge sections during twilight civil works',
  },
  {
    id: 'manufacturing-industrial',
    number: '03',
    title: 'Manufacturing & Industrial Facilities',
    shortTitle: 'Manufacturing',
    headline: 'Controlled machinery lifts for active production environments.',
    description:
      'Assisting plant managers and facility engineers with line installations, press upgrades, maintenance changeouts, and heavy machinery relocation.',
    typicalLifts: [
      'Production presses, CNC centres, and turbines',
      'Process vessels, silos, and heat exchangers',
      'Plant shutdown and maintenance component lifts',
    ],
    image: IMAGES.industrialMachinery,
    imageAlt: 'Industrial turbine housing being positioned onto foundation anchor bolts inside a plant',
  },
  {
    id: 'warehousing-logistics',
    number: '04',
    title: 'Warehousing & Logistics',
    shortTitle: 'Warehousing',
    headline: 'Handling oversized freight beyond standard forklift reach.',
    description:
      'Supporting logistics hubs, staging yards, and high-bay warehouses with heavy cargo loading, unloading, container transfers, and internal equipment placement.',
    typicalLifts: [
      'Heavy crated machinery and industrial spares',
      'Flatbed and low-loader freight transfers',
      'Mezzanine structural steel and storage systems',
    ],
    image: IMAGES.warehouseFactory,
    imageAlt: 'Compact crane positioning heavy machinery inside an industrial warehouse',
  },
  {
    id: 'engineering-epc',
    number: '05',
    title: 'Engineering & EPC Projects',
    shortTitle: 'Engineering & EPC',
    headline: 'Methodical lifting support for complex engineering scopes.',
    description:
      'Collaborating with EPC contractors and project engineers on multi-phase industrial installations where access geometry, load control, and clear scheduling are paramount.',
    typicalLifts: [
      'Modular process skids and pipe racks',
      'Heavy fabrication yard load-outs',
      'Coordinated multi-stage plant assembly lifts',
    ],
    image: IMAGES.structuralSteel,
    imageAlt: 'Structural steel beams hoisted into position for an engineering facility',
  },
  {
    id: 'heavy-machinery-operations',
    number: '06',
    title: 'Heavy Machinery Operations',
    shortTitle: 'Heavy Machinery',
    headline: 'Dependable handling for equipment manufacturers and operators.',
    description:
      'Partnering with OEMs, machinery dealers, and industrial operators to load, transport-interface, relocate, and commission heavy mechanical equipment.',
    typicalLifts: [
      'Factory dispatch and site unloading of new machinery',
      'Inter-facility relocation of capital equipment',
      'Precision foundation setting during commissioning',
    ],
    image: IMAGES.loadingUnloading,
    imageAlt: 'Mobile crane loading heavy industrial machinery onto a flatbed trailer',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understand the Requirement',
    shortTitle: 'Requirement',
    description:
      'Collect project details, lifting objectives, location, approximate load characteristics, and site conditions.',
    deliverables: [
      'Lifting scope and material or machinery overview',
      'Project site location and target dates',
      'Initial review of site photos or drawings if available',
    ],
  },
  {
    number: '02',
    title: 'Assess the Site and Equipment Needs',
    shortTitle: 'Assessment',
    description:
      'Review the lifting requirements, access routes, working reach, ground considerations, and operational factors.',
    deliverables: [
      'Evaluation of reach, elevation, and clearance limits',
      'Review of outrigger setup space and approach paths',
      'Clarification of any site-specific operational constraints',
    ],
  },
  {
    number: '03',
    title: 'Plan the Lifting Support',
    shortTitle: 'Planning',
    description:
      'Discuss equipment suitability, scheduling, site access, rigging coordination, and communication protocols.',
    deliverables: [
      'Confirmed equipment support approach and scope',
      'Agreed mobilisation window and site coordination points',
      'Transparent quotation aligned with project requirements',
    ],
  },
  {
    number: '04',
    title: 'Execute the Project',
    shortTitle: 'Execution',
    description:
      'Provide the agreed crane rental and lifting support according to the confirmed project arrangement and site briefing.',
    deliverables: [
      'Scheduled equipment arrival and setup verification',
      'Pre-lift briefing with designated site representatives',
      'Disciplined lifting execution through final load placement',
    ],
  },
];

export interface ProjectSample {
  slug: string;
  category: string;
  title: string;
  sampleNotice: string;
  summary: string;
  challenge: string;
  approach: string;
  keyConsiderations: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES = [
  'All Categories',
  'Construction Material Lifting',
  'Industrial Machinery Movement',
  'Equipment Loading and Unloading',
  'Structural Component Installation',
  'Factory Machinery Positioning',
  'Infrastructure Project Support',
] as const;

export const PROJECT_SAMPLES: ProjectSample[] = [
  {
    slug: 'structural-steel-girder-erection-sample',
    category: 'Structural Component Installation',
    title: 'Commercial Structural Girder Positioning',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout demonstrating how multi-bay structural steel hoisting and elevated positioning projects are documented.',
    challenge:
      'Urban commercial site with restricted street frontage requiring timed girder lifts over an active steel frame without obstructing adjacent lanes.',
    approach:
      'Coordinated crane setup within designated site pad boundaries, sequenced delivery arrivals, and sustained hoist control while structural crews secured primary connections.',
    keyConsiderations: [
      'Restricted perimeter setup zone and outrigger pad placement',
      'Synchronised steel transport arrival windows',
      'Clear ground-to-deck signalling throughout structural alignment',
    ],
    image: IMAGES.heroCrane,
    imageAlt: 'Sample layout showing all-terrain crane hoisting a large steel girder onto a building frame',
    featured: true,
  },
  {
    slug: 'industrial-turbine-foundation-placement-sample',
    category: 'Factory Machinery Positioning',
    title: 'High-Bay Machinery Foundation Setting',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout illustrating controlled machinery alignment onto concrete foundation anchor bolts inside a manufacturing hall.',
    challenge:
      'Heavy mechanical housing requiring balanced spreader-bar rigging and slow vertical descent under overhead industrial hall trusses.',
    approach:
      'Reviewed overhead clearances, verified lifting points against manufacturer specifications, and executed controlled lowering alongside the client installation engineers.',
    keyConsiderations: [
      'Overhead clearance envelope and bay access width',
      'Balanced multi-point rigging with spreader beam',
      'Coordinated alignment directly over foundation studs',
    ],
    image: IMAGES.industrialMachinery,
    imageAlt: 'Sample layout showing heavy industrial turbine casing being positioned onto foundation bolts',
  },
  {
    slug: 'bridge-viaduct-precast-girder-sample',
    category: 'Infrastructure Project Support',
    title: 'Civil Viaduct Precast Beam Placement',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout illustrating coordinated heavy lifting support for elevated bridge deck sections along a civil corridor.',
    challenge:
      'Large precast infrastructure segments requiring disciplined lifting during scheduled twilight work windows near river embankments.',
    approach:
      'Assessed ground stabilisation zones along the bridge approach, coordinated crane pad staging, and aligned lifting sequences with the civil engineering programme.',
    keyConsiderations: [
      'Prepared crane standing pads adjacent to pier foundations',
      'Scheduled evening corridor access window',
      'Multi-crew coordination with civil site supervisors',
    ],
    image: IMAGES.infrastructureBridge,
    imageAlt: 'Sample layout showing heavy cranes placing precast bridge viaduct segments at dusk',
  },
  {
    slug: 'heat-exchanger-trailer-transfer-sample',
    category: 'Equipment Loading and Unloading',
    title: 'Process Vessel Flatbed Loading & Unloading',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout demonstrating industrial vessel transfer between a multi-axle heavy haul trailer and staging cribbing.',
    challenge:
      'Long cylindrical process equipment with protruding nozzles demanding protective spreader geometry during yard loading.',
    approach:
      'Positioned haulage trailer within optimal working radius and used engineered spreader clearance to maintain vertical sling angles during lift-off.',
    keyConsiderations: [
      'Protective sling geometry around process pipe nozzles',
      'Multi-axle trailer approach and staging alignment',
      'Ground cribbing preparation prior to transfer',
    ],
    image: IMAGES.loadingUnloading,
    imageAlt: 'Sample layout showing mobile crane loading an industrial heat exchanger onto a trailer',
  },
  {
    slug: 'precast-concrete-panel-hoisting-sample',
    category: 'Construction Material Lifting',
    title: 'Precast Concrete Element Hoisting',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout showing vertical handling of heavy precast structural concrete panels on an active building site.',
    challenge:
      'High-density rebar columns and active trades requiring tightly managed swing paths and clear exclusion zones.',
    approach:
      'Established clear laydown sequencing and coordinated directly with site supervisors to place concrete elements smoothly into foundation pockets.',
    keyConsiderations: [
      'Defined exclusion zone around active reinforcement cages',
      'Controlled panel orientation during final placement',
      'Continuous radio communication with rigging personnel',
    ],
    image: IMAGES.capabilitySite,
    imageAlt: 'Sample layout showing crane hoisting a precast structural concrete wall panel',
  },
  {
    slug: 'warehouse-compact-machinery-handling-sample',
    category: 'Industrial Machinery Movement',
    title: 'Indoor Warehouse Machinery Relocation',
    sampleNotice: 'Sample Layout Placeholder — Replace with Verified Project Record',
    summary:
      'Representative layout demonstrating compact hydraulic crane support inside an operational manufacturing and storage bay.',
    challenge:
      'Heavy cast machinery housing located inside a high-bay warehouse requiring movement without disrupting adjacent storage aisles.',
    approach:
      'Deployed compact outrigger footprint setup aligned with warehouse floor lane markings to lift and transfer equipment cleanly onto staging skids.',
    keyConsiderations: [
      'Industrial floor slab bearing verification',
      'Compact outrigger footprint within marked safety lanes',
      'Low-headroom boom operation beneath roof skylights',
    ],
    image: IMAGES.warehouseFactory,
    imageAlt: 'Sample layout showing compact industrial crane handling machinery inside a warehouse',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    description:
      'Every enquiry is approached around your actual load, site constraints, and programme milestones rather than a one-size-fits-all rental dispatch.',
  },
  {
    number: '02',
    title: 'Equipment Requirement Assessment',
    description:
      'We review approximate weights, reach distances, elevations, and site access upfront to discuss practical crane suitability before mobilisation.',
  },
  {
    number: '03',
    title: 'Support for Diverse Industrial Applications',
    description:
      'From active building sites and civil corridors to factory floors and logistics yards, our services cover eight core heavy lifting workflows.',
  },
  {
    number: '04',
    title: 'Construction and Infrastructure Experience',
    description:
      'Structured coordination designed to fit seamlessly alongside main contractors, steel erectors, EPC project managers, and facility teams.',
  },
  {
    number: '05',
    title: 'Clear Project Communication',
    description:
      'Direct, transparent dialogue from initial quotation through site preparation, scheduling, and lift execution — with no vague commitments.',
  },
  {
    number: '06',
    title: 'Enquiry and Scheduling Assistance',
    description:
      'Responsive enquiry review that helps you gather the right technical details quickly and align crane availability with transport or site timelines.',
  },
];

export interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    category: 'Services',
    question: 'What types of crane rental services do you provide?',
    answer:
      'We provide crane rental and lifting support across eight core areas: lifting heavy construction materials, moving industrial machinery, loading and unloading equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling materials at factories and warehouses, and machinery installation and positioning.',
  },
  {
    category: 'Industrial',
    question: 'Can I hire a crane for industrial machinery movement?',
    answer:
      'Yes. We support industrial machinery movement within manufacturing facilities, between factory bays, and across inter-site relocations. During your enquiry, we review machine weights, access dimensions, and overhead clearances to discuss suitable lifting support.',
  },
  {
    category: 'Construction',
    question: 'Do you provide crane support for construction projects?',
    answer:
      'Yes. We assist builders, commercial project managers, and structural contractors with hoisting heavy construction materials, precast elements, structural steel components, and rooftop mechanical plant.',
  },
  {
    category: 'Operations',
    question: 'Can cranes be used for loading and unloading heavy equipment?',
    answer:
      'Yes. We regularly support loading and unloading heavy machinery, industrial components, vessels, and oversized construction materials onto and off flatbed trailers, low-loaders, and staging areas.',
  },
  {
    category: 'Industrial',
    question: 'Do you assist with machinery installation and positioning?',
    answer:
      'Yes. We provide controlled lifting and positioning assistance to help lower machinery onto concrete foundations, plinths, steel frames, and production lines in coordination with your installation or OEM engineering team.',
  },
  {
    category: 'Quoting',
    question: 'What information is required to request a crane rental quote?',
    answer:
      'Helpful details include the service required, what material or machinery is being lifted, approximate weight and dimensions, project site location, target date, and any known access or clearance constraints. Site photographs or layout sketches are also welcome.',
  },
  {
    category: 'Industrial',
    question: 'Can I request crane rental support for factory and warehouse operations?',
    answer:
      'Yes. We support factories, warehouses, and industrial storage facilities with heavy material handling, equipment transfers, and facility upgrades where loads exceed standard forklift capabilities.',
  },
  {
    category: 'Quoting',
    question: 'How do I discuss the lifting requirements for my project?',
    answer:
      'You can submit your project details through our interactive Project Enquiry Planner on this website, call our dispatch desk directly, or email our team with drawings and site photographs for an initial requirement review.',
  },
];

export interface InsightArticle {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  checklist: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'preparing-your-site-before-crane-rental-mobilisation',
    category: 'Crane Rental Guidance',
    readTime: '5 min read',
    title: 'Preparing Your Construction or Industrial Site Before Crane Mobilisation',
    excerpt:
      'Key ground, access, and overhead clearance checks project managers should review before scheduling a mobile crane lift.',
    image: IMAGES.equipmentProfile,
    imageAlt: 'Mobile hydraulic crane fully stabilised on outrigger mats at an industrial yard',
    sections: [
      {
        heading: 'Access Routes and Turning Geometry',
        body: 'Mobile cranes require clear approach widths, firm road surfaces, and adequate turning radii from the main gate to the lift pad. Identifying narrow gates, speed humps, steep ramps, or overhead cables early prevents costly delays on lifting day.',
      },
      {
        heading: 'Ground Conditions and Underground Utilities',
        body: 'Outrigger loads concentrate significant force beneath each stabiliser pad. Project teams should identify buried drainage pipes, inspection chambers, septic tanks, or recently backfilled trenches near the proposed crane standing area.',
      },
      {
        heading: 'Staging the Load Within Optimal Radius',
        body: 'Crane lifting capacity changes significantly as horizontal working radius increases. Positioning delivery trailers or material laydown zones as close as safely practical to the crane centreline simplifies lifting geometry.',
      },
    ],
    checklist: [
      'Confirm gate width, overhead height clearance, and road surface stability',
      'Mark underground utility lines, manholes, and void areas near the lift zone',
      'Verify approximate load weight, dimensions, and designated lifting points',
      'Assign a clear site contact to coordinate delivery arrival and exclusion zones',
    ],
  },
  {
    slug: 'information-needed-for-accurate-crane-rental-quote',
    category: 'Project Planning',
    readTime: '4 min read',
    title: 'What Information Helps You Receive an Accurate Crane Rental Quotation?',
    excerpt:
      'How sharing weight, reach, height, and access photos upfront speeds up equipment selection and prevents lift-day surprises.',
    image: IMAGES.capabilitySite,
    imageAlt: 'Heavy lifting crane hoisting a concrete panel on a building site',
    sections: [
      {
        heading: 'Load Weight and Dimensions',
        body: 'Providing the verified or approximate weight of the heaviest single pick — along with overall length, width, and height — allows lifting teams to evaluate crane suitability and rigging clearance accurately.',
      },
      {
        heading: 'Lift Radius and Final Placement Height',
        body: 'Two numbers matter just as much as load weight: how far horizontally the load must travel from the crane setup position, and how high it must clear parapet walls, steelwork, or roof edges.',
      },
      {
        heading: 'Site Photographs Make Assessment Faster',
        body: 'A few clear smartphone photographs showing the crane setup space, approach driveway, overhead surroundings, and final landing area often answer questions that text descriptions alone cannot convey.',
      },
    ],
    checklist: [
      'Heaviest item weight and rough outer dimensions',
      'Distance from crane pad to pick-up point and set-down point',
      'Maximum height clearance required over structures or walls',
      'Target project date and any restricted working hours',
    ],
  },
  {
    slug: 'planning-industrial-machinery-relocation-minimal-downtime',
    category: 'Machinery Movement',
    readTime: '6 min read',
    title: 'Coordinating Industrial Machinery Relocation With Minimal Plant Downtime',
    excerpt:
      'Practical staging considerations when lifting heavy production presses, CNC machinery, and process equipment inside working factories.',
    image: IMAGES.industrialMachinery,
    imageAlt: 'Heavy industrial machinery suspended from a steel spreader beam inside a plant',
    sections: [
      {
        heading: 'Decommissioning Readiness Ahead of Lift Day',
        body: 'Before lifting equipment arrives, mechanical, electrical, pneumatic, and hydraulic services should be isolated, drained, and tagged out. Anchor bolts must be cleared and surrounding floor guardrails removed along the travel path.',
      },
      {
        heading: 'Understanding Centre of Gravity and Lifting Points',
        body: 'Industrial equipment rarely distributes weight symmetrically. Sharing OEM rigging diagrams helps determine whether adjustable slings or a spreader bar are required to keep the machine level during hoisting and placement.',
      },
      {
        heading: 'Synchronising Origin, Transport, and Destination',
        body: 'When equipment relocates between two facilities, aligning crane availability with low-loader transit schedules and receiving foundation readiness ensures the machine moves smoothly from extraction to final bolting.',
      },
    ],
    checklist: [
      'Confirm utility disconnects and anchor bolt removal prior to crane arrival',
      'Locate OEM weight plate and designated lifting lugs',
      'Measure bay door width, height, and internal overhead truss clearance',
      'Verify receiving plinth readiness and OEM engineer attendance',
    ],
  },
  {
    slug: 'structural-steel-erection-lifting-coordination',
    category: 'Construction & Infrastructure',
    readTime: '5 min read',
    title: 'Sequencing Crane Support for Structural Steel and Precast Component Installation',
    excerpt:
      'Aligning laydown zones, crane positions, and delivery windows so structural crews maintain steady erection momentum.',
    image: IMAGES.structuralSteel,
    imageAlt: 'Structural steel I-beam suspended by crane rigging during multi-story erection',
    sections: [
      {
        heading: 'Planning the Crane Retreat Path',
        body: 'When erecting multi-bay steel frames or precast enclosures, crane placement should be sequenced from the farthest bay back toward the site exit so the crane never builds itself into a corner.',
      },
      {
        heading: 'Direct-from-Trailer vs. Site Laydown',
        body: 'Tight urban sites often hoist girders directly off incoming flatbed trailers, while larger industrial plots allow pre-sorting steel on timber dunnage. Confirming the method early helps determine required crane time.',
      },
      {
        heading: 'Environmental and Wind Awareness',
        body: 'Large structural panels and long-span trusses catch wind quickly at elevation. Building realistic weather awareness and clear communication signals into the erection plan keeps structural work controlled.',
      },
    ],
    checklist: [
      'Sequence structural bays to preserve crane access and exit routes',
      'Coordinate delivery order to match exact erection sequence',
      'Confirm rigging points and tag-line control for long beams',
      'Review site wind exposure for elevated structural elements',
    ],
  },
];
