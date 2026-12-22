// ============================================================================
// FENIX SOLUTIONS — Flagship 3D Scroll Choreography, Live Product Worlds & Demos
// ============================================================================

const CONTACT = {
  brand: 'Fenix Solutions',
  phoneRaw: '18624405126',
  email: 'hello@fenixsolutions.app',
};

// 4 Live Retina Product Worlds inside the 3D MacBook Pro + iPhone 16 Pro (Top High-Ticket US & Latam Verticals)
const PRODUCT_WORLDS = [
  {
    url: 'builders.fenixsolutions.app / estimates-pro',
    brandCode: 'AB',
    brandName: { en: 'APEX BUILDERS', es: 'APEX BUILDERS' },
    nav: {
      en: ['Estimates', 'Signed Jobs', 'Deposits', 'Before/After', 'Invoices'],
      es: ['Cotizaciones', 'Obras Activas', 'Iniciales', 'Antes/Después', 'Facturas'],
    },
    kpis: {
      en: [
        { l: 'OPEN ESTIMATES', v: '$184K', d: '+28%' },
        { l: 'SIGNED THIS WK', v: '$41.3K', d: '3 Jobs' },
        { l: 'DEPOSIT RATE', v: '100%', d: 'Stripe' },
      ],
      es: [
        { l: 'COTIZADO MES', v: '$184K', d: '+28%' },
        { l: 'CERRADO SEM.', v: '$41.3K', d: '3 Obras' },
        { l: 'COBROS INICIAL', v: '100%', d: 'Stripe' },
      ],
    },
    chartLabel: { en: 'MONTHLY SIGNED PROJECTS & DEPOSITS', es: 'PROYECTOS FIRMADOS Y COBROS MENSUALES' },
    chartPath: 'M0 68 C45 62, 82 48, 128 44 C178 40, 218 22, 268 20 C315 18, 355 10, 400 5',
    rows: {
      en: [
        { t: 'Full Kitchen Remodel · Commercial Grade', s: 'PDF Estimate Signed on iPhone · 30% Deposit Paid', p: '$24,500 Won', cls: 'ok' },
        { t: 'Architectural Roof Replacement · 3,200 sq ft', s: 'Online Estimator Lead · Inspection Booked', p: '$16,800 Paid', cls: 'ok' },
        { t: 'Office & Commercial Cleaning Contract', s: 'Recurring Monthly Plan · Auto-Billing Active', p: '$4,200 / mo', cls: 'hot' },
      ],
      es: [
        { t: 'Remodelación Completa de Cocina', s: 'Contrato PDF Firmado en iPhone · 30% Inicial Pagado', p: '$24,500 Ganado', cls: 'ok' },
        { t: 'Reemplazo de Techo (Roofing) · 3,200 sq ft', s: 'Lead desde Cotizador Online · Inspección Agendada', p: '$16,800 Pagado', cls: 'ok' },
        { t: 'Contrato Comercial de Limpieza Mensual', s: 'Plan Recurrente · Cobro Automático Activo', p: '$4,200 / mes', cls: 'hot' },
      ],
    },
    phone: {
      eyebrow: { en: 'MOBILE ESTIMATE & E-SIGN', es: 'COTIZADOR Y FIRMA MÓVIL' },
      title: { en: 'Approve & Sign.', es: 'Aprueba y Firma.' },
      cardTitle: { en: 'Kitchen Remodel · $24,500', es: 'Remodelación · $24,500' },
      cardSub: { en: '30% deposit ($7,350) locks start date', es: '30% inicial ($7,350) bloquea fecha' },
      slots: ['PDF Scope', 'Warranty', 'Sign Now', 'Apple Pay'],
      selSlot: 2,
      cta: { en: 'Signed & Deposit Paid ✓', es: 'Firmado e Inicial Pagado ✓' },
    },
    chips: {
      en: { lt: 'Contract Signed · $24.5K', ls: '30% Deposit ($7,350) Paid', rt: 'Instant Online Quote', rs: 'Qualified homeowner in 18 sec' },
      es: { lt: 'Contrato Firmado · $24.5K', ls: 'Inicial 30% ($7,350) Pagado', rt: 'Cotización Online', rs: 'Cliente calificado en 18 seg' },
    },
  },
  {
    url: 'clinic.fenixsolutions.app / medspa-os',
    brandCode: 'LM',
    brandName: { en: 'LUMIÈRE CLINIC', es: 'LUMIÈRE CLINIC' },
    nav: {
      en: ['Patient Schedule', 'Intake Forms', 'Deposits', 'Memberships', 'Reviews'],
      es: ['Agenda Pacientes', 'Formularios', 'Depósitos', 'Membresías', 'Reseñas'],
    },
    kpis: {
      en: [
        { l: 'WEEKLY REVENUE', v: '$18.4K', d: '+22%' },
        { l: 'SHOW-UP RATE', v: '98%', d: 'Locked' },
        { l: '5-STAR REVIEWS', v: '4.9★', d: '+34 mo' },
      ],
      es: [
        { l: 'INGRESOS SEM.', v: '$18.4K', d: '+22%' },
        { l: 'ASISTENCIA', v: '98%', d: 'Segura' },
        { l: 'RESEÑAS GOOGLE', v: '4.9★', d: '+34 mes' },
      ],
    },
    chartLabel: { en: 'BOOKED CONSULTATIONS & VIP PACKAGES', es: 'CONSULTAS AGENDADAS Y PAQUETES VIP' },
    chartPath: 'M0 64 C40 60, 72 42, 118 46 C164 50, 200 22, 250 26 C295 30, 340 10, 400 6',
    rows: {
      en: [
        { t: 'Sofia M. · Cosmetic Veneers Consultation', s: 'Digital Intake Completed · Bilingual SMS Sent', p: '$150 Deposit', cls: 'ok' },
        { t: 'Rachel T. · MedSpa Laser & Sculpt VIP', s: 'Monthly Membership Active · Card on File', p: '$850 Paid', cls: 'ok' },
        { t: 'Carlos D. · Dental Implant Evaluation', s: 'Booked Online 11:20 PM · Reminder Scheduled', p: '$200 Paid', cls: 'hot' },
      ],
      es: [
        { t: 'Sofía M. · Consulta Carillas y Diseño de Sonrisa', s: 'Formulario Digital Listo · SMS Bilingüe Enviado', p: '$150 Depósito', cls: 'ok' },
        { t: 'Rachel T. · Paquete MedSpa Láser VIP', s: 'Membresía Mensual Activa · Cobro Automático', p: '$850 Pagado', cls: 'ok' },
        { t: 'Carlos D. · Evaluación Implantes Dentales', s: 'Agendado 11:20 PM Online · Aviso Programado', p: '$200 Pagado', cls: 'hot' },
      ],
    },
    phone: {
      eyebrow: { en: 'PATIENT BOOKING APP', es: 'CITAS CLÍNICA Y MEDSPA' },
      title: { en: 'Book Consultation', es: 'Agenda tu Consulta' },
      cardTitle: { en: 'VIP Aesthetic Consult · $150', es: 'Consulta VIP Estética · $150' },
      cardSub: { en: 'Applied toward treatment · EN / ES', es: 'Abonable al tratamiento · EN / ES' },
      slots: ['10:30 AM', '2:00 PM', '3:30 PM', '5:00 PM'],
      selSlot: 1,
      cta: { en: 'Confirmed · Apple Pay ✓', es: 'Confirmada · Apple Pay ✓' },
    },
    chips: {
      en: { lt: 'New Patient · $150 Deposit', ls: 'Intake Form Completed on Mobile', rt: 'Auto SMS Reminder', rs: '98% appointment show-up rate' },
      es: { lt: 'Paciente Nuevo · $150', ls: 'Formulario Lleno desde el Celular', rt: 'Recordatorio SMS', rs: '98% asistencia garantizada' },
    },
  },
  {
    url: 'motors.fenixsolutions.app / inventory',
    brandCode: 'CM',
    brandName: { en: 'CROWN MOTORS', es: 'CROWN MOTORS' },
    nav: {
      en: ['Inventory (42)', 'Hot Leads', 'Financing', 'Test Drives', 'WhatsApp'],
      es: ['Inventario (42)', 'Leads Hot', 'Cuotas', 'Pruebas', 'WhatsApp'],
    },
    kpis: {
      en: [
        { l: 'ACTIVE INVENTORY', v: '42', d: 'Live' },
        { l: 'BUYER LEADS / WK', v: '68', d: '+34%' },
        { l: 'AVG REPLY TIME', v: '12s', d: 'AI' },
      ],
      es: [
        { l: 'CARROS EN LOTE', v: '42', d: 'En vivo' },
        { l: 'LEADS / SEMANA', v: '68', d: '+34%' },
        { l: 'RESPUESTA', v: '12s', d: 'IA' },
      ],
    },
    chartLabel: { en: 'SHOWROOM APPOINTMENTS & PRE-QUALIFICATIONS', es: 'CITAS EN DEALER Y PRE-CALIFICACIONES' },
    chartPath: 'M0 68 C55 58, 90 50, 145 36 C195 24, 240 34, 295 18 C340 8, 370 12, 400 5',
    rows: {
      en: [
        { t: '2024 BMW M340i xDrive · 11,400 mi', s: '$48,900 · Est. $689/mo · VIN Verified', p: 'Test Drive 4PM', cls: 'hot' },
        { t: '2023 Mercedes-Benz GLE 450 AMG', s: '$56,400 · Est. $792/mo · Financing Pre-Approved', p: 'Available', cls: 'ok' },
        { t: '2024 Porsche Macan S · Clean Carfax', s: '$69,800 · Est. $945/mo · 4 Inquiries Today', p: 'Hot Unit', cls: 'hot' },
      ],
      es: [
        { t: '2024 BMW M340i xDrive · 11,400 mi', s: '$48,900 · Cuota $689/mes · VIN Verificado', p: 'Cita 4PM', cls: 'hot' },
        { t: '2023 Mercedes-Benz GLE 450 AMG', s: '$56,400 · Cuota $792/mes · Pre-Aprobado', p: 'Disponible', cls: 'ok' },
        { t: '2024 Porsche Macan S · Carfax Limpio', s: '$69,800 · Cuota $945/mes · 4 Interesados', p: 'Unidad Hot', cls: 'hot' },
      ],
    },
    phone: {
      eyebrow: { en: 'INSTANT FINANCING', es: 'CALCULADORA DE CUOTA' },
      title: { en: '2024 BMW M340i', es: '2024 BMW M340i' },
      cardTitle: { en: '$689 / mo estimated', es: '$689 / mes estimado' },
      cardSub: { en: '$6,000 down · 60 mo · 11.4k miles', es: '$6,000 inicial · 60 meses · 11.4k mi' },
      slots: ['60 Mo', '72 Mo', 'Trade-In', 'Carfax'],
      selSlot: 0,
      cta: { en: 'Book Test Drive on WhatsApp ↗', es: 'Agendar Prueba por WhatsApp ↗' },
    },
    chips: {
      en: { lt: 'Pre-Qualified Buyer', ls: 'BMW M340i · $6K Down Ready', rt: 'VIN Sent to WhatsApp', rs: 'Sales rep notified in 1.1s' },
      es: { lt: 'Comprador Pre-Aprobado', ls: 'BMW M340i · $6K Inicial Listo', rt: 'VIN Enviado a WhatsApp', rs: 'Vendedor notificado en 1.1s' },
    },
  },
  {
    url: 'portal.fenixsolutions.app / client-hub',
    brandCode: 'VG',
    brandName: { en: 'VANGUARD FIRM', es: 'VANGUARD FIRM' },
    nav: {
      en: ['Client Portal', 'Uploaded Docs', 'Consultations', 'Retainers', 'AI Intake'],
      es: ['Portal Clientes', 'Documentos', 'Consultas', 'Contratos', 'IA 24/7'],
    },
    kpis: {
      en: [
        { l: 'ACTIVE RETAINERS', v: '$128.4K', d: '+24%' },
        { l: 'DOCS UPLOADED', v: '142', d: 'Secure' },
        { l: 'PAID CONSULTS', v: '19', d: 'This Wk' },
      ],
      es: [
        { l: 'CASOS ACTIVOS', v: '$128.4K', d: '+24%' },
        { l: 'DOCS SUBIDOS', v: '142', d: 'Seguro' },
        { l: 'CONSULTAS PAGAS', v: '19', d: 'Esta Sem' },
      ],
    },
    chartLabel: { en: 'PAID CONSULTATIONS & SIGNED RETAINERS', es: 'CONSULTAS PAGADAS Y CONTRATOS FIRMADOS' },
    chartPath: 'M0 70 C50 66, 92 52, 148 48 C205 44, 245 20, 305 18 C345 16, 375 8, 400 4',
    rows: {
      en: [
        { t: 'Corporate Tax & LLC Advisory · 2026 Filing', s: 'W-2 & Bank Docs Uploaded on Mobile · Paid', p: '$2,400 Paid', cls: 'ok' },
        { t: 'Real Estate Closing & Buyer Portal', s: 'Retainer Signed on iPhone · Milestones Live', p: 'In Escrow', cls: 'ok' },
        { t: 'Immigration / Business Legal Consult', s: 'AI Qualified Bilingual Lead · $250 Consult Paid', p: 'Booked 3PM', cls: 'hot' },
      ],
      es: [
        { t: 'Taxes Corporativos y LLC · Declaración 2026', s: 'Documentos Subidos en Celular · Pagado', p: '$2,400 Pagado', cls: 'ok' },
        { t: 'Portal de Cierre Inmobiliario y Compradores', s: 'Contrato Firmado en iPhone · Etapas en Vivo', p: 'En Cierre', cls: 'ok' },
        { t: 'Consulta Legal de Negocios / Inmigración', s: 'Lead Calificado por IA · Consulta $250 Pagada', p: 'Cita 3PM', cls: 'hot' },
      ],
    },
    phone: {
      eyebrow: { en: '24/7 BILINGUAL AI INTAKE', es: 'IA BILINGÜE 24/7' },
      title: { en: 'Paid Consults 24/7', es: 'Consultas 24/7' },
      isChat: true,
      userMsg: { en: 'Hi! I need help with business taxes & LLC setup. Can I book?', es: '¡Hola! Necesito ayuda con taxes de empresa y LLC. ¿Puedo agendar?' },
      aiMsg: { en: 'Of course! Next slot is tomorrow at 11:00 AM. Lock your consultation & upload docs here in 30 sec.', es: '¡Claro! Mañana a las 11:00 AM hay espacio. Reserva tu consulta y sube tus documentos aquí en 30 seg.' },
      cta: { en: '$250 Consult Paid & Booked ✓', es: 'Consulta $250 Pagada ✓' },
    },
    chips: {
      en: { lt: 'Client Docs Uploaded', ls: 'LLC & Tax Forms Verified · Secure', rt: 'Paid Consult · $250', rs: 'AI booked & collected upfront' },
      es: { lt: 'Documentos Recibidos', ls: 'LLC y Taxes Verificados · Seguro', rt: 'Consulta Pagada · $250', rs: 'IA agendó y cobró por adelantado' },
    },
  },
];

const INDUSTRIES = [
  {
    num: '01',
    name: { en: 'Beauty Salons, MedSpas & Barbershops', es: 'Salones, MedSpas y Barberías' },
    kicker: { en: 'BOOKING · DEPOSITS · LOYALTY', es: 'CITAS · DEPÓSITOS · FIDELIZACIÓN' },
    desc: {
      en: 'Replace messy DMs with a sleek branded booking app where clients choose their barber, stylist, or specialist, lock a card deposit, and get automatic SMS/WhatsApp reminders.',
      es: 'Reemplaza mensajes desordenados por una app propia donde cada cliente elige barbero, estilista o especialista, deja depósito y recibe recordatorios automáticos.',
    },
    prefillService: 'Mobile / Web App',
    prefillNote: { en: 'Salon / MedSpa / Barbershop Booking App & Website', es: 'App de citas y web para Salón / MedSpa / Barbería' },
    deliverables: [
      { t: { en: '24/7 Chair & Specialist Booking', es: 'Agenda 24/7 por Profesional' }, d: { en: 'Real-time open slots per stylist, barber, or nurse', es: 'Horarios en vivo por cada miembro del equipo' } },
      { t: { en: 'No-Show Deposit Protection', es: 'Depósitos Anti-Ausencias' }, d: { en: 'Card deposits + automated SMS/WhatsApp reminders', es: 'Reserva con tarjeta + avisos automáticos' } },
      { t: { en: 'VIP Memberships & Packages', es: 'Membresías y Paquetes VIP' }, d: { en: 'Recurring monthly plans & client rewards', es: 'Planes mensuales y puntos de fidelización' } },
      { t: { en: '5-Star Google Reviews Engine', es: 'Motor de Reseñas Google' }, d: { en: 'Auto-texts happy clients right after checkout', es: 'Pide reseña 5 estrellas tras cada visita' } },
    ],
  },
  {
    num: '02',
    name: { en: 'Contractors, Construction, Roofing & Cleaning', es: 'Contratistas, Construcción, Roofing y Limpieza' },
    kicker: { en: 'ESTIMATES · E-SIGN · INVOICING', es: 'COTIZACIONES · FIRMA · COBROS' },
    desc: {
      en: 'Win higher-ticket residential and commercial jobs with an authority website, instant online estimate calculator, mobile contract signing, and one-click deposit collection.',
      es: 'Cierra trabajos residenciales y comerciales más grandes con una web de autoridad, calculadora de presupuestos, contratos firmables en el celular y cobro rápido.',
    },
    prefillService: 'Custom Tool / CRM',
    prefillNote: { en: 'Contractor / Home Services Website + Estimate & Invoice Tool', es: 'Web + Cotizador y Contratos para Contratista / Servicios' },
    deliverables: [
      { t: { en: 'Instant Online Quote Estimator', es: 'Cotizador Online al Instante' }, d: { en: 'Pre-qualifies serious homeowners & commercial leads', es: 'Filtra clientes reales antes de ir a cotizar' } },
      { t: { en: 'Before & After Project Showcase', es: 'Galería de Proyectos Antes/Después' }, d: { en: 'Builds instant trust when clients check your work', es: 'Proyecta confianza inmediata con tus trabajos' } },
      { t: { en: 'Mobile Estimates & E-Sign', es: 'Presupuestos PDF y Firma Móvil' }, d: { en: 'Clients approve & sign straight from their iPhone', es: 'El cliente aprueba y firma desde su teléfono' } },
      { t: { en: 'Automated Deposit & Billing', es: 'Cobros de Inicial Automáticos' }, d: { en: 'Stripe & card payment links without chasing checks', es: 'Links de pago directo sin perseguir transferencias' } },
    ],
  },
  {
    num: '03',
    name: { en: 'Car Dealerships, Detailing & Auto Shops', es: 'Dealers de Carros, Detailing y Talleres' },
    kicker: { en: 'INVENTORY · FINANCING · LEADS', es: 'INVENTARIO · CUOTAS · VENTAS' },
    desc: {
      en: 'Turn online shoppers into showroom appointments with a fast searchable vehicle inventory site, monthly payment estimator, detailing package checkout, and instant WhatsApp sales alerts.',
      es: 'Convierte curiosos en visitas al dealer o taller con catálogo ultrarrápido de vehículos, calculadora de cuotas, paquetes de detailing y leads directos a WhatsApp.',
    },
    prefillService: 'Website',
    prefillNote: { en: 'Car Dealership / Auto Shop Inventory Website + Sales CRM', es: 'Web de inventario / Auto Shop + CRM de Ventas' },
    deliverables: [
      { t: { en: 'Mobile Inventory Upload', es: 'Catálogo Actualizable en Celular' }, d: { en: 'Filter by make, year, mileage, and price in milliseconds', es: 'Filtros por marca, año, millas y precio al instante' } },
      { t: { en: 'Payment & Trade-In Estimator', es: 'Calculadora de Cuota e Inicial' }, d: { en: 'Pre-qualifies serious buyers before they visit', es: 'Precalifica compradores serios antes de llegar' } },
      { t: { en: '1-Tap Test Drive & Service Lead', es: 'Prueba de Manejo o Cita en 1 Toque' }, d: { en: 'Routes exact vehicle & VIN straight to WhatsApp', es: 'Envía modelo exacto y VIN directo a WhatsApp' } },
      { t: { en: 'Sales & Repair Status CRM', es: 'CRM de Ventas y Seguimiento' }, d: { en: 'Track every buyer & repair update in one place', es: 'Controla cada oferta o vehículo sin perder ventas' } },
    ],
  },
  {
    num: '04',
    name: { en: 'Restaurants, Cafes, Bakeries & Catering', es: 'Restaurantes, Cafés, Panaderías y Catering' },
    kicker: { en: 'QR MENU · 0% FEE ORDERS · CATERING', es: 'MENÚ QR · 0% COMISIÓN · CATERING' },
    desc: {
      en: 'Keep 100% of every order instead of giving away 30% to third-party delivery apps. Launch a fast visual QR menu, pickup ordering with Apple Pay, table bookings, and catering quotes.',
      es: 'Quédate con el 100% de tus ventas sin regalar 30% a apps terceras. Lanza menú QR visual, pedidos para recoger con Apple Pay, reservas y cotizador de catering.',
    },
    prefillService: 'Mobile / Web App',
    prefillNote: { en: 'Restaurant / Cafe QR Menu & Commission-Free Ordering', es: 'Menú QR y pedidos sin comisiones para Restaurante / Café' },
    deliverables: [
      { t: { en: 'Commission-Free Pickup Orders', es: 'Pedidos Directos Sin Comisiones' }, d: { en: 'Apple Pay & card orders straight to your kitchen', es: 'Cobro directo con tarjeta o Apple Pay' } },
      { t: { en: 'Instant Menu & Price Updates', es: 'Edición de Menú al Instante' }, d: { en: 'Change daily specials in seconds from any phone', es: 'Actualiza platos y precios desde tu celular' } },
      { t: { en: 'Table Reservations', es: 'Reservas de Mesa' }, d: { en: 'Clean SMS confirmations for busy weekends', es: 'Confirmación por SMS para noches llenas' } },
      { t: { en: 'Catering & Event Quote Form', es: 'Cotizador de Eventos y Catering' }, d: { en: 'Capture high-ticket group & corporate orders', es: 'Cierra pedidos grandes corporativos y fiestas' } },
    ],
  },
  {
    num: '05',
    name: { en: 'Dental Clinics, Chiropractors & Wellness', es: 'Clínicas Dentales, Quiroprácticos y Salud' },
    kicker: { en: 'PATIENT BOOKING · INTAKE · REMINDERS', es: 'CITAS · FORMULARIOS · RECORDATORIOS' },
    desc: {
      en: 'Give new patients a seamless bilingual experience from first click to front desk: online appointment booking, digital mobile intake forms, and automated recall reminders.',
      es: 'Ofrece a tus pacientes una experiencia moderna y bilingüe desde el primer clic: citas online, formularios digitales desde el celular y recordatorios automáticos.',
    },
    prefillService: 'Mobile / Web App',
    prefillNote: { en: 'Clinic / Dental / Wellness Booking & Patient Portal', es: 'Web + Sistema de Citas y Formularios para Clínica' },
    deliverables: [
      { t: { en: 'New-Patient Online Booking', es: 'Agenda Online de Pacientes' }, d: { en: 'Fill open chair times automatically day and night', es: 'Llena horarios disponibles automáticamente 24/7' } },
      { t: { en: 'Digital Mobile Intake Forms', es: 'Formularios Digitales Móviles' }, d: { en: 'Patients complete info before walking in', es: 'Menos papel y menos espera en recepción' } },
      { t: { en: 'Bilingual EN / ES Experience', es: 'Experiencia Bilingüe EN / ES' }, d: { en: 'Serve English & Spanish speaking patients effortlessly', es: 'Atiende pacientes en inglés y español sin fricción' } },
      { t: { en: 'Automated Follow-Up & Recall', es: 'Recordatorios de Seguimiento' }, d: { en: 'Brings returning patients back automatically', es: 'Trae pacientes de vuelta automáticamente' } },
    ],
  },
  {
    num: '06',
    name: { en: 'Real Estate, Tax, Accounting & Law Firms', es: 'Bienes Raíces, Taxes, Contadores y Abogados' },
    kicker: { en: 'CLIENT PORTALS · DOCS · CONSULTATIONS', es: 'PORTALES · DOCUMENTOS · CONSULTAS' },
    desc: {
      en: 'Stand out as the most organized firm in your market with a private client document upload portal, paid consultation booking, mobile e-signatures, and 24/7 AI lead qualification.',
      es: 'Destaca como la firma más profesional de tu mercado con portal privado de documentos, agenda de consultas pagadas, firma digital e IA que califica clientes 24/7.',
    },
    prefillService: 'Custom Tool / CRM',
    prefillNote: { en: 'Real Estate / Tax / Legal Client Portal & Consultation Site', es: 'Portal de Clientes + Web para Bienes Raíces / Taxes / Legal' },
    deliverables: [
      { t: { en: 'Private Client Document Portal', es: 'Portal Privado de Documentos' }, d: { en: 'Clients upload IDs, tax forms & files securely on mobile', es: 'Clientes suben documentos fácil desde su celular' } },
      { t: { en: 'Paid Consultation Scheduler', es: 'Agenda de Consultas con Pago' }, d: { en: 'Eliminate tire-kickers with upfront booking fees', es: 'Filtra clientes serios cobrando la consulta al agendar' } },
      { t: { en: 'Mobile Retainer & E-Sign', es: 'Contratos y Firma Digital' }, d: { en: 'Sign agreements in seconds from any smartphone', es: 'Firma acuerdos en segundos desde cualquier teléfono' } },
      { t: { en: '24/7 Bilingual AI Concierge', es: 'Asistente IA Bilingüe 24/7' }, d: { en: 'Answers FAQs & routes qualified prospects to your phone', es: 'Responde preguntas y pasa clientes listos a tu celular' } },
    ],
  },
];

const BUSINESS_SYSTEMS = [
  {
    idx: '01',
    type: 'barber',
    badge: { en: 'BARBERSHOPS & SALONS', es: 'BARBERÍAS Y SALONES' },
    title: { en: '10-Second Chair Booking & Deposits', es: 'App de Citas por Barbero y Depósitos' },
    desc: {
      en: 'Tap any barber or stylist above — clients lock their chair, pay an online deposit, and get automatic WhatsApp reminders so no-shows vanish.',
      es: 'Toca un barbero o estilista arriba — tus clientes eligen profesional, dejan depósito online y reciben recordatorio automático por WhatsApp.',
    },
    prefill: 'Mobile / Web App',
  },
  {
    idx: '02',
    type: 'dealer',
    badge: { en: 'CAR DEALERSHIPS & AUTO', es: 'DEALERS DE CARROS' },
    title: { en: 'Live Showroom & Payment Calculator', es: 'Catálogo de Carros y Cuota en Vivo' },
    desc: {
      en: 'Tap 48 / 60 / 72 months above — buyers check real-time inventory, calculate monthly payments on their phone, and send the exact VIN straight to WhatsApp.',
      es: 'Toca 48 / 60 / 72 meses arriba — tus compradores ven el inventario en vivo, calculan su cuota mensual y te mandan el modelo exacto a WhatsApp.',
    },
    prefill: 'Website',
  },
  {
    idx: '03',
    type: 'distributor',
    badge: { en: 'DISTRIBUTORS & WHOLESALE', es: 'DISTRIBUIDORAS Y COMERCIOS' },
    title: { en: 'Live Inventory, Routes & B2B Orders', es: 'Control de Inventario, Rutas y Pedidos' },
    desc: {
      en: 'Built for distributors, wholesalers & multi-store commerce: real-time warehouse stock alerts, client reorder portal, route dispatch, and instant PDF invoices.',
      es: 'Para distribuidoras, mayoristas y comercios: alertas de inventario en tiempo real, portal de pedidos para clientes, control de rutas y facturas PDF al instante.',
    },
    prefill: 'Custom Tool / CRM',
  },
  {
    idx: '04',
    type: 'contractor',
    badge: { en: 'CONTRACTORS & ROOFING', es: 'CONTRATISTAS Y REMODELACIÓN' },
    title: { en: 'Instant Estimate & Mobile E-Sign', es: 'Cotizador Online y Firma en el Celular' },
    desc: {
      en: 'Tap "Sign & Pay" above — homeowners review your scope on their iPhone, sign with their finger, and pay your 30% deposit via Stripe in seconds.',
      es: 'Toca "Firmar" arriba — el cliente revisa tu presupuesto desde su iPhone, firma con el dedo y paga tu 30% de inicial con Stripe al instante.',
    },
    prefill: 'Custom Tool / CRM',
  },
  {
    idx: '05',
    type: 'clinic',
    badge: { en: 'MEDSPAS & CLINICS', es: 'CLÍNICAS Y MEDSPAS' },
    title: { en: 'VIP Consultation & Bilingual Intake', es: 'Agenda VIP y Formularios Bilingües' },
    desc: {
      en: 'Dental offices, MedSpas & wellness centers: 24/7 EN/ES scheduling, upfront consult deposits, paperless mobile intake forms, and 5-star Google review texts.',
      es: 'Dentistas, MedSpas y clínicas: citas 24/7 en inglés y español, cobro de depósito en consulta, formularios sin papel y reseñas 5 estrellas en Google.',
    },
    prefill: 'Mobile / Web App',
  },
  {
    idx: '06',
    type: 'restaurant',
    badge: { en: 'RESTAURANTS & CAFES', es: 'RESTAURANTES Y CAFÉS' },
    title: { en: '0% Commission QR Menu & Apple Pay', es: 'Menú QR y Pedidos Sin Comisiones' },
    desc: {
      en: 'Stop paying 30% to delivery apps. Launch a visual mobile menu, direct pickup checkout with Apple Pay, and a high-ticket event catering quote hub.',
      es: 'Deja de regalar 30% a apps terceras. Lanza tu menú QR visual, pedidos para recoger con Apple Pay y cotizador de eventos y catering.',
    },
    prefill: 'Mobile / Web App',
  },
];

const I18N = {
  en: {
    nav_work: 'Showcase', nav_industries: 'Industries', nav_oss: 'Examples', nav_lab: 'Live Lab', nav_cta: 'Start a Project ↗',
    hero_eyebrow: 'APPS · WEBSITES · CUSTOM SOFTWARE & SAAS',
    h1_line1: 'Software, Apps & SaaS', h1_serif: 'crafted', h1_line2: 'to lead.',
    hero_sub: 'We engineer custom mobile apps, high-converting websites, internal tools, and SaaS platforms — fast, unmistakable, and built 100% around how your business makes money.',
    cta_wa: 'Start on WhatsApp', cta_explore: 'See Live Examples ↓', dir_label: 'Direct Line:', dir_save: 'Save Contact (.vcf)', dir_save_full: '↓ Save Fenix Solutions Contact (.vcf)',
    gh_hint: 'FIXED-SCOPE PRICING · LAUNCH IN 7–14 DAYS · 100% CODE OWNERSHIP', gh_scroll: 'SCROLL TO EXPLORE ↓',
    st_tag: '01 / LIVE PRODUCT ARCHITECTURE', st_t1: 'Real software your clients', st_t2: 'feel instantly.',
    st_sub: 'Switch between live business software ecosystems below — from contractor estimate & contract apps to MedSpa booking, car dealership showrooms, and legal/tax client portals.',
    m_0: '01 · Contractors', m_1: '02 · Clinics & MedSpas', m_2: '03 · Car Dealerships', m_3: '04 · Legal, Tax & Real Estate',
    met_1: 'First live clickable launch', met_2: 'Owned code · zero per-seat traps', met_3: 'Fluid on iPhone, tablet & desktop', met_4: 'Automated leads, booking & AI',
    ind_tag: '03 / FULL DELIVERABLES BY INDUSTRY', ind_t1: 'Tailored systems for', ind_t2: 'every real business.',
    ind_cta: 'QUOTE THIS FOR MY BUSINESS ↗',
    oss_tag: '02 / INTERACTIVE EXAMPLES BY BUSINESS', oss_t1: 'Real tools that save hours and', oss_t2: 'grow your revenue.',
    oss_sub: 'Click inside the live previews below to see what we can build for your exact business — branded 100% to your company, with zero monthly per-employee software fees.',
    oss_build: 'I want something similar',
    lab_tag: '04 / INTERACTIVE LAB', lab_t1: 'Test our engineering', lab_t2: 'live right here.',
    tab_booking: '01 · Booking App', tab_auto: '02 · Ops Console', tab_ai: '03 · AI Concierge',
    d1_tag: 'MOBILE BOOKING PROTOTYPE', d1_title: '10-Second Client Booking', d1_desc: 'Tap a service and time slot right now. Your customers book straight from your website or QR card with automated WhatsApp/SMS reminders and deposit checkout.',
    d2_tag: 'INTERNAL TOOL & CRM PROTOTYPE', d2_title: 'Custom Operations Console', d2_desc: 'Toggle live automations to see how private business software replaces spreadsheets, creates branded PDF quotes, and qualifies leads in seconds.',
    d3_tag: '24/7 AI CONCIERGE PROTOTYPE', d3_title: 'Never Miss a Lead at Midnight', d3_desc: 'Tap any sample customer message below to watch an AI assistant trained on your pricing reply instantly in English or Spanish and pass hot buyers to your phone.',
    demo_want: 'Request a build like this ↗',
    p_s1: 'Signature Session', p_s2: 'VIP Full Package', p_slots: 'AVAILABLE TODAY',
    kpi_hrs: 'HOURS SAVED / WK', kpi_resp: 'RESPONSE TIME',
    wf1_t: 'Instant WhatsApp Lead Qualification', wf1_s: '+6 hrs/wk saved',
    wf2_t: 'One-Click Branded Quotes & Stripe Links', wf2_s: '+5 hrs/wk saved',
    wf3_t: 'No-Show Reminders & Review Requests', wf3_s: '+3 hrs/wk saved',
    chat_welcome: 'Tap any question below to see how an AI assistant handles client inquiries 24/7.',
    cp_1: 'How much for a website?', cp_2: 'Can I book a quick call?', cp_3: '¿Hacen apps a medida?',
    q_tag: '06 / START YOUR PROJECT', cl_1: 'Ready to build something', cl_2: 'unmistakable?',
    cmp_tag: '05 / WHY BUSINESSES SWITCH', cmp_t1: 'Agency-grade software,', cmp_t2: 'without agency bloat.',
    c1_lbl: 'TRADITIONAL AGENCIES', c1_t: 'Slow & Overpriced',
    c1_1: '3–6 months before you see a live build', c1_2: '$15,000–$40,000+ upfront retainers', c1_3: 'Endless meetings with account managers', c1_4: 'Slow change requests & hourly surprises',
    c2_lbl: 'GENERIC TEMPLATES & SAAS', c2_t: 'Cheap Look, Monthly Traps',
    c2_1: 'Looks identical to every local competitor', c2_2: 'Slow Wix / WordPress bloat on mobile', c2_3: 'Recurring per-employee SaaS fees forever', c2_4: "Rigid features that don't fit your workflow",
    c3_lbl: 'FENIX SOLUTIONS', c3_t: 'Flagship Speed & Craft',
    c3_1: 'First live clickable build in 7–14 days', c3_2: 'Clear fixed pricing — zero hidden surprises', c3_3: '100% custom design & owned source code', c3_4: 'Direct WhatsApp & phone access end-to-end',
    q_sub: 'Tell Fenix Solutions what you want to build. Receive a clear scope, realistic timeline, and transparent fixed quote within 24 hours.',
    studio_role: 'CLIENT PARTNERSHIPS & QUOTES',
    qb_need: '01 / WHAT DO YOU NEED?', qb_s1: 'Website', qb_s2: 'Mobile / Web App', qb_s3: 'CRM / Custom Tool', qb_s4: 'AI & Automation', qb_s5: 'SaaS Platform',
    pr_1t: '10-Minute Strategy Call', pr_1d: 'Tell our team your business & goal on WhatsApp — zero tech jargon, transparent quote within 24h.',
    pr_2t: 'Clickable Build in 7–14 Days', pr_2d: 'Test your real app, website, tool, or SaaS live on your own phone while we refine every detail.',
    pr_3t: 'Launch & 100% Ownership', pr_3d: 'We put it live on your domain and hand you full code ownership — zero per-employee SaaS traps.',
    qb_guar: '✓ Fast reply · Clear fixed quote · Zero obligation',
    qb_time: '02 / TIMELINE', qb_t1: 'ASAP (1–2 wks)', qb_t2: 'This Month', qb_t3: 'Exploring Ideas',
    qb_note_lbl: '03 / YOUR BUSINESS OR IDEA (OPTIONAL)', qb_placeholder: 'e.g. Contractor app, salon booking, SaaS...',
    qb_send_wa: 'Get My Quote on WhatsApp', qb_send_sms: 'Send via SMS ↗', qb_send_mail: 'Send via Email ↗',
    md_text: 'SMS', md_call: 'Call', md_save: 'Save',
  },
  es: {
    nav_work: 'Showcase', nav_industries: 'Industrias', nav_oss: 'Ejemplos', nav_lab: 'Lab en Vivo', nav_cta: 'Cotizar Proyecto ↗',
    hero_eyebrow: 'APPS · WEBSITES · SOFTWARE A MEDIDA Y SAAS',
    h1_line1: 'Software, Apps y SaaS', h1_serif: 'hechos', h1_line2: 'para liderar.',
    hero_sub: 'Creamos apps móviles, sitios web de alto impacto, herramientas internas y plataformas SaaS a medida — rápidas, inconfundibles y pensadas 100% para multiplicar tus ventas.',
    cta_wa: 'Cotizar por WhatsApp', cta_explore: 'Ver Ejemplos en Vivo ↓', dir_label: 'Línea Directa:', dir_save: 'Guardar Contacto (.vcf)', dir_save_full: '↓ Guardar contacto de Fenix Solutions (.vcf)',
    gh_hint: 'PRECIO FIJO Y CLARO · LANZAMIENTO EN 7–14 DÍAS · 100% PROPIEDAD DEL CÓDIGO', gh_scroll: 'BAJA PARA EXPLORAR ↓',
    st_tag: '01 / ARQUITECTURA DE PRODUCTO EN VIVO', st_t1: 'Software real que tus clientes', st_t2: 'sienten al instante.',
    st_sub: 'Cambia entre ecosistemas reales aquí abajo — desde cotizadores con firma móvil para contratistas hasta agendas para clínicas y MedSpas, dealers de carros y portales de taxes/abogados.',
    m_0: '01 · Contratistas', m_1: '02 · Clínicas y MedSpas', m_2: '03 · Dealers de Carros', m_3: '04 · Legal, Taxes y Real Estate',
    met_1: 'Primer lanzamiento en vivo', met_2: 'Código propio · sin rentas por usuario', met_3: 'Fluidez en iPhone, tablet y laptop', met_4: 'Leads, citas e IA automatizados',
    ind_tag: '03 / ENTREGABLES POR INDUSTRIA', ind_t1: 'Sistemas a medida para', ind_t2: 'cada negocio real.',
    ind_cta: 'COTIZAR PARA MI NEGOCIO ↗',
    oss_tag: '02 / EJEMPLOS INTERACTIVOS POR NEGOCIO', oss_t1: 'Software real que ahorra horas y', oss_t2: 'multiplica tus ventas.',
    oss_sub: 'Toca dentro de las vistas previas aquí abajo para ver lo que podemos construir para tu negocio — 100% con tu marca y sin rentas caras por cada empleado.',
    oss_build: 'Quiero algo similar',
    lab_tag: '04 / LABORATORIO INTERACTIVO', lab_t1: 'Prueba nuestra ingeniería', lab_t2: 'en vivo aquí mismo.',
    tab_booking: '01 · App Reservas', tab_auto: '02 · Consola Ops', tab_ai: '03 · Asistente IA',
    d1_tag: 'PROTOTIPO DE APP MÓVIL', d1_title: 'Reservas en 10 Segundos', d1_desc: 'Toca un servicio y horario aquí mismo. Tus clientes reservan directo desde tu web o tarjeta QR con recordatorios automáticos y depósito.',
    d2_tag: 'PROTOTIPO DE HERRAMIENTA Y CRM', d2_title: 'Consola de Operaciones Propia', d2_desc: 'Activa o desactiva flujos en vivo para ver cómo un sistema privado reemplaza hojas de Excel, genera cotizaciones PDF y responde leads en segundos.',
    d3_tag: 'PROTOTIPO ASISTENTE IA 24/7', d3_title: 'Nunca Pierdas un Cliente de Madrugada', d3_desc: 'Toca cualquier pregunta de prueba para ver cómo un asistente entrenado con tus precios responde al instante y te deriva clientes listos.',
    demo_want: 'Quiero algo así para mi negocio ↗',
    p_s1: 'Sesión Signature', p_s2: 'Paquete VIP Completo', p_slots: 'DISPONIBLE HOY',
    kpi_hrs: 'HORAS AHORRADAS / SEM', kpi_resp: 'TIEMPO DE RESPUESTA',
    wf1_t: 'Calificación Instantánea por WhatsApp', wf1_s: '+6 hrs/sem ahorradas',
    wf2_t: 'Cotizaciones PDF y Links Stripe en 1 Clic', wf2_s: '+5 hrs/sem ahorradas',
    wf3_t: 'Recordatorios de Cita y Reseñas Google', wf3_s: '+3 hrs/sem ahorradas',
    chat_welcome: 'Toca cualquier pregunta abajo para ver cómo un asistente IA atiende consultas 24/7.',
    cp_1: '¿Cuánto cuesta un sitio web?', cp_2: '¿Podemos agendar una llamada?', cp_3: '¿Hacen apps a medida?',
    q_tag: '06 / INICIAR TU PROYECTO', cl_1: '¿Listo para construir algo', cl_2: 'inconfundible?',
    cmp_tag: '05 / POR QUÉ NOS ELIGEN', cmp_t1: 'Software nivel agencia top,', cmp_t2: 'sin lentitud ni sobreprecios.',
    c1_lbl: 'AGENCIAS TRADICIONALES', c1_t: 'Lentas y Carísimas',
    c1_1: '3 a 6 meses para ver algo funcionando', c1_2: '$15,000–$40,000+ por adelantado', c1_3: 'Reuniones eternas con intermediarios', c1_4: 'Cobros sorpresa por cada cambio mínimo',
    c2_lbl: 'PLANTILLAS Y SAAS GENÉRICOS', c2_t: 'Se Ven Comunes y Atan',
    c2_1: 'Igual que cualquier competidor local', c2_2: 'Sitios lentos de Wix / WordPress en celular', c2_3: 'Rentas mensuales caras por cada empleado', c2_4: 'Funciones rígidas que no encajan en tu negocio',
    c3_lbl: 'FENIX SOLUTIONS', c3_t: 'Velocidad y Nivel Élite',
    c3_1: 'Primera versión viva en 7–14 días', c3_2: 'Precio fijo y claro — cero sorpresas', c3_3: 'Diseño 100% a medida y código tuyo', c3_4: 'Trato directo por WhatsApp y teléfono',
    q_sub: 'Cuéntale al equipo de Fenix Solutions qué quieres construir. Recibe un plan claro, tiempos reales y cotización fija en menos de 24 horas.',
    studio_role: 'ALIANZAS COMERCIALES Y COTIZACIONES',
    qb_need: '01 / ¿QUÉ NECESITAS?', qb_s1: 'Sitio Web', qb_s2: 'App Móvil / Web', qb_s3: 'CRM / Herramienta', qb_s4: 'IA y Automatización', qb_s5: 'Plataforma SaaS',
    pr_1t: 'Charla Estratégica de 10 min', pr_1d: 'Cuéntanos tu negocio o idea por WhatsApp — cero tecnicismos, cotización clara en menos de 24h.',
    pr_2t: 'Versión Viva en 7–14 Días', pr_2d: 'Pruebas tu app, web, herramienta o SaaS real desde tu celular mientras pulimos cada detalle.',
    pr_3t: 'Lanzamiento y 100% Propiedad', pr_3d: 'La dejamos en vivo bajo tu dominio con código propio — sin rentas mensuales por cada empleado.',
    qb_guar: '✓ Respuesta rápida · Precio fijo y claro · Sin compromiso',
    qb_time: '02 / TIEMPO IDEAL', qb_t1: 'Lo antes posible (1–2 sem)', qb_t2: 'Este mes', qb_t3: 'Explorando ideas',
    qb_note_lbl: '03 / TU NEGOCIO O IDEA (OPCIONAL)', qb_placeholder: 'Ej. App barbería, web dealer, CRM, SaaS...',
    qb_send_wa: 'Recibir Cotización por WhatsApp', qb_send_sms: 'Enviar por SMS ↗', qb_send_mail: 'Enviar por Correo ↗',
    md_text: 'SMS', md_call: 'Llamar', md_save: 'Guardar',
  },
};

let currentLang = new URLSearchParams(window.location.search).get('lang') === 'es' ? 'es' : 'en';
let activeWorldIdx = 0;
let userPickedWorld = false;
let openIndIdx = 0;

// ============================================================================
// RENDER 3D LIVE HARDWARE SCREENS (MACBOOK + IPHONE + FLOATING CHIPS)
// ============================================================================
function renderWorld(idx) {
  activeWorldIdx = idx;
  const w = PRODUCT_WORLDS[idx];
  const lang = currentLang;

  document.querySelectorAll('.mode-pill').forEach((p, i) => {
    const isAct = i === idx;
    p.classList.toggle('active', isAct);
    p.setAttribute('aria-selected', String(isAct));
  });

  document.getElementById('macUrl').textContent = w.url;

  const macEl = document.getElementById('macScreen');
  macEl.innerHTML = `
    <div class="ui-dash">
      <aside class="ui-side">
        <div class="ui-brand">
          <span class="ui-badge-sq">${w.brandCode}</span>
          <span>${w.brandName[lang]}</span>
        </div>
        ${w.nav[lang].map((n, i) => `<div class="ui-nav-item ${i === 0 ? 'active' : ''}">${n}</div>`).join('')}
      </aside>
      <div class="ui-main">
        <div class="ui-kpis">
          ${w.kpis[lang].map(k => `
            <div class="ui-kpi">
              <small>${k.l}</small>
              <strong>${k.v}<em>${k.d}</em></strong>
            </div>
          `).join('')}
        </div>
        <div class="ui-chart-box">
          <div class="ui-chart-head"><span>${w.chartLabel[lang]}</span><span>LIVE 24H</span></div>
          <svg class="ui-chart-svg" viewBox="0 0 400 78" preserveAspectRatio="none" fill="none">
            <defs>
              <linearGradient id="macGrad${idx}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#E8451E" stop-opacity="0.42"/>
                <stop offset="100%" stop-color="#E8451E" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <path d="${w.chartPath} L400 78 L0 78 Z" fill="url(#macGrad${idx})"/>
            <path d="${w.chartPath}" stroke="#FF6B3D" stroke-width="2.4"/>
            <circle cx="400" cy="6" r="4" fill="#FFFFFF"/>
          </svg>
        </div>
        <div class="ui-rows">
          ${w.rows[lang].map(r => `
            <div class="ui-row">
              <div class="ui-row-left"><strong>${r.t}</strong><small>${r.s}</small></div>
              <span class="ui-pill ${r.cls}">${r.p}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  const ip = w.phone;
  const ipEl = document.getElementById('iphoneScreen');
  if (ip.isChat) {
    ipEl.innerHTML = `
      <div>
        <span class="ip-eyebrow">${ip.eyebrow[lang]}</span>
        <div class="ip-title" style="margin-top:4px">${ip.title[lang]}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="ip-bubble user">${ip.userMsg[lang]}</div>
        <div class="ip-bubble ai">${ip.aiMsg[lang]}</div>
      </div>
      <div class="ip-cta">${ip.cta[lang]}</div>
    `;
  } else {
    ipEl.innerHTML = `
      <div>
        <span class="ip-eyebrow">${ip.eyebrow[lang]}</span>
        <div class="ip-title" style="margin-top:4px">${ip.title[lang]}</div>
      </div>
      <div class="ip-card">
        <strong>${ip.cardTitle[lang]}</strong>
        <small>${ip.cardSub[lang]}</small>
      </div>
      <div class="ip-slots">
        ${ip.slots.map((s, i) => `<span class="ip-slot ${i === ip.selSlot ? 'sel' : ''}">${s}</span>`).join('')}
      </div>
      <div class="ip-cta">${ip.cta[lang]}</div>
    `;
  }

  const ch = w.chips[lang];
  document.getElementById('fcLeftTitle').textContent = ch.lt;
  document.getElementById('fcLeftSub').textContent = ch.ls;
  document.getElementById('fcRightTitle').textContent = ch.rt;
  document.getElementById('fcRightSub').textContent = ch.rs;
}

document.querySelectorAll('.mode-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    userPickedWorld = true;
    renderWorld(parseInt(pill.dataset.mode, 10));
  });
});

// Gentle live world rotation until user manually selects one
setInterval(() => {
  if (!userPickedWorld && !document.hidden) {
    renderWorld((activeWorldIdx + 1) % PRODUCT_WORLDS.length);
  }
}, 6500);

// ============================================================================
// RENDER INDUSTRIES ACCORDION & GITHUB BENCHMARKS TABLE
// ============================================================================
function renderIndustries() {
  const root = document.getElementById('industryAccordion');
  const dict = I18N[currentLang];
  root.innerHTML = INDUSTRIES.map((ind, idx) => `
    <div class="ind-row ${idx === openIndIdx ? 'open' : ''}">
      <button type="button" class="ind-trigger" data-idx="${idx}" aria-expanded="${idx === openIndIdx}">
        <span class="ind-num">${ind.num}</span>
        <span class="ind-name">${ind.name[currentLang]}</span>
        <span class="ind-kicker">${ind.kicker[currentLang]}</span>
        <span class="ind-plus">+</span>
      </button>
      <div class="ind-body">
        <div class="ind-body-inner">
          <div class="ind-content">
            <div>
              <p class="ind-desc">${ind.desc[currentLang]}</p>
              <a href="#quote" class="ind-quote-btn" data-ind-quote="${idx}">${dict.ind_cta}</a>
            </div>
            <div class="ind-deliverables">
              ${ind.deliverables.map(d => `
                <div class="ind-deliv">
                  <strong>${d.t[currentLang]}</strong>
                  <small>${d.d[currentLang]}</small>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  root.querySelectorAll('.ind-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.idx, 10);
      openIndIdx = openIndIdx === i ? -1 : i;
      root.querySelectorAll('.ind-row').forEach((row, rIdx) => {
        const isOpen = rIdx === openIndIdx;
        row.classList.toggle('open', isOpen);
        row.querySelector('.ind-trigger').setAttribute('aria-expanded', String(isOpen));
      });
      if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 420);
    });
  });

  root.querySelectorAll('[data-ind-quote]').forEach(link => {
    link.addEventListener('click', () => {
      const ind = INDUSTRIES[parseInt(link.dataset.indQuote, 10)];
      prefillQuoteService(ind.prefillService);
      qbNote.value = ind.prefillNote[currentLang];
      updateQuoteLinks();
    });
  });
}

function buildVisualStage(type, lang) {
  if (type === 'barber') {
    const slotTxt = lang === 'es' ? '$20 Pagado ✓' : '$20 Paid ✓';
    const nextLbl = lang === 'es' ? 'LEO · 2:30 PM' : 'LEO · 2:30 PM';
    return `
      <div class="cat-stage">
        <div class="cs-bar"><span>ATELIER BOOKING APP</span><span class="cs-live"><i></i>4.9★ GOOGLE</span></div>
        <div class="mini-staff">
          <button type="button" class="ms-btn active" data-staff="Leo · 2:30 PM"><span class="ms-av">L</span><strong>Leo</strong><small>2:30 PM</small></button>
          <button type="button" class="ms-btn" data-staff="Mia · 3:15 PM"><span class="ms-av">M</span><strong>Mia</strong><small>3:15 PM</small></button>
          <button type="button" class="ms-btn" data-staff="Chris · 4:00 PM"><span class="ms-av">C</span><strong>Chris</strong><small>4:00 PM</small></button>
        </div>
        <div class="mini-foot-strip">
          <span class="barber-picked">${nextLbl}</span>
          <span class="ok">${slotTxt}</span>
        </div>
      </div>`;
  }
  if (type === 'dealer') {
    const moLbl = lang === 'es' ? '/mes' : '/mo';
    const subTxt = lang === 'es' ? '$48,900 · $6,000 inicial · VIN OK' : '$48,900 · $6,000 down · VIN OK';
    return `
      <div class="cat-stage">
        <div class="cs-bar"><span>CROWN MOTORS · LIVE STOCK</span><span class="cs-live"><i></i>42 UNITS</span></div>
        <div class="dealer-car-box">
          <div>
            <strong>2024 BMW M340i xDrive</strong>
            <small>${subTxt}</small>
          </div>
          <div class="dealer-price" id="cardDealerMo">$689${moLbl}</div>
        </div>
        <div class="dealer-terms">
          <button type="button" class="dt-btn" data-mo="842">48 ${lang === 'es' ? 'Meses' : 'Mo'}</button>
          <button type="button" class="dt-btn active" data-mo="689">60 ${lang === 'es' ? 'Meses' : 'Mo'}</button>
          <button type="button" class="dt-btn" data-mo="594">72 ${lang === 'es' ? 'Meses' : 'Mo'}</button>
        </div>
      </div>`;
  }
  if (type === 'distributor') {
    const r1 = lang === 'es' ? 'Almacén Central · Inventario' : 'Main Warehouse · Stock Level';
    const r2 = lang === 'es' ? 'Ruta Norte · 14 Pedidos B2B' : 'North Route · 14 B2B Orders';
    const r3 = lang === 'es' ? 'Reposición Automática · SKU #402' : 'Auto Reorder Alert · SKU #402';
    return `
      <div class="cat-stage">
        <div class="cs-bar"><span>${lang === 'es' ? 'DISTRIBUCIÓN &amp; STOCK OS' : 'DISTRIBUTION &amp; STOCK OS'}</span><span class="cs-live"><i></i>SYNC LIVE</span></div>
        <div class="dist-list">
          <div class="dist-item">
            <div class="dist-row"><span>${r1}</span><strong>88% OK</strong></div>
            <div class="dist-bar"><i style="width:88%"></i></div>
          </div>
          <div class="dist-item">
            <div class="dist-row"><span>${r2}</span><strong>$18,450</strong></div>
            <div class="dist-bar"><i style="width:74%"></i></div>
          </div>
          <div class="dist-item">
            <div class="dist-row"><span>${r3}</span><strong class="warn">22% LOW</strong></div>
            <div class="dist-bar"><i style="width:26%"></i></div>
          </div>
        </div>
      </div>`;
  }
  if (type === 'contractor') {
    const title = lang === 'es' ? 'Remodelación Cocina' : 'Full Kitchen Remodel';
    const btnTxt = lang === 'es' ? 'Firmar ✓' : 'Sign & Pay';
    const depTxt = lang === 'es' ? '30% Inicial ($7,350) · Stripe Listo' : '30% Deposit ($7,350) · Stripe Ready';
    return `
      <div class="cat-stage">
        <div class="cs-bar"><span>APEX ESTIMATE &amp; E-SIGN</span><span class="cs-live"><i></i>MOBILE PDF</span></div>
        <div class="sign-box">
          <div class="sign-top"><strong>${title}</strong><span>$24,500</span></div>
          <div class="sign-pad">
            <svg viewBox="0 0 140 34" fill="none"><path d="M8 25 C22 6, 30 28, 44 15 C54 6, 62 24, 78 16 C92 9, 108 24, 132 14" stroke="#0E0E12" stroke-width="2.4" stroke-linecap="round"/></svg>
            <button type="button" class="sign-btn" id="cardSignBtn">${btnTxt}</button>
          </div>
        </div>
        <div class="mini-foot-strip">
          <span>${depTxt}</span>
          <span class="ok" id="cardSignState">PDF ✓</span>
        </div>
      </div>`;
  }
  if (type === 'clinic') {
    const s1 = lang === 'es' ? '1. Cita' : '1. Book';
    const s2 = lang === 'es' ? '2. Ficha' : '2. Intake';
    const s3 = lang === 'es' ? '3. Pago' : '3. Paid';
    const ft = lang === 'es' ? 'Sofía M. · Carillas / MedSpa' : 'Sofia M. · Cosmetic / MedSpa';
    return `
      <div class="cat-stage">
        <div class="cs-bar"><span>LUMIÈRE PATIENT PORTAL</span><span class="cs-live"><i></i>EN / ES</span></div>
        <div class="clinic-steps">
          <div class="cl-step done"><strong>${s1}</strong><span>2:00 PM ✓</span></div>
          <div class="cl-step done"><strong>${s2}</strong><span>MOBILE ✓</span></div>
          <div class="cl-step done"><strong>${s3}</strong><span>$150 ✓</span></div>
        </div>
        <div class="mini-foot-strip">
          <span>${ft}</span>
          <span class="ok">98% SHOW-UP</span>
        </div>
      </div>`;
  }
  const badge = lang === 'es' ? '0% COMISIÓN' : '0% COMMISSION';
  return `
    <div class="cat-stage stage-photo">
      <img src="assets/showcase-ecommerce.webp" alt="Mobile QR Menu and Direct Ordering" loading="lazy" width="1200" height="675" />
      <div class="cat-stage-overlay-pill">${badge} <em>APPLE PAY ✓</em></div>
    </div>`;
}

function renderSystemsCatalog() {
  const grid = document.getElementById('systemsGrid');
  if (!grid) return;
  const dict = I18N[currentLang];
  grid.innerHTML = BUSINESS_SYSTEMS.map(item => `
    <article class="cat-card">
      ${buildVisualStage(item.type, currentLang)}
      <div class="cat-body">
        <div>
          <div class="cat-top">
            <span class="cat-num">${item.idx}</span>
            <span class="cat-pill">${item.badge[currentLang]}</span>
          </div>
          <h3>${item.title[currentLang]}</h3>
          <p>${item.desc[currentLang]}</p>
        </div>
        <a href="#quote" class="cat-cta" data-sys-title="${item.title[currentLang]}" data-sys-prefill="${item.prefill}">
          <span>${dict.oss_build}</span>
          <span>→</span>
        </a>
      </div>
    </article>
  `).join('');

  // Live micro-interactions INSIDE the visual cards!
  grid.querySelectorAll('.ms-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      grid.querySelectorAll('.ms-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const lbl = grid.querySelector('.barber-picked');
      if (lbl) lbl.textContent = btn.dataset.staff.toUpperCase();
    });
  });

  grid.querySelectorAll('.dt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      grid.querySelectorAll('.dt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const priceEl = document.getElementById('cardDealerMo');
      if (priceEl) priceEl.textContent = `$${btn.dataset.mo}${currentLang === 'es' ? '/mes' : '/mo'}`;
    });
  });

  const signBtn = document.getElementById('cardSignBtn');
  if (signBtn) {
    signBtn.addEventListener('click', () => {
      signBtn.classList.toggle('signed');
      const isSigned = signBtn.classList.contains('signed');
      signBtn.textContent = isSigned ? (currentLang === 'es' ? 'Pagado ✓' : 'Paid ✓') : (currentLang === 'es' ? 'Firmar ✓' : 'Sign & Pay');
      const st = document.getElementById('cardSignState');
      if (st) st.textContent = isSigned ? '$7,350 PAID ✓' : 'PDF ✓';
    });
  }

  grid.querySelectorAll('.cat-cta').forEach(link => {
    link.addEventListener('click', () => {
      prefillQuoteService(link.dataset.sysPrefill);
      qbNote.value = currentLang === 'es'
        ? `Me interesa algo similar a: ${link.dataset.sysTitle}`
        : `Interested in something similar to: ${link.dataset.sysTitle}`;
      updateQuoteLinks();
    });
  });
}

// ============================================================================
// LANGUAGE SWITCHER
// ============================================================================
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

  const heroMsg = lang === 'es'
    ? 'Hola Fenix Solutions, vi su web y me interesa cotizar un proyecto.'
    : "Hi Fenix Solutions, I visited your site and I'm interested in starting a project.";
  const waHref = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(heroMsg)}`;
  document.getElementById('heroWaBtn').href = waHref;
  document.getElementById('mobileWaBtn').href = waHref;

  renderWorld(activeWorldIdx);
  renderIndustries();
  renderSystemsCatalog();
  if (chatBox) {
    chatBox.innerHTML = `<div class="msg bot" data-i18n="chat_welcome">${dict.chat_welcome}</div>`;
  }
  updateBookButton();
  updateQuoteLinks();
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// ============================================================================
// MOUSE-TRACKING SPECULAR SPOTLIGHT ON CARDS + 3D RIG INTERACTION
// ============================================================================
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, { passive: true });
});

const stageWrap = document.getElementById('stage3dWrap');
const rig3d = document.getElementById('rig3d');
if (stageWrap && rig3d && window.matchMedia('(pointer: fine)').matches) {
  stageWrap.addEventListener('pointermove', e => {
    if (window.innerWidth < 900) return;
    const r = stageWrap.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    rig3d.style.transform = `rotateX(${(4 - ny * 4).toFixed(2)}deg) rotateY(${(nx * 5).toFixed(2)}deg)`;
  }, { passive: true });
  stageWrap.addEventListener('pointerleave', () => {
    rig3d.style.transform = '';
  });
}

// ============================================================================
// GSAP + SCROLLTRIGGER + LENIS CHOREOGRAPHY
// ============================================================================
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

function initMotionEngine() {
  // Top scroll progress beam & adaptive header theme (zero external dependency)
  const beam = document.getElementById('scrollBeamFill');
  const header = document.getElementById('siteHeader');
  const themedSections = [...document.querySelectorAll('[data-header-theme]')];
  function syncHeaderTheme() {
    const probeY = 72;
    let activeTheme = 'light';
    for (const sec of themedSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        activeTheme = sec.dataset.headerTheme || 'light';
        break;
      }
    }
    header.classList.toggle('theme-dark', activeTheme === 'dark');
    header.classList.toggle('theme-light', activeTheme !== 'dark');
  }
  window.addEventListener('scroll', () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    beam.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    syncHeaderTheme();
  }, { passive: true });
  syncHeaderTheme();

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth Lenis wheel scrolling on desktop & tablet
  if (!prefersReduced && typeof Lenis !== 'undefined' && window.innerWidth >= 768) {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', () => { ScrollTrigger.update(); syncHeaderTheme(); });
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -54 });
        }
      });
    });
  }

  if (prefersReduced) return;

  // Immediate crisp entrance (zero blocking preloader!)
  gsap.from('.gh-eyebrow, .gh-title, .gh-sub, .gh-actions, .gh-direct', {
    y: 22,
    opacity: 0,
    duration: 0.78,
    stagger: 0.07,
    ease: 'expo.out',
    clearProps: 'transform,opacity',
  });

  // 3D Stage scroll-scrubbed straightening & floating glass parallax (desktop)
  if (window.innerWidth >= 900) {
    gsap.fromTo('#rig3d',
      { rotateX: 14, scale: 0.94 },
      {
        rotateX: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#stage3dWrap',
          start: 'top 85%',
          end: 'center 38%',
          scrub: 0.6,
        },
      }
    );

    gsap.to('#iphoneShell', {
      y: -30,
      ease: 'none',
      scrollTrigger: { trigger: '#stage3dWrap', start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.to('#fcLeft', {
      y: -48,
      ease: 'none',
      scrollTrigger: { trigger: '#stage3dWrap', start: 'top bottom', end: 'bottom top', scrub: true },
    });
    gsap.to('#fcRight', {
      y: -64,
      ease: 'none',
      scrollTrigger: { trigger: '#stage3dWrap', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }

  // Catalog cards staggered reveal
  gsap.from('.cat-card', {
    y: 28,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.catalog-grid', start: 'top 84%', once: true },
  });

  // Metrics subtle lift
  gsap.from('.metric-cell', {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.metrics-band', start: 'top 88%', once: true },
  });
}

// ============================================================================
// INTERACTIVE LAB (BOOKING, OPS CONSOLE, AI CONCIERGE)
// ============================================================================
function activateDemoTab(name) {
  document.querySelectorAll('.lab-tab').forEach(b => {
    const active = b.dataset.demo === name;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.lab-panel').forEach(p => p.classList.toggle('active', p.id === `demo-${name}`));
}
document.querySelectorAll('.lab-tab').forEach(b => b.addEventListener('click', () => activateDemoTab(b.dataset.demo)));
document.querySelectorAll('[data-open-lab]').forEach(a => a.addEventListener('click', () => activateDemoTab(a.dataset.openLab)));

let selectedPrice = '$85';
let selectedTime = '1:00 PM';
const bookBtn = document.getElementById('demoBookBtn');
const bookToast = document.getElementById('demoBookToast');

function updateBookButton() {
  bookBtn.textContent = currentLang === 'es' ? `Confirmar Reserva · ${selectedPrice}` : `Confirm Booking · ${selectedPrice}`;
}
document.querySelectorAll('.ps-srv').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ps-srv').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPrice = btn.dataset.srvPrice;
    updateBookButton();
    bookToast.classList.remove('show');
  });
});
document.querySelectorAll('.ps-slot').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ps-slot').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTime = btn.dataset.time;
    bookToast.classList.remove('show');
  });
});
bookBtn.addEventListener('click', () => {
  bookToast.textContent = currentLang === 'es'
    ? `✓ Confirmado hoy ${selectedTime} · Aviso WhatsApp enviado`
    : `✓ Confirmed today at ${selectedTime} · WhatsApp reminder sent`;
  bookToast.classList.add('show');
});

const wfChecks = document.querySelectorAll('.wf-check');
function updateOps() {
  let hrs = 0, active = 0;
  wfChecks.forEach(c => { if (c.checked) { hrs += parseInt(c.dataset.hrs, 10); active++; } });
  document.getElementById('kpiHours').textContent = `${hrs} hrs`;
  document.getElementById('kpiSpeed').textContent = active > 0 ? '< 15 sec' : 'Manual';
  document.getElementById('kpiBar').style.width = `${Math.round((hrs / 14) * 100)}%`;
}
wfChecks.forEach(c => c.addEventListener('change', updateOps));

const chatBox = document.getElementById('chatMessages');
const AI_REPLIES = {
  price: {
    en: 'Custom websites, apps & SaaS launch fast with clear fixed pricing — usually live in 7–14 days. Scroll down to message our team for an exact quote today!',
    es: 'Sitios web, apps y SaaS a medida con precio fijo y claro — normalmente en vivo en 7–14 días. ¡Baja para escribir a nuestro equipo y recibir tu cotización hoy!',
  },
  book: {
    en: 'Our partnerships team handles quick 10-minute strategy calls on WhatsApp (+1 862-440-5126) or phone anytime!',
    es: 'Nuestro equipo coordina llamadas estratégicas de 10 minutos por WhatsApp (+1 862-440-5126) o teléfono cuando gustes.',
  },
  es: {
    en: '¡Sí! Creamos apps móviles, herramientas internas y SaaS 100% a medida (contratistas, clínicas, barberías, dealers, distribuidoras) optimizadas para iPhone, tablet y laptop.',
    es: '¡Sí! Creamos apps móviles, herramientas internas y SaaS 100% a medida (contratistas, clínicas, barberías, dealers, distribuidoras) optimizadas para iPhone, tablet y laptop.',
  },
};
document.querySelectorAll('.chat-prompt').forEach(btn => {
  btn.addEventListener('click', () => {
    const u = document.createElement('div'); u.className = 'msg user'; u.textContent = btn.textContent;
    chatBox.appendChild(u);
    const b = document.createElement('div'); b.className = 'msg bot'; b.textContent = '...';
    chatBox.appendChild(b);
    chatBox.scrollTop = chatBox.scrollHeight;
    setTimeout(() => { b.textContent = AI_REPLIES[btn.dataset.prompt][currentLang]; chatBox.scrollTop = chatBox.scrollHeight; }, 320);
  });
});

// ============================================================================
// QUOTE BUILDER & VCARD
// ============================================================================
const qbServiceBtns = document.querySelectorAll('#qbServices .qb-chip');
const qbTimelineBtns = document.querySelectorAll('#qbTimeline .qb-chip');
const qbNote = document.getElementById('qbNote');

function prefillQuoteService(val) {
  qbServiceBtns.forEach(b => b.classList.toggle('active', b.dataset.val === val));
  updateQuoteLinks();
}
document.querySelectorAll('[data-prefill]').forEach(a => a.addEventListener('click', () => prefillQuoteService(a.dataset.prefill)));

qbServiceBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    if (!document.querySelector('#qbServices .qb-chip.active')) btn.classList.add('active');
    updateQuoteLinks();
  });
});
qbTimelineBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    qbTimelineBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    updateQuoteLinks();
  });
});
qbNote.addEventListener('input', updateQuoteLinks);

function updateQuoteLinks() {
  const srvs = [...document.querySelectorAll('#qbServices .qb-chip.active')].map(b => b.textContent.trim()).join(', ');
  const time = document.querySelector('#qbTimeline .qb-chip.active')?.textContent.trim() || '';
  const note = qbNote.value.trim();
  const msg = currentLang === 'es'
    ? `Hola Fenix Solutions! Vi su web y quiero cotizar:\n• Proyecto: ${srvs}\n• Tiempo: ${time}${note ? `\n• Idea: ${note}` : ''}`
    : `Hi Fenix Solutions! I visited your site and want a quote:\n• Looking for: ${srvs}\n• Timeline: ${time}${note ? `\n• Idea: ${note}` : ''}`;
  const enc = encodeURIComponent(msg);
  document.getElementById('qbSendWa').href = `https://wa.me/${CONTACT.phoneRaw}?text=${enc}`;
  document.getElementById('qbSendSms').href = `sms:+${CONTACT.phoneRaw}?&body=${enc}`;
  document.getElementById('qbSendMail').href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Fenix Solutions Inquiry')}&body=${enc}`;
}

function downloadVCard() {
  const vcf = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:Solutions;Fenix;;;', 'FN:Fenix Solutions',
    'ORG:Fenix Solutions', 'TITLE:Custom Apps, Websites & Software Studio', 'TEL;TYPE=CELL,VOICE:+18624405126',
    'EMAIL;TYPE=WORK,INTERNET:hello@fenixsolutions.app', 'NOTE:Client Partnerships — Alina Burdier | Custom Apps, Websites, Tools & SaaS', 'END:VCARD',
  ].join('\r\n');
  const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'Fenix-Solutions.vcf';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
['saveVcardBtn', 'saveVcardBtn2', 'mobileVcardBtn'].forEach(id => document.getElementById(id)?.addEventListener('click', downloadVCard));

// Boot immediately
applyLanguage(currentLang);
updateOps();
initMotionEngine();
