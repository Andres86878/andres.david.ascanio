/* ==========================================================================
   ANDRÉS DAVID ASCANIO ABREU — Lógica Editorial, SPA, Bilingüe ES/EN y 3D
   ========================================================================== */

const PAGES = ['home', 'about', 'press', 'schedule', 'multimedia', 'contact'];
let currentLang = 'es';
let currentPage = 'home';
let isNavigating = false;
let scheduleTab = 'up';

/* ==========================================================================
   1. DICCIONARIO BILINGÜE COMPLETO (ES / EN)
   ========================================================================== */
const i18n = {
    es: {
        brand_sub: 'Director de Orquesta',
        menu_label: 'Menú',
        nav_home: 'Inicio',
        nav_about: 'Biografía',
        nav_press: 'Prensa',
        nav_schedule: 'Agenda',
        nav_media: 'Multimedia',
        nav_contact: 'Contacto',

        home_eyebrow: 'Director de Orquesta · El Sistema',
        home_title: 'La música como destino, disciplina y transformación',
        home_desc: 'Director Asociado de la Orquesta Sinfónica Simón Bolívar de Venezuela y Director Académico Musical de El Sistema. Ganador del Latin GRAMMY, el Glenn Gould Protégé Prize y batuta del Récord Guinness a la orquesta más grande del mundo.',
        home_btn1: 'Ver Próximos Conciertos',
        home_btn2: 'Explorar Trayectoria',
        home_scroll: 'Descubrir',
        badge_grammy: 'Latin GRAMMY 2022',
        badge_gould: 'Glenn Gould Protégé 2024',
        badge_guinness: 'Récord Guinness · 12.000 Músicos',
        hr_1: 'Mejor Álbum Instrumental · 2022',
        hr_2: 'Carnegie Hall, Nueva York · 2024',
        hr_3: '12.000+ Músicos en vivo · 2021',
        bd_origin_k: 'Origen',
        bd_origin_v: 'Caracas, Venezuela · 1987',
        bd_orch_k: 'Orquesta',
        bd_orch_v: 'Sinfónica Simón Bolívar · Dir. Asociado',
        bd_inst_k: 'Institución',
        bd_inst_v: 'El Sistema · Dir. Académico Musical',
        bd_mentor_k: 'Mentoría',

        home_next_label: 'Próxima presentación',
        home_press_label: 'Dicen de él',
        home_all_events: 'Agenda completa',
        home_explore_label: 'Explorar el sitio',
        hm_label: 'Presencia en prensa y escenarios',
        home_months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
        px_t0: 'Glenn Gould',
        px_t1: 'Récord Guinness',
        px_t2: 'Latin GRAMMY',
        px_t3: 'El Nacional',
        drag_hint: 'Arrastra para explorar',

        hs_1: 'Músicos dirigidos en vivo · Récord Guinness Mundial',
        hs_2: 'Mejor Álbum Instrumental · Gerry Weil Sinfónico (2022)',
        hs_3: 'Glenn Gould Protégé Prize · Carnegie Hall, Nueva York',
        hs_4: 'Años en la OSSBV · Giras en los 5 continentes y Deutsche Grammophon',

        ex_about: 'Trayectoria, formación con el Maestro Abreu, discografía y honores.',
        ex_press: 'Reportajes, entrevistas y cobertura internacional.',
        ex_schedule: 'Próximas temporadas sinfónicas y archivo histórico de conciertos.',
        ex_media: 'Videoteca, discografía premiada e identidad oficial.',
        ex_contact: 'Representación, gestión artística, prensa y proyectos especiales.',

        /* Testimonios y Citas */
        quote_badge: 'TESTIMONIOS & PRENSA',
        quotes: [
            {
                text: '“Pertenezco a El Sistema y a la música prácticamente antes de nacer.”',
                auth: 'Andrés David Ascanio — Entrevista en El Nacional'
            },
            {
                text: '“Al frente de más de 12.000 músicos en la Marcha Eslava de Chaikovski, condujo a El Sistema hacia el Récord Guinness a la orquesta más grande del mundo.”',
                auth: 'Guinness World Records · Caracas, 2021'
            },
            {
                text: '“Distinguido por Gustavo Dudamel en el Carnegie Hall con el prestigioso Glenn Gould Protégé Prize por su liderazgo artístico y proyección internacional.”',
                auth: 'The Glenn Gould Foundation · Nueva York, 2024'
            },
            {
                text: '“Una batuta nacida en el corazón de la Orquesta Sinfónica Simón Bolívar que une rigor académico, liderazgo pedagógico y una energía arrolladora en el podio.”',
                auth: 'Temporada Sinfónica · Sala Simón Bolívar'
            }
        ],

        /* Biografía */
        about_title: 'Biografía',
        chip_bio: 'Biografía',
        chip_exp: 'Cargos y Dirección',
        chip_lead: 'Hitos Internacionales',
        chip_guest: 'Orquestas y Discografía',
        chip_edu: 'Formación',
        chip_awards: 'Premios y Honores',
        bio_more: 'Leer biografía completa',
        bio_less: 'Mostrar menos',

        bio_p1: 'Andrés David Ascanio Abreu (Caracas, 1987) es uno de los directores de orquesta, trompetistas y líderes académicos musicales más destacados de Venezuela. Profundamente vinculado desde la cuna al Sistema Nacional de Orquestas y Coros Juveniles e Infantiles de Venezuela (El Sistema), es sobrino del maestro José Antonio Abreu e hijo de músicos fundadores del proyecto, consolidándose como una figura central en la continuidad artística y pedagógica de la institución.',
        bio_p2: 'Inició sus estudios musicales a los cuatro años en el piano y, a los once, se dedicó de lleno a la trompeta en el Colegio Emil Friedman bajo la guía de los maestros José Zerpa y Hernán Quintero, continuando su perfeccionamiento en el Instituto Universitario de Estudios Musicales (IUMES). En 2004 ingresó por rigurosa audición a la fila de trompetas de la emblemática Orquesta Sinfónica Simón Bolívar de Venezuela (OSSBV), agrupación con la que actuó durante catorce años en giras por los cinco continentes y en grabaciones para el sello Deutsche Grammophon bajo la dirección de Gustavo Dudamel, Claudio Abbado, Sir Simon Rattle, Lorin Maazel y Nikolaus Harnoncourt.',
        bio_p3: 'En 2008 comenzó formalmente sus estudios de dirección orquestal bajo la tutela directa del maestro José Antonio Abreu, enriquecidos por la guía de maestros como Eduardo Marturet y Pablo Castellanos. Desde entonces se ha desempeñado como director asistente y adjunto de Gustavo Dudamel en montajes de alta complejidad sinfónica y, actualmente, ejerce como Director Asociado de la Orquesta Sinfónica Simón Bolívar de Venezuela y Director Académico Musical de El Sistema.',
        bio_p4: 'Su trayectoria en el podio está marcada por hitos históricos de resonancia global: en noviembre de 2021 dirigió la Marcha Eslava de Chaikovski al frente de más de 12.000 músicos en Caracas, conquistando oficialmente el Récord Guinness a la Orquesta Más Grande del Mundo. Asimismo, ha conducido a la OSSBV en un histórico concierto en la Ciudad del Vaticano (2019), ante la sede de la ONU en Viena, en giras internacionales por Turquía (Ankara, 2024) y Grecia junto al Venezuelan Brass Ensemble, y en aclamadas producciones líricas como la ópera Idomeneo de Mozart y Gianni Schicchi de Puccini.',
        bio_p5: 'Su excelencia artística ha sido reconocida con algunos de los galardones más prestigiosos del panorama musical internacional: ganó el Premio Latin GRAMMY 2022 en la categoría Mejor Álbum de Música Instrumental como director de la producción Gerry Weil Sinfónico; fue nombrado ganador del Glenn Gould Protégé Prize 2024 por Gustavo Dudamel en el Carnegie Hall de Nueva York; y recibió en España el Premio Internacional Armando Reverón 2024 en la Mención Música.',

        /* CV */
        cv_title: 'Experiencia Profesional y Dirección',
        cv_present: 'Actualidad',
        cv_p1_t: 'Orquesta Sinfónica Simón Bolívar de Venezuela',
        cv_p1_r: 'Director Asociado',
        cv_p1_d: 'Lidera temporadas sinfónicas de alto rigor en la Sala Simón Bolívar y giras internacionales, abordando el gran repertorio romántico, postromántico, operístico y estrenos de compositores venezolanos y latinoamericanos.',
        cv_p2_t: 'El Sistema — Programa Académico Orquestal',
        cv_p2_r: 'Director Académico Musical y Gerente',
        cv_p2_d: 'Encabeza el diseño pedagógico, gerencial y artístico del Programa Académico Orquestal de El Sistema, impulsando la formación de nuevas generaciones de músicos y orquestas juveniles e infantiles en toda Venezuela.',
        cv_p3_t: 'Dirección Asistente y Adjunta · Gustavo Dudamel',
        cv_p3_r: 'Montaje Sinfónico y Repertorio Mayor',
        cv_p3_d: 'Colaboración estrecha con el maestro Gustavo Dudamel en la preparación y montaje de obras cumbre del repertorio sinfónico universal para la Orquesta Sinfónica Simón Bolívar.',
        cv_p4_t: 'Fila de Trompetas · Sinfónica Simón Bolívar',
        cv_p4_r: 'Trompetista Titular (14 Temporadas)',
        cv_p4_d: 'Giras internacionales por los cinco continentes y grabaciones discográficas para Deutsche Grammophon bajo la batuta de Gustavo Dudamel, Claudio Abbado, Sir Simon Rattle, Lorin Maazel y Nikolaus Harnoncourt.',

        cv_cat_milestones: 'Hitos Históricos y Escenarios Internacionales',
        ms_1_t: 'Récord Guinness Mundial · 12.000 Músicos',
        ms_1_r: 'Marcha Eslava de P. I. Chaikovski · Caracas',
        ms_1_d: 'El 13 de noviembre de 2021 dirigió en el Patio de Honor de las Academias la histórica interpretación que certificó a El Sistema con el Récord Guinness a la orquesta más grande del mundo.',
        ms_2_t: 'Concierto en la Ciudad del Vaticano',
        ms_2_r: 'Orquesta Sinfónica Simón Bolívar · Santa Sede',
        ms_2_d: 'En marzo de 2019 condujo a la Orquesta Sinfónica Simón Bolívar en la Ciudad del Vaticano en el marco de la Conferencia Internacional sobre Religiones y Objetivos de Desarrollo Sostenible.',
        ms_3_t: 'Giras en Europa, Asia y América',
        ms_3_r: 'Viena (ONU), Turquía, Grecia y 5 Continentes',
        ms_3_d: 'Dirección de la Orquesta Nacional Juvenil ante la ONU en Viena, conciertos internacionales en Ankara (Turquía, 2024) con la OSSBV y gira por Grecia con el Venezuelan Brass Ensemble.',

        cv_cat_disc: 'Orquestas Invitadas, Ópera y Discografía',
        cv_orch_t: 'Agrupaciones y Producción Lírica',
        cv_orch_p1: '<strong>Orquestas dirigidas:</strong> Orquesta Sinfónica Simón Bolívar de Venezuela, Orquesta Nacional Juvenil de Venezuela, Sinfónica Nacional Infantil de Venezuela, Orquesta Juvenil Teresa Carreño, Orquesta Sinfónica Juan José Landaeta, Orquesta Juvenil de Chacao y Venezuelan Brass Ensemble.',
        cv_orch_p2: '<strong>Ópera y repertorio:</strong> Dirección de la ópera <em>Idomeneo</em> de W. A. Mozart junto al Coro Nacional Simón Bolívar, <em>Gianni Schicchi</em> de Giacomo Puccini, sinfonías de Chaikovski y Sibelius, y estrenos de Giancarlo Castro D’Addona y Matías Azpúrua.',
        cv_disc_t: 'Discografía Destacada',
        cv_disc_p1: '<strong>“Gerry Weil Sinfónico” (2022):</strong> Director musical de la producción ganadora del Premio <strong>Latin GRAMMY</strong> al Mejor Álbum de Música Instrumental junto al maestro Gerry Weil.',
        cv_disc_p2: '<strong>Registros para Deutsche Grammophon:</strong> Participación en grabaciones emblemáticas de la Orquesta Sinfónica Simón Bolívar bajo la dirección de Gustavo Dudamel.',

        cv_cat_edu: 'Formación Académica y Maestros',
        edu_1_t: 'Dirección Orquestal · Maestro José Antonio Abreu',
        edu_1_d: 'Estudios formales de dirección orquestal iniciados en 2008 bajo la tutela directa del maestro José Antonio Abreu, complementados con los maestros Eduardo Marturet y Pablo Castellanos.',
        edu_2_t: 'Colegio Emil Friedman & IUMES',
        edu_2_y: 'Trompeta & Piano',
        edu_2_d: 'Inicio musical en piano a los 4 años y formación especializada en trompeta desde los 11 años con los maestros José Zerpa y Hernán Quintero, continuando en el Instituto Universitario de Estudios Musicales (IUMES).',
        edu_3_t: 'Clases Magistrales Internacionales',
        edu_3_d: 'Perfeccionamiento instrumental y artístico en clases magistrales junto a Wynton Marsalis, Gábor Tarkövi, Canadian Brass y Empire Brass.',

        cv_cat_awards: 'Premios y Reconocimientos',
        aw_1_t: 'Glenn Gould Protégé Prize',
        aw_1_d: 'Seleccionado por Gustavo Dudamel durante la ceremonia del Glenn Gould Prize en el Carnegie Hall de Nueva York (agosto 2024).',
        aw_2_t: 'Premio Internacional Armando Reverón',
        aw_2_d: 'Galardonado en España por la asociación Valija Iberoamericana en la Mención Música por su aporte a la cultura iberoamericana.',
        aw_3_t: 'Premio Latin GRAMMY',
        aw_3_d: 'Ganador en la categoría Mejor Álbum de Música Instrumental como director en el álbum Gerry Weil Sinfónico.',
        aw_4_t: 'Guinness World Record',
        aw_4_d: 'Certificado mundial por dirigir la orquesta más grande del mundo (más de 12.000 músicos) en noviembre de 2021.',

        /* Prensa */
        press_title: 'Prensa & Media',
        press_intro: 'Cuatro capítulos que resumen un legado: del corazón de El Sistema al Carnegie Hall, el Vaticano y el reconocimiento internacional.',
        press_cta: 'Leer reseña',
        press_m0: 'Agosto 2024',
        press_h0: 'Andrés David Ascanio nombrado ganador del Glenn Gould Protégé Prize en el Carnegie Hall',
        press_p0: 'Durante la ceremonia de entrega del Premio Glenn Gould a Gustavo Dudamel en Nueva York, Ascanio fue distinguido por su proyección artística y liderazgo musical internacional.',
        press_m1: 'Hito Mundial · 2021',
        press_h1: 'La batuta al frente de la orquesta más grande del mundo',
        press_p1: 'Más de 12.000 músicos reunidos en Caracas interpretaron la Marcha Eslava de Chaikovski bajo su dirección, conquistando oficialmente el Récord Guinness para El Sistema.',
        press_m2: 'Latin GRAMMY · 2022',
        press_h2: 'Latin GRAMMY al Mejor Álbum de Música Instrumental por «Gerry Weil Sinfónico»',
        press_p2: 'La Academia Latina de la Grabación premió la dirección musical de Ascanio al frente de la orquesta junto al legendario maestro del jazz venezolano Gerry Weil.',
        press_m3: 'Entrevista',
        press_h3: '«Pertenezco a El Sistema y a la música prácticamente antes de nacer»',
        press_p3: 'Conversación íntima sobre su formación junto al maestro José Antonio Abreu, su vocación pedagógica y el futuro sinfónico de Venezuela.',

        /* Agenda */
        schedule_title: 'Agenda de Conciertos',
        tab_upcoming: 'Próximos Conciertos',
        tab_past: 'Archivo Histórico',
        schedule_view_rep: 'Ver Repertorio',
        schedule_hide_rep: 'Ocultar Repertorio',
        schedule_btn: 'Información',
        schedule_tickets_soon: 'Temporada Oficial',
        past_done: 'Realizado',
        past_intro: 'Selección de hitos sinfónicos, giras internacionales y temporadas emblemáticas dirigidas por Andrés David Ascanio.',
        past_teaser_label: 'Archivo histórico',
        past_teaser_title: 'Explorar {n} conciertos históricos realizados',
        past_teaser_sub: 'Incluye el Récord Guinness 2021, Ciudad del Vaticano 2019 y Gira Turquía 2024',

        /* Multimedia */
        media_title: 'Multimedia',
        media_sub1: 'Videoteca y Presentaciones Destacadas',
        media_sub2: 'Discografía & Grabaciones',
        yt_watch: 'Ver en YouTube',
        vid_1_c: 'P. I. Chaikovski · 2021',
        vid_1_t: 'Marcha Eslava — Récord Guinness Mundial',
        vid_1_e: 'La Orquesta Más Grande del Mundo (12.000+ músicos) · El Sistema',
        vid_2_c: 'Sibelius · Chaikovski · 2025',
        vid_2_t: 'Temporada Sinfónica · Sala Simón Bolívar',
        vid_2_e: 'Orquesta Sinfónica Simón Bolívar de Venezuela · Caracas',
        vid_3_t: 'Gerry Weil Sinfónico — Ganador del Latin GRAMMY',
        vid_3_e: 'Orquesta Sinfónica Simón Bolívar de Venezuela & Gerry Weil',
        vid_4_t: 'Ópera «Idomeneo» & Concierto en el Vaticano',
        vid_4_e: 'Orquesta Sinfónica Simón Bolívar & Coro Nacional Simón Bolívar',
        vid_4_b: 'ARCHIVO',
        disc_1_aw: '✦ Latin GRAMMY 2022',
        disc_1_m: 'Director · Mejor Álbum de Música Instrumental',
        disc_1_d: 'Producción sinfónica histórica que funde la maestría jazzística de Gerry Weil con el esplendor orquestal de la Sinfónica Simón Bolívar bajo la dirección de Andrés David Ascanio.',
        disc_2_aw: '✦ Sello Internacional',
        disc_2_m: 'Sección de Trompetas · Grabaciones con Gustavo Dudamel',
        disc_2_d: 'Participación en emblemáticos registros fonográficos internacionales de la Orquesta Sinfónica Simón Bolívar junto a maestros de referencia mundial como Gustavo Dudamel, Claudio Abbado y Sir Simon Rattle.',
        brand_kicker: 'Identidad Oficial · Press Kit',
        brand_title: 'Monograma Minimalista «ADA»',
        brand_desc: 'Concebido bajo el principio de lujo silencioso sobre azul noche filarmónico, el monograma geométrico entrelaza las iniciales A·D·A en marfil y bronce champán, atravesadas por un único trazo diagonal de batuta. Disponible en formato vectorial puro para programas de concierto, festivales y prensa.',
        brand_dl1: 'Descargar Logo SVG',
        brand_dl2: 'Monograma ADA',

        /* Contacto */
        contact_title: 'Contacto & Booking',
        contact_mgmt: 'Representación y Gestión',
        contact_scope: 'Dirección Invitada · Proyectos Sinfónicos · Clases Magistrales · Prensa',
        contact_e1_t: 'Booking & Conciertos Internacionales',
        contact_e1_r: 'Oficina de Representación Artística',
        contact_e2_t: 'Dirección Académica y Prensa',
        contact_e2_r: 'El Sistema · Orquesta Sinfónica Simón Bolívar · Caracas',
        contact_copy: 'Copiar',
        contact_copied: '¡Copiado!',
        contact_form_title: 'Enviar Consulta Directa',
        form_name: 'Nombre / Institución',
        form_email: 'Correo Electrónico',
        form_topic: 'Motivo',
        topic_1: 'Invitación de Dirección / Booking',
        topic_2: 'Clase Magistral / Proyecto Pedagógico',
        topic_3: 'Prensa y Entrevistas',
        topic_4: 'Otros Proyectos Especiales',
        form_msg: 'Mensaje',
        form_send: 'Enviar Mensaje',
        ph_name: 'Orquesta, Festival o Medio',
        ph_email: 'nombre@institucion.com',
        ph_msg: 'Fechas tentativas, repertorio o detalles del proyecto...',
        form_sent_ok: 'Gracias por su mensaje. Su consulta está lista para el equipo de representación de Andrés David Ascanio.',
        form_mailto_cta: 'Abrir en mi correo →',

        /* Paginador y Footer */
        pager_prev: 'Anterior',
        pager_next: 'Siguiente',
        footer_text: '© 2026 Andrés David Ascanio Abreu. Todos los derechos reservados.',
        km_label: 'Diseño y desarrollo'
    },

    en: {
        brand_sub: 'Orchestra Conductor',
        menu_label: 'Menu',
        nav_home: 'Home',
        nav_about: 'Biography',
        nav_press: 'Press',
        nav_schedule: 'Schedule',
        nav_media: 'Multimedia',
        nav_contact: 'Contact',

        home_eyebrow: 'Orchestra Conductor · El Sistema',
        home_title: 'Music as destiny, discipline, and transformation',
        home_desc: 'Associate Conductor of the Simón Bolívar Symphony Orchestra of Venezuela and Musical Academic Director of El Sistema. Latin GRAMMY winner, Glenn Gould Protégé Prize laureate, and baton of the Guinness World Record for the world’s largest orchestra.',
        home_btn1: 'View Upcoming Concerts',
        home_btn2: 'Explore Biography',
        home_scroll: 'Discover',
        badge_grammy: 'Latin GRAMMY 2022',
        badge_gould: 'Glenn Gould Protégé 2024',
        badge_guinness: 'Guinness World Record · 12,000 Musicians',
        hr_1: 'Best Instrumental Album · 2022',
        hr_2: 'Carnegie Hall, New York · 2024',
        hr_3: '12,000+ Musicians Live · 2021',
        bd_origin_k: 'Origin',
        bd_origin_v: 'Caracas, Venezuela · 1987',
        bd_orch_k: 'Orchestra',
        bd_orch_v: 'Simón Bolívar Symphony · Associate Cond.',
        bd_inst_k: 'Institution',
        bd_inst_v: 'El Sistema · Musical Academic Director',
        bd_mentor_k: 'Mentorship',

        home_next_label: 'Next performance',
        home_press_label: 'They say',
        home_all_events: 'Full schedule',
        home_explore_label: 'Explore the site',
        hm_label: 'Press & International Stages',
        home_months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        px_t0: 'Glenn Gould',
        px_t1: 'Guinness Record',
        px_t2: 'Latin GRAMMY',
        px_t3: 'El Nacional',
        drag_hint: 'Drag to explore',

        hs_1: 'Musicians conducted live · Guinness World Record',
        hs_2: 'Best Instrumental Album · Gerry Weil Sinfónico (2022)',
        hs_3: 'Glenn Gould Protégé Prize · Carnegie Hall, New York',
        hs_4: 'Years in the SBSO · 5 Continents & Deutsche Grammophon',

        ex_about: 'Career, mentorship under Maestro Abreu, discography and honors.',
        ex_press: 'Features, interviews and international media coverage.',
        ex_schedule: 'Upcoming symphonic seasons and historic performance archive.',
        ex_media: 'Video library, award-winning recordings and official identity.',
        ex_contact: 'Management, artistic representation, press and special projects.',

        quote_badge: 'TESTIMONIALS & PRESS',
        quotes: [
            {
                text: '“I have belonged to El Sistema and to music practically since before I was born.”',
                auth: 'Andrés David Ascanio — El Nacional Interview'
            },
            {
                text: '“Leading more than 12,000 musicians in Tchaikovsky’s Marche Slave, he guided El Sistema to the Guinness World Record for the largest orchestra in the world.”',
                auth: 'Guinness World Records · Caracas, 2021'
            },
            {
                text: '“Named by Gustavo Dudamel at Carnegie Hall as a recipient of the prestigious Glenn Gould Protégé Prize for his artistic leadership and international projection.”',
                auth: 'The Glenn Gould Foundation · New York, 2024'
            },
            {
                text: '“A baton forged at the very heart of the Simón Bolívar Symphony Orchestra, uniting scholarly rigor, pedagogical vision and commanding energy on the podium.”',
                auth: 'Symphonic Season · Sala Simón Bolívar'
            }
        ],

        about_title: 'Biography',
        chip_bio: 'Biography',
        chip_exp: 'Positions & Conducting',
        chip_lead: 'Global Milestones',
        chip_guest: 'Orchestras & Discography',
        chip_edu: 'Education',
        chip_awards: 'Awards & Honors',
        bio_more: 'Read full biography',
        bio_less: 'Show less',

        bio_p1: 'Andrés David Ascanio Abreu (Caracas, 1987) is one of Venezuela’s most distinguished orchestra conductors, trumpeters, and musical academic leaders. Deeply rooted from birth in Venezuela’s National System of Youth and Children’s Orchestras and Choirs (El Sistema), he is the nephew of founder Maestro José Antonio Abreu and the son of founding musicians of the movement, standing at the forefront of the institution’s artistic and pedagogical legacy.',
        bio_p2: 'He began his musical training on the piano at age four and dedicated himself to the trumpet at age eleven at Colegio Emil Friedman under José Zerpa and Hernán Quintero, continuing his studies at the Instituto Universitario de Estudios Musicales (IUMES). In 2004, after a rigorous audition, he joined the trumpet section of the iconic Simón Bolívar Symphony Orchestra of Venezuela (SBSO), performing for fourteen years on international tours across five continents and recording for Deutsche Grammophon under Gustavo Dudamel, Claudio Abbado, Sir Simon Rattle, Lorin Maazel, and Nikolaus Harnoncourt.',
        bio_p3: 'In 2008 he formally began orchestral conducting studies under the direct mentorship of Maestro José Antonio Abreu, further enriched by Eduardo Marturet and Pablo Castellanos. He has served as assistant and associate conductor to Gustavo Dudamel in preparing major symphonic works and currently holds the positions of Associate Conductor of the Simón Bolívar Symphony Orchestra of Venezuela and Musical Academic Director of El Sistema.',
        bio_p4: 'His career on the podium is defined by historic milestones of global resonance: in November 2021, he conducted Tchaikovsky’s Marche Slave with more than 12,000 musicians in Caracas, officially earning the Guinness World Record for the World’s Largest Orchestra. He has also led the SBSO in a landmark concert at Vatican City (2019), before the United Nations in Vienna, on international tours in Turkey (Ankara, 2024) and Greece with the Venezuelan Brass Ensemble, and in acclaimed opera productions including Mozart’s Idomeneo and Puccini’s Gianni Schicchi.',
        bio_p5: 'His artistic distinction has earned international accolades including the 2022 Latin GRAMMY Award for Best Instrumental Album as conductor of Gerry Weil Sinfónico, the 2024 Glenn Gould Protégé Prize awarded by Gustavo Dudamel at Carnegie Hall in New York, and the 2024 Armando Reverón International Award (Music) in Spain.',

        cv_title: 'Professional Experience & Conducting',
        cv_present: 'Present',
        cv_p1_t: 'Simón Bolívar Symphony Orchestra of Venezuela',
        cv_p1_r: 'Associate Conductor',
        cv_p1_d: 'Leads demanding symphonic seasons at Sala Simón Bolívar and international tours spanning Romantic, late-Romantic, operatic masterpieces and premieres by Venezuelan and Latin American composers.',
        cv_p2_t: 'El Sistema — Orchestral Academic Program',
        cv_p2_r: 'Musical Academic Director & Manager',
        cv_p2_d: 'Heads the pedagogical, artistic and institutional architecture of El Sistema’s Orchestral Academic Program, nurturing new generations of youth and children’s orchestras nationwide.',
        cv_p3_t: 'Assistant & Deputy Conductor · Gustavo Dudamel',
        cv_p3_r: 'Major Symphonic Productions',
        cv_p3_d: 'Close artistic collaboration with Gustavo Dudamel in the preparation and staging of landmark symphonic repertoire for the Simón Bolívar Symphony Orchestra.',
        cv_p4_t: 'Trumpet Section · Simón Bolívar Symphony Orchestra',
        cv_p4_r: 'Principal Section Trumpeter (14 Seasons)',
        cv_p4_d: 'International touring across five continents and Deutsche Grammophon recordings under Gustavo Dudamel, Claudio Abbado, Sir Simon Rattle, Lorin Maazel, and Nikolaus Harnoncourt.',

        cv_cat_milestones: 'Historic Milestones & International Stages',
        ms_1_t: 'Guinness World Record · 12,000 Musicians',
        ms_1_r: 'Tchaikovsky’s Marche Slave · Caracas',
        ms_1_d: 'On November 13, 2021, he conducted the historic outdoor performance certifying El Sistema with the Guinness World Record for the largest orchestra ever assembled.',
        ms_2_t: 'Historic Concert at Vatican City',
        ms_2_r: 'Simón Bolívar Symphony Orchestra · Holy See',
        ms_2_d: 'In March 2019, he conducted the Simón Bolívar Symphony Orchestra in Vatican City during the International Conference on Religions and the Sustainable Development Goals.',
        ms_3_t: 'Tours Across Europe, Asia & the Americas',
        ms_3_r: 'Vienna (UN), Turkey, Greece & 5 Continents',
        ms_3_d: 'Conducted the National Youth Orchestra of Venezuela at the UN in Vienna, led the SBSO in Ankara (Turkey, 2024), and toured Greece with the Venezuelan Brass Ensemble.',

        cv_cat_disc: 'Guest Conducting, Opera & Discography',
        cv_orch_t: 'Ensembles & Operatic Repertoire',
        cv_orch_p1: '<strong>Orchestras conducted:</strong> Simón Bolívar Symphony Orchestra of Venezuela, National Youth Orchestra of Venezuela, National Children’s Symphony of Venezuela, Teresa Carreño Youth Orchestra, Juan José Landaeta Symphony Orchestra, Chacao Youth Orchestra, and Venezuelan Brass Ensemble.',
        cv_orch_p2: '<strong>Opera & repertoire:</strong> Mozart’s <em>Idomeneo</em> with the Simón Bolívar National Choir, Puccini’s <em>Gianni Schicchi</em>, symphonies by Tchaikovsky and Sibelius, and contemporary works by Giancarlo Castro D’Addona and Matías Azpúrua.',
        cv_disc_t: 'Selected Discography',
        cv_disc_p1: '<strong>“Gerry Weil Sinfónico” (2022):</strong> Conductor of the <strong>Latin GRAMMY Award-winning</strong> album for Best Instrumental Album alongside jazz legend Gerry Weil.',
        cv_disc_p2: '<strong>Deutsche Grammophon Recordings:</strong> Featured in landmark international recordings with the Simón Bolívar Symphony Orchestra under Maestro Gustavo Dudamel.',

        cv_cat_edu: 'Education & Mentorship',
        edu_1_t: 'Orchestral Conducting · Maestro José Antonio Abreu',
        edu_1_d: 'Formal conducting studies initiated in 2008 under the direct tutelage of Maestro José Antonio Abreu, complemented with Eduardo Marturet and Pablo Castellanos.',
        edu_2_t: 'Colegio Emil Friedman & IUMES',
        edu_2_y: 'Trumpet & Piano',
        edu_2_d: 'Began piano at age 4 and specialized in trumpet from age 11 with José Zerpa and Hernán Quintero, advancing at the Instituto Universitario de Estudios Musicales (IUMES).',
        edu_3_t: 'International Masterclasses',
        edu_3_d: 'Artistic refinement in masterclasses with Wynton Marsalis, Gábor Tarkövi, Canadian Brass, and Empire Brass.',

        cv_cat_awards: 'Awards & Honors',
        aw_1_t: 'Glenn Gould Protégé Prize',
        aw_1_d: 'Selected by Gustavo Dudamel during the Glenn Gould Prize ceremony at Carnegie Hall in New York (August 2024).',
        aw_2_t: 'Armando Reverón International Award',
        aw_2_d: 'Awarded in Spain by Valija Iberoamericana (Music category) for his distinguished contribution to Ibero-American culture.',
        aw_3_t: 'Latin GRAMMY Award',
        aw_3_d: 'Winner for Best Instrumental Album as conductor on Gerry Weil Sinfónico.',
        aw_4_t: 'Guinness World Record',
        aw_4_d: 'Official global certification for conducting the largest orchestra in the world (over 12,000 musicians) in November 2021.',

        press_title: 'Media & Press',
        press_intro: 'Four stories, one legacy: from the heart of El Sistema to Carnegie Hall, Vatican City and global recognition.',
        press_cta: 'Read feature',
        press_m0: 'August 2024',
        press_h0: 'Andrés David Ascanio named Glenn Gould Protégé Prize Laureate at Carnegie Hall',
        press_p0: 'During the Glenn Gould Prize ceremony honoring Gustavo Dudamel in New York, Ascanio was recognized for his international artistic leadership and musical excellence.',
        press_m1: 'World Milestone · 2021',
        press_h1: 'The baton leading the largest orchestra in the world',
        press_p1: 'Over 12,000 musicians gathered in Caracas to perform Tchaikovsky’s Marche Slave under his direction, officially winning the Guinness World Record for El Sistema.',
        press_m2: 'Latin GRAMMY · 2022',
        press_h2: 'Latin GRAMMY for Best Instrumental Album with “Gerry Weil Sinfónico”',
        press_p2: 'The Latin Recording Academy honored Ascanio’s orchestral direction alongside legendary Venezuelan jazz pianist Gerry Weil.',
        press_m3: 'Interview',
        press_h3: '“I have belonged to El Sistema and to music practically since before I was born”',
        press_p3: 'An intimate conversation on his mentorship under Maestro José Antonio Abreu, his educational calling, and the symphonic future of Venezuela.',

        schedule_title: 'Schedule of Events',
        tab_upcoming: 'Upcoming',
        tab_past: 'Historic Archive',
        schedule_view_rep: 'View Repertoire',
        schedule_hide_rep: 'Hide Repertoire',
        schedule_btn: 'Details',
        schedule_tickets_soon: 'Official Season',
        past_done: 'Performed',
        past_intro: 'Selected symphonic milestones, international tours and landmark seasons conducted by Andrés David Ascanio.',
        past_teaser_label: 'Historic archive',
        past_teaser_title: 'Explore {n} historic performances',
        past_teaser_sub: 'Includes the 2021 Guinness World Record, Vatican City 2019 and Turkey Tour 2024',

        media_title: 'Multimedia',
        media_sub1: 'Video Library & Highlighted Performances',
        media_sub2: 'Discography & Recordings',
        yt_watch: 'Watch on YouTube',
        vid_1_c: 'P. I. Tchaikovsky · 2021',
        vid_1_t: 'Marche Slave — Guinness World Record',
        vid_1_e: 'The World’s Largest Orchestra (12,000+ musicians) · El Sistema',
        vid_2_c: 'Sibelius · Tchaikovsky · 2025',
        vid_2_t: 'Symphonic Season · Sala Simón Bolívar',
        vid_2_e: 'Simón Bolívar Symphony Orchestra of Venezuela · Caracas',
        vid_3_t: 'Gerry Weil Sinfónico — Latin GRAMMY Winner',
        vid_3_e: 'Simón Bolívar Symphony Orchestra of Venezuela & Gerry Weil',
        vid_4_t: 'Mozart’s “Idomeneo” & Vatican City Concert',
        vid_4_e: 'Simón Bolívar Symphony Orchestra & Simón Bolívar National Choir',
        vid_4_b: 'ARCHIVE',
        disc_1_aw: '✦ Latin GRAMMY 2022',
        disc_1_m: 'Conductor · Best Instrumental Album',
        disc_1_d: 'Landmark symphonic recording uniting jazz master Gerry Weil with the orchestral brilliance of the Simón Bolívar Symphony Orchestra under Andrés David Ascanio.',
        disc_2_aw: '✦ International Label',
        disc_2_m: 'Trumpet Section · Recordings with Gustavo Dudamel',
        disc_2_d: 'Featured on acclaimed international Deutsche Grammophon releases by the Simón Bolívar Symphony Orchestra under Gustavo Dudamel, Claudio Abbado, and Sir Simon Rattle.',
        brand_kicker: 'Official Identity · Press Kit',
        brand_title: 'Minimalist “ADA” Monogram',
        brand_desc: 'Crafted in quiet-luxury Swiss editorial restraint over midnight philharmonic navy, the flat geometric monogram intertwines the initials A·D·A in ivory and satin champagne bronze, crossed by a single slender baton line. Available in pure vector format for concert programs, festivals, and press.',
        brand_dl1: 'Download Official SVG',
        brand_dl2: 'ADA Monogram',

        contact_title: 'Contact & Booking',
        contact_mgmt: 'Management & Representation',
        contact_scope: 'Guest Conducting · Symphonic Projects · Masterclasses · Press',
        contact_e1_t: 'Booking & International Engagements',
        contact_e1_r: 'Artistic Representation Office',
        contact_e2_t: 'Academic Direction & Press',
        contact_e2_r: 'El Sistema · Simón Bolívar Symphony Orchestra · Caracas',
        contact_copy: 'Copy',
        contact_copied: 'Copied!',
        contact_form_title: 'Direct Inquiry',
        form_name: 'Name / Institution',
        form_email: 'Email Address',
        form_topic: 'Inquiry Type',
        topic_1: 'Guest Conducting / Booking',
        topic_2: 'Masterclass / Educational Project',
        topic_3: 'Press & Interviews',
        topic_4: 'Special Projects',
        form_msg: 'Message',
        form_send: 'Send Message',
        ph_name: 'Orchestra, Festival or Publication',
        ph_email: 'name@institution.com',
        ph_msg: 'Tentative dates, repertoire or project details...',
        form_sent_ok: 'Thank you for your inquiry. Your message is ready for Andrés David Ascanio’s representation team.',
        form_mailto_cta: 'Open in email client →',

        pager_prev: 'Previous',
        pager_next: 'Next',
        footer_text: '© 2026 Andrés David Ascanio Abreu. All rights reserved.',
        km_label: 'Design & development'
    }
};

/* ==========================================================================
   2. AGENDA DE CONCIERTOS (PRÓXIMOS + ARCHIVO HISTÓRICO REAL)
   ========================================================================== */
const CONCERTS = [
    {
        dateStr: '2026-12-19',
        dayText: '19',
        title_es: 'Gala Sinfónica de Fin de Año · OSSBV',
        title_en: 'Year-End Symphonic Gala · SBSO',
        dateDisplay_es: '19 dic. 2026 | Sala Simón Bolívar, Caracas',
        dateDisplay_en: 'Dec 19, 2026 | Sala Simón Bolívar, Caracas',
        role_es: 'Director Asociado · Orquesta Sinfónica Simón Bolívar de Venezuela',
        role_en: 'Associate Conductor · Simón Bolívar Symphony Orchestra of Venezuela',
        program_es: '<strong>Programa:</strong><br>• P. I. Chaikovski — <em>Obertura-Fantasía Romeo y Julieta</em><br>• Antonio Estévez — <em>Mediodía en el Llano</em><br>• Inocente Carreño — <em>Margariteña</em>',
        program_en: '<strong>Program:</strong><br>• P. I. Tchaikovsky — <em>Romeo and Juliet Fantasy Overture</em><br>• Antonio Estévez — <em>Mediodía en el Llano</em><br>• Inocente Carreño — <em>Margariteña</em>',
        link: 'https://sinfonicasimonbolivar.com'
    },
    {
        dateStr: '2027-02-12',
        dayText: '12',
        title_es: 'Concierto Aniversario de El Sistema',
        title_en: 'El Sistema Anniversary Concert',
        dateDisplay_es: '12 feb. 2027 | Centro Nacional de Acción Social por la Música, Caracas',
        dateDisplay_en: 'Feb 12, 2027 | National Center for Social Action through Music, Caracas',
        role_es: 'Director · Orquesta Sinfónica Simón Bolívar & Coro Nacional',
        role_en: 'Conductor · Simón Bolívar Symphony Orchestra & National Choir',
        program_es: '<strong>Programa:</strong><br>• Jean Sibelius — <em>Sinfonía N.º 2 en Re mayor, Op. 43</em><br>• Giancarlo Castro D’Addona — <em>Obra Sinfónica Contemporánea</em>',
        program_en: '<strong>Program:</strong><br>• Jean Sibelius — <em>Symphony No. 2 in D major, Op. 43</em><br>• Giancarlo Castro D’Addona — <em>Contemporary Symphonic Work</em>',
        link: 'https://elsistema.org.ve'
    },
    {
        dateStr: '2027-04-17',
        dayText: '17',
        title_es: 'Gala Lírica y Sinfónica de Primavera',
        title_en: 'Spring Operatic & Symphonic Gala',
        dateDisplay_es: '17 abr. 2027 | Sala Simón Bolívar, Caracas',
        dateDisplay_en: 'Apr 17, 2027 | Sala Simón Bolívar, Caracas',
        role_es: 'Director Asociado · Orquesta Sinfónica Simón Bolívar',
        role_en: 'Associate Conductor · Simón Bolívar Symphony Orchestra',
        program_es: '<strong>Programa:</strong><br>• W. A. Mozart — <em>Selección de Idomeneo</em><br>• Giacomo Puccini — <em>Intermezzi y escenas líricas</em>',
        program_en: '<strong>Program:</strong><br>• W. A. Mozart — <em>Selections from Idomeneo</em><br>• Giacomo Puccini — <em>Intermezzi & Operatic Scenes</em>',
        link: ''
    },
    /* Archivo histórico real */
    {
        dateStr: '2026-05-16',
        dayText: '16',
        title_es: 'Temporada Sinfónica: Sibelius, Chaikovski & Compositores Contemporáneos',
        title_en: 'Symphonic Season: Sibelius, Tchaikovsky & Contemporary Composers',
        dateDisplay_es: 'Temporada 2025–2026 | Sala Simón Bolívar, Caracas',
        dateDisplay_en: '2025–2026 Season | Sala Simón Bolívar, Caracas',
        role_es: 'Director Asociado · Orquesta Sinfónica Simón Bolívar de Venezuela',
        role_en: 'Associate Conductor · Simón Bolívar Symphony Orchestra of Venezuela',
        program_es: '<strong>Repertorio destacado:</strong> Obras sinfónicas de Jean Sibelius, P. I. Chaikovski, Giancarlo Castro D’Addona, Matías Azpúrua y gala sinfónica homenaje a John Williams.',
        program_en: '<strong>Highlighted repertoire:</strong> Symphonic works by Jean Sibelius, P. I. Tchaikovsky, Giancarlo Castro D’Addona, Matías Azpúrua, and John Williams film music gala.'
    },
    {
        dateStr: '2024-10-18',
        dayText: '18',
        title_es: 'Gira Internacional en Turquía · Ankara',
        title_en: 'International Tour in Turkey · Ankara',
        dateDisplay_es: 'Octubre 2024 | Ankara, Turquía',
        dateDisplay_en: 'October 2024 | Ankara, Turkey',
        role_es: 'Director · Orquesta Sinfónica Simón Bolívar de Venezuela',
        role_en: 'Conductor · Simón Bolívar Symphony Orchestra of Venezuela',
        program_es: '<strong>Programa:</strong> Repertorio sinfónico europeo, latinoamericano y venezolano junto al maestro Christian Vásquez.',
        program_en: '<strong>Program:</strong> European, Latin American, and Venezuelan symphonic repertoire alongside Maestro Christian Vásquez.'
    },
    {
        dateStr: '2024-08-15',
        dayText: '15',
        title_es: 'Ceremonia del Glenn Gould Prize · Carnegie Hall',
        title_en: 'Glenn Gould Prize Ceremony · Carnegie Hall',
        dateDisplay_es: 'Agosto 2024 | Carnegie Hall, Nueva York',
        dateDisplay_en: 'August 2024 | Carnegie Hall, New York',
        role_es: 'Galardonado · Glenn Gould Protégé Prize',
        role_en: 'Laureate · Glenn Gould Protégé Prize',
        program_es: '<strong>Distinción:</strong> Nombrado por Gustavo Dudamel como ganador del prestigioso Glenn Gould Protégé Prize.',
        program_en: '<strong>Distinction:</strong> Named by Gustavo Dudamel as recipient of the prestigious Glenn Gould Protégé Prize.'
    },
    {
        dateStr: '2021-11-13',
        dayText: '13',
        title_es: 'Concierto Récord Guinness: La Orquesta Más Grande del Mundo',
        title_en: 'Guinness World Record Concert: World’s Largest Orchestra',
        dateDisplay_es: '13 nov. 2021 | Patio de Honor de las Academias, Caracas',
        dateDisplay_en: 'Nov 13, 2021 | Patio de Honor de las Academias, Caracas',
        role_es: 'Director en el Podio Principal · 12.000+ Músicos de El Sistema',
        role_en: 'Principal Podium Conductor · 12,000+ Musicians of El Sistema',
        program_es: '<strong>Obra certificada:</strong><br>• P. I. Chaikovski — <em>Marcha Eslava, Op. 31</em>',
        program_en: '<strong>Certified work:</strong><br>• P. I. Tchaikovsky — <em>Marche Slave, Op. 31</em>'
    },
    {
        dateStr: '2019-03-08',
        dayText: '08',
        title_es: 'Concierto Histórico en la Ciudad del Vaticano',
        title_en: 'Historic Concert at Vatican City',
        dateDisplay_es: 'Marzo 2019 | Ciudad del Vaticano, Santa Sede',
        dateDisplay_en: 'March 2019 | Vatican City, Holy See',
        role_es: 'Director · Orquesta Sinfónica Simón Bolívar de Venezuela',
        role_en: 'Conductor · Simón Bolívar Symphony Orchestra of Venezuela',
        program_es: '<strong>Evento:</strong> Conferencia Internacional sobre Religiones y Objetivos de Desarrollo Sostenible.',
        program_en: '<strong>Event:</strong> International Conference on Religions and the Sustainable Development Goals.'
    },
    {
        dateStr: '2018-12-09',
        dayText: '09',
        title_es: 'Ópera «Idomeneo» de W. A. Mozart',
        title_en: 'W. A. Mozart’s Opera “Idomeneo”',
        dateDisplay_es: 'Diciembre 2018 | Sala Simón Bolívar, Caracas',
        dateDisplay_en: 'December 2018 | Sala Simón Bolívar, Caracas',
        role_es: 'Director Musical · OSSBV & Coro Nacional Simón Bolívar',
        role_en: 'Music Director · SBSO & Simón Bolívar National Choir',
        program_es: '<strong>Obra completa:</strong><br>• Wolfgang Amadeus Mozart — <em>Idomeneo, Re di Creta, K. 366</em>',
        program_en: '<strong>Complete work:</strong><br>• Wolfgang Amadeus Mozart — <em>Idomeneo, Re di Creta, K. 366</em>'
    }
];

/* ==========================================================================
   3. TRADUCCIÓN DINÁMICA ES / EN
   ========================================================================== */
function applyLanguage() {
    const L = i18n[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (L[key] !== undefined) {
            el.innerHTML = L[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (L[key] !== undefined) {
            el.setAttribute('placeholder', L[key]);
        }
    });

    document.querySelectorAll('.lang-text-label').forEach(el => {
        el.textContent = currentLang === 'es' ? 'ES / EN' : 'EN / ES';
    });

    // Actualizar botón Leer más de biografía si está abierto
    const bioContent = document.getElementById('bio-content');
    const bioBtnSpan = document.querySelector('#bio-toggle span');
    if (bioContent && bioBtnSpan) {
        bioBtnSpan.textContent = bioContent.classList.contains('collapsed') ? L.bio_more : L.bio_less;
    }

    // Actualizar separador de miles en la cifra de 12.000+ / 12,000+ según idioma
    const musEl = document.getElementById('stat-musicians');
    if (musEl) {
        const sep = currentLang === 'es' ? '.' : ',';
        musEl.dataset.sep = sep;
        if (statsAnimated) musEl.textContent = `12${sep}000+`;
    }

    renderHomeQuotes();
    updateQuoteDisplay();
    renderHomeNextConcert();
    renderSchedule();
    updatePager();
    updateDocumentTitle();
}

function toggleLanguage(e) {
    if (e) e.preventDefault();
    currentLang = currentLang === 'es' ? 'en' : 'es';
    applyLanguage();
}

/* ==========================================================================
   4. NAVEGACIÓN SPA CON TRANSICIÓN CINEMATOGRÁFICA (#ptz)
   ========================================================================== */
function pageLabel(id) {
    const map = {
        home: 'nav_home',
        about: 'nav_about',
        press: 'nav_press',
        schedule: 'nav_schedule',
        multimedia: 'nav_media',
        contact: 'nav_contact'
    };
    return i18n[currentLang][map[id]] || id;
}

function getPageFromHash() {
    const h = (location.hash || '').replace('#', '').toLowerCase();
    return PAGES.includes(h) ? h : 'home';
}

function updateDocumentTitle() {
    const base = currentLang === 'es'
        ? 'Andrés David Ascanio | Director de Orquesta'
        : 'Andrés David Ascanio | Orchestra Conductor';
    document.title = currentPage === 'home' ? base : `${pageLabel(currentPage)} | Andrés David Ascanio`;
}

function updatePager() {
    const idx = PAGES.indexOf(currentPage);
    const prevEl = document.getElementById('pager-prev');
    const nextEl = document.getElementById('pager-next');
    const countEl = document.getElementById('pager-count');
    const prevName = document.getElementById('pager-prev-name');
    const nextName = document.getElementById('pager-next-name');

    if (countEl) countEl.textContent = `${String(idx + 1).padStart(2, '0')} / 0${PAGES.length}`;

    if (prevEl && prevName) {
        if (idx > 0) {
            prevEl.classList.remove('hidden-pager');
            prevEl.href = '#' + PAGES[idx - 1];
            prevName.textContent = pageLabel(PAGES[idx - 1]);
        } else {
            prevEl.classList.add('hidden-pager');
        }
    }

    if (nextEl && nextName) {
        if (idx < PAGES.length - 1) {
            nextEl.classList.remove('hidden-pager');
            nextEl.href = '#' + PAGES[idx + 1];
            nextName.textContent = pageLabel(PAGES[idx + 1]);
        } else {
            nextEl.classList.add('hidden-pager');
        }
    }
}

function splitSectionTitle(sec) {
    if (!sec) return;
    const h2 = sec.querySelector('.section-content > h2');
    if (!h2) return;
    const text = h2.textContent.trim();
    if (!text) return;
    const words = text.split(/\s+/);
    h2.innerHTML = words.map((w, i) => `<span class="w"><span style="--wi:${i}">${w}</span></span>`).join(' ');
}

function runTransitionSparks(cv) {
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = W / 2;
    const cy = H / 2;
    const count = W < 760 ? 36 : 64;
    const P = Array.from({ length: count }, (_, i) => {
        const angle = -0.56 + (Math.random() - 0.5) * 2.4;
        const speed = 1.6 + Math.random() * 6.5;
        return {
            x: cx + (Math.random() - 0.5) * 140,
            y: cy + (Math.random() - 0.5) * 90,
            vx: Math.cos(angle) * speed * (i % 2 === 0 ? 1 : -1),
            vy: Math.sin(angle) * speed * (i % 2 === 0 ? 1 : -1),
            r: 0.7 + Math.random() * 1.6,
            life: 1,
            decay: 0.016 + Math.random() * 0.022,
            color: i % 3 === 0 ? '#A5C0E8' : '#E6CCB8'
        };
    });

    const t0 = performance.now();
    (function frame(now) {
        c.clearRect(0, 0, W, H);
        let alive = 0;
        P.forEach(p => {
            if (p.life <= 0) return;
            alive++;
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.985;
            p.vy *= 0.985;
            p.life -= p.decay;
            c.globalAlpha = Math.max(0, p.life * 0.85);
            c.strokeStyle = p.color;
            c.lineWidth = p.r;
            c.beginPath();
            c.moveTo(p.x, p.y);
            c.lineTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6);
            c.stroke();
        });
        if (alive && now - t0 < 1050) requestAnimationFrame(frame);
        else c.clearRect(0, 0, W, H);
    })(t0);
}

function activatePage(id) {
    currentPage = id;
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.toggle('active', sec.id === id);
    });
    document.querySelectorAll('nav a, .mobile-menu-links a').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === '#' + id);
    });
    updatePager();
    updateDocumentTitle();
    window.scrollTo(0, 0);
    updateScrollProgress();
    syncMobileIgButton();

    const activeSec = document.getElementById(id);
    if (activeSec) {
        if (id !== 'home') splitSectionTitle(activeSec);
        activeSec.querySelectorAll('.section-content > *').forEach((ch, i) => {
            ch.style.setProperty('--pi', Math.min(i, 8));
        });
        activeSec.classList.remove('entering');
        void activeSec.offsetWidth;
        activeSec.classList.add('entering');
        refreshScrollReveal(activeSec);
    }

    if (id === 'home') {
        setTimeout(checkHomeStatsVisible, 220);
    }
}

function showPage(id, withTransition = true) {
    if (!PAGES.includes(id)) id = 'home';
    if (!withTransition) {
        activatePage(id);
        return;
    }
    if (id === currentPage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    if (isNavigating) return;

    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
        activatePage(id);
        return;
    }

    isNavigating = true;
    let pz = document.getElementById('ptz');
    if (!pz) {
        pz = document.createElement('div');
        pz.id = 'ptz';
        pz.setAttribute('aria-hidden', 'true');
        pz.innerHTML = `
            <div class="pz-top"></div>
            <div class="pz-bot"></div>
            <div class="pz-baton-flash"></div>
            <canvas class="pz-sparks"></canvas>
            <div class="pz-center">
                <div class="pz-num"></div>
                <div class="pz-logo"><img src="assets/logo-emblema.svg" alt=""></div>
                <div class="pz-name"></div>
                <div class="pz-kicker"></div>
            </div>
        `;
        document.body.appendChild(pz);
    }

    const idx = PAGES.indexOf(id) + 1;
    const numStr = String(idx).padStart(2, '0');
    pz.querySelector('.pz-num').textContent = numStr;
    pz.querySelector('.pz-name').textContent = pageLabel(id);
    pz.querySelector('.pz-kicker').textContent = `${numStr}  /  0${PAGES.length}`;
    pz.className = 'run in';
    runTransitionSparks(pz.querySelector('.pz-sparks'));

    setTimeout(() => {
        activatePage(id);
        pz.className = 'run out';
        setTimeout(() => {
            pz.className = '';
            isNavigating = false;
        }, 760);
    }, 440);
}

/* Interceptar enlaces internos a páginas */
document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = a.getAttribute('href').slice(1);
    if (PAGES.includes(target)) {
        e.preventDefault();
        if (target !== currentPage) history.pushState(null, '', '#' + target);
        showPage(target, true);
    }
});

window.addEventListener('popstate', () => showPage(getPageFromHash(), true));

/* ==========================================================================
   5. MENÚ MÓVIL, HEADER SCROLL Y PARALLAX HERO
   ========================================================================== */
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (!menu) return;
    const isOpen = menu.classList.toggle('open');
    document.body.classList.toggle('menu-open', isOpen);
    menu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
}

function syncHeaderHeight() {
    const hdr = document.getElementById('main-header');
    if (!hdr) return;
    const h = hdr.offsetHeight;
    document.documentElement.style.setProperty('--hdr-live', h + 'px');
    document.documentElement.style.setProperty('--header-h', h + 'px');
}

function updateScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
}

function revealAboveViewport() {
    const active = document.getElementById(currentPage);
    if (!active) return;
    active.querySelectorAll('.rv:not(.in)').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
            el.classList.add('in');
        }
    });
}

function syncMobileIgButton() {
    const hide = window.innerWidth <= 860 && currentPage === 'home' && window.scrollY < 160;
    document.body.classList.toggle('hide-ig', hide);
}

window.addEventListener('scroll', () => {
    const hdr = document.getElementById('main-header');
    if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 36);
    updateScrollProgress();
    revealAboveViewport();
    syncMobileIgButton();
    checkHomeStatsVisible();
    updateAboutChipsOnScroll();
}, { passive: true });

window.addEventListener('resize', syncHeaderHeight);

/* Parallax sutil del Hero en escritorio */
document.addEventListener('mousemove', (e) => {
    if (currentPage !== 'home' || window.innerWidth <= 860) return;
    const img = document.getElementById('hero-bg-photo');
    if (!img) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -14;
    const y = (e.clientY / window.innerHeight - 0.5) * -10;
    img.style.transform = `scale(1.04) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
});

/* ==========================================================================
   6. CONTADORES ANIMADOS EN HOME (#home-stats)
   ========================================================================== */
let statsAnimated = false;
function checkHomeStatsVisible() {
    if (statsAnimated || currentPage !== 'home') return;
    const box = document.getElementById('home-stats');
    if (!box) return;
    const rect = box.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
        statsAnimated = true;
        box.classList.add('in');
        box.querySelectorAll('b[data-count]').forEach((el, idx) => {
            const to = Number(el.dataset.count);
            const sep = el.dataset.sep || '';
            const suf = el.dataset.suf || '';
            const plain = el.dataset.plain;
            const from = plain ? to - 24 : 0;
            const t0 = performance.now() + idx * 140;
            const D = 1500;
            const fmt = (n) => sep ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n);
            (function tick(now) {
                const k = Math.min(1, Math.max(0, (now - t0) / D));
                const ease = 1 - Math.pow(1 - k, 4);
                el.textContent = fmt(Math.round(from + (to - from) * ease)) + suf;
                if (k < 1) requestAnimationFrame(tick);
            })(performance.now());
        });
    }
}

/* ==========================================================================
   7. TESTIMONIOS ROTATIVOS (HOME & BIOGRAFÍA + MODAL)
   ========================================================================== */
let hqIndex = 0;
let hqTimer = null;
let hqPaused = false;
let bioQuoteIndex = 0;

function renderHomeQuotes() {
    const stage = document.getElementById('hq-stage');
    const dots = document.getElementById('hq-dots');
    if (!stage || !dots) return;
    const list = i18n[currentLang].quotes;

    stage.innerHTML = list.map((q, i) => `
        <blockquote class="hq-item${i === hqIndex ? ' active' : ''}">
            <p>${q.text}</p>
            <cite>${q.auth}</cite>
        </blockquote>
    `).join('');

    dots.innerHTML = list.map((_, i) => `
        <button class="hq-dot${i === hqIndex ? ' active' : ''}" onclick="goHomeQuote(${i})" aria-label="Cita ${i + 1}"></button>
    `).join('');
}

function goHomeQuote(i) {
    const total = i18n[currentLang].quotes.length;
    hqIndex = ((i % total) + total) % total;
    renderHomeQuotes();
    restartHqTimer();
}

function stepHomeQuote(dir) {
    goHomeQuote(hqIndex + dir);
}

function pauseHomeQuotes(p) {
    hqPaused = p;
    if (p) clearInterval(hqTimer);
    else restartHqTimer();
}

function restartHqTimer() {
    clearInterval(hqTimer);
    if (!hqPaused) {
        hqTimer = setInterval(() => goHomeQuote(hqIndex + 1), 6500);
    }
}

function updateQuoteDisplay() {
    const list = i18n[currentLang].quotes;
    const q = list[bioQuoteIndex % list.length];
    const tEl = document.getElementById('dynamic-quote-text');
    const aEl = document.getElementById('dynamic-quote-auth');
    const dotsEl = document.getElementById('quote-dots');
    if (tEl) tEl.textContent = q.text;
    if (aEl) aEl.textContent = q.auth;
    if (dotsEl) {
        dotsEl.innerHTML = list.map((_, i) => {
            const st = i === bioQuoteIndex ? 'active' : (i < bioQuoteIndex ? 'passed' : '');
            return `<div class="quote-progress-bar ${st}" onclick="goToQuote(${i}, event)"><div class="fill"></div></div>`;
        }).join('');
    }
}

function changeQuote(step, e) {
    if (e) e.stopPropagation();
    const total = i18n[currentLang].quotes.length;
    bioQuoteIndex = ((bioQuoteIndex + step) % total + total) % total;
    updateQuoteDisplay();
}

function goToQuote(idx, e) {
    if (e) e.stopPropagation();
    bioQuoteIndex = idx;
    updateQuoteDisplay();
}

function openQuoteModal() {
    const modal = document.getElementById('quoteModal');
    const q = i18n[currentLang].quotes[bioQuoteIndex];
    if (!modal || !q) return;
    document.getElementById('modal-quote-text').textContent = q.text;
    document.getElementById('modal-quote-auth').textContent = q.auth;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeQuoteModal(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains('close-modal')) return;
    const modal = document.getElementById('quoteModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
}

/* ==========================================================================
   8. BIOGRAFÍA: LEER MÁS + CHIPS ACTIVOS
   ========================================================================== */
function toggleBio() {
    const content = document.getElementById('bio-content');
    const btn = document.getElementById('bio-toggle');
    if (!content || !btn) return;
    const isCollapsed = content.classList.toggle('collapsed');
    btn.classList.toggle('open', !isCollapsed);
    btn.querySelector('span').textContent = isCollapsed ? i18n[currentLang].bio_more : i18n[currentLang].bio_less;
}

function updateAboutChipsOnScroll() {
    if (currentPage !== 'about') return;
    const chips = document.querySelectorAll('#about-chips a');
    let activeId = 'bio-top';
    chips.forEach(chip => {
        const target = document.getElementById(chip.dataset.chip);
        if (target && target.getBoundingClientRect().top <= 200) {
            activeId = chip.dataset.chip;
        }
    });
    chips.forEach(c => c.classList.toggle('on', c.dataset.chip === activeId));
}

/* ==========================================================================
   9. AGENDA DINÁMICA (PRÓXIMOS + ARCHIVO HISTÓRICO)
   ========================================================================== */
function localDate(str) { return new Date(str + 'T00:00:00'); }
function todayLocal() { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
function isPastConcert(c) { return localDate(c.dateStr) < todayLocal(); }

function renderHomeNextConcert() {
    const box = document.getElementById('home-next-concert');
    if (!box) return;
    const L = i18n[currentLang];
    const upcoming = CONCERTS.filter(c => !isPastConcert(c)).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    const next = upcoming[0] || CONCERTS[0];
    const d = localDate(next.dateStr);
    const title = currentLang === 'es' ? next.title_es : next.title_en;
    const when = currentLang === 'es' ? next.dateDisplay_es : next.dateDisplay_en;
    const role = currentLang === 'es' ? next.role_es : next.role_en;

    box.innerHTML = `
        <div class="next-concert">
            <div class="nc-date">
                <span class="nc-month">${L.home_months[d.getMonth()]}</span>
                <span class="nc-day">${next.dayText}</span>
                <span class="nc-year">${d.getFullYear()}</span>
            </div>
            <div class="nc-body">
                <h3>${title}</h3>
                <p class="nc-when">${when}</p>
                <p class="nc-role">${role}</p>
                <div class="nc-actions">
                    <a href="#schedule" class="btn">${L.home_all_events}</a>
                    <a href="#contact" class="btn btn-outline">${L.nav_contact}</a>
                </div>
            </div>
        </div>
    `;
}

function buildEventCard(c, isPast) {
    const L = i18n[currentLang];
    const d = localDate(c.dateStr);
    const title = currentLang === 'es' ? c.title_es : c.title_en;
    const when = currentLang === 'es' ? c.dateDisplay_es : c.dateDisplay_en;
    const role = currentLang === 'es' ? c.role_es : c.role_en;
    const prog = currentLang === 'es' ? c.program_es : c.program_en;

    const actionHtml = isPast
        ? `<span class="past-tag">${L.past_done}</span>`
        : (c.link
            ? `<a href="${c.link}" target="_blank" rel="noopener" class="btn btn-outline" style="padding:9px 16px;font-size:0.68rem;" onclick="event.stopPropagation()">${L.schedule_btn}</a>`
            : `<span class="ticket-status-btn" onclick="event.stopPropagation()">${L.schedule_tickets_soon}</span>`);

    return `
        <div class="event-item${isPast ? ' past' : ''}" onclick="toggleEventAccordion(this)">
            <div class="event-top">
                <div class="ev-date">
                    <span class="ev-m">${L.home_months[d.getMonth()]}</span>
                    <span class="ev-d">${c.dayText}</span>
                    <span class="ev-y">${d.getFullYear()}</span>
                </div>
                <div class="event-main">
                    <h3>${title}</h3>
                    <div class="event-date-line">${when}</div>
                    <div class="event-role-line">${role}</div>
                </div>
                <div class="event-details-group">
                    ${prog ? `<div class="repertoire-trigger-btn"><span>${L.schedule_view_rep}</span><svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></div>` : ''}
                    ${actionHtml}
                </div>
            </div>
            ${prog ? `<div class="event-program">${prog}</div>` : ''}
        </div>
    `;
}

function renderSchedule() {
    const container = document.getElementById('dynamic-schedule-container');
    if (!container) return;
    const L = i18n[currentLang];
    const upcoming = CONCERTS.filter(c => !isPastConcert(c)).sort((a, b) => a.dateStr.localeCompare(b.dateStr));
    const past = CONCERTS.filter(c => isPastConcert(c)).sort((a, b) => b.dateStr.localeCompare(a.dateStr));

    // Agrupar archivo por año
    const byYear = {};
    past.forEach(c => {
        const y = localDate(c.dateStr).getFullYear();
        if (!byYear[y]) byYear[y] = [];
        byYear[y].push(c);
    });
    const sortedYears = Object.keys(byYear).sort((a, b) => b - a);

    const teaserTitle = L.past_teaser_title.replace('{n}', past.length);

    container.innerHTML = `
        <div class="sched-tabs" role="tablist">
            <button role="tab" class="sched-tab${scheduleTab === 'up' ? ' on' : ''}" onclick="setScheduleTab('up')">
                <span>${L.tab_upcoming}</span><b>${upcoming.length}</b>
            </button>
            <button role="tab" class="sched-tab${scheduleTab === 'past' ? ' on' : ''}" onclick="setScheduleTab('past')">
                <span>${L.tab_past}</span><b>${past.length}</b>
            </button>
        </div>

        <div class="sched-panel${scheduleTab === 'up' ? ' on' : ''}">
            <div class="event-list">
                ${upcoming.map(c => buildEventCard(c, false)).join('')}
            </div>
            <button class="past-teaser" onclick="setScheduleTab('past', true)">
                <span class="pt-icon">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 7v5l3 2M21 12a9 9 0 1 1-3-6.7M21 4v4h-4"/></svg>
                </span>
                <span class="pt-text">
                    <small>${L.past_teaser_label}</small>
                    <strong>${teaserTitle}</strong>
                    <em>${L.past_teaser_sub}</em>
                </span>
                <span class="pt-arrow">&rarr;</span>
            </button>
        </div>

        <div class="sched-panel${scheduleTab === 'past' ? ' on' : ''}">
            <p class="past-intro">${L.past_intro}</p>
            ${sortedYears.map(y => `
                <div class="past-year"><span>${y}</span><i>${byYear[y].length}</i></div>
                <div class="event-list">${byYear[y].map(c => buildEventCard(c, true)).join('')}</div>
            `).join('')}
        </div>
    `;
}

function setScheduleTab(tab, scrollTop) {
    scheduleTab = tab;
    renderSchedule();
    if (scrollTop) {
        const tabs = document.querySelector('.sched-tabs');
        if (tabs) tabs.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function toggleEventAccordion(el) {
    const isOpen = el.classList.toggle('open');
    const lbl = el.querySelector('.repertoire-trigger-btn span');
    if (lbl) {
        lbl.textContent = isOpen ? i18n[currentLang].schedule_hide_rep : i18n[currentLang].schedule_view_rep;
    }
}

/* ==========================================================================
   10. CARRUSEL 3D INTERACTIVO DE PRENSA + POLVO DORADO EN CANVAS
   ========================================================================== */
function initPress3D() {
    const root = document.getElementById('px');
    if (!root) return;
    const slides = [...root.querySelectorAll('.px-slide')];
    const imgs = [...root.querySelectorAll('.px-img img')];
    const thumbs = [...root.querySelectorAll('.px-thumb')];
    const media = document.getElementById('px-media');
    const amb = document.getElementById('px-ambient');
    const cnt = document.getElementById('px-count');
    const N = slides.length;

    // Miniaturas y fondos ambientales
    thumbs.forEach((t, k) => {
        if (imgs[k]) t.querySelector('.px-tim').style.backgroundImage = `url(${imgs[k].src})`;
    });
    amb.innerHTML = imgs.map((im, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url(${im.src})"></div>`).join('');

    // Versión móvil: tarjetas deslizables con scroll-snap + contador y pista táctil
    if (window.matchMedia('(max-width: 860px)').matches) {
        root.classList.add('pm-on');
        const wrapEl = document.createElement('div');
        wrapEl.className = 'pm';

        const topBar = document.createElement('div');
        topBar.className = 'pm-topbar';
        topBar.innerHTML = `
            <span class="pm-swipe-hint" data-i18n="drag_hint">${i18n[currentLang].drag_hint}</span>
            <span class="pm-counter" id="pm-counter"><b>01</b> / 0${N}</span>
        `;

        const track = document.createElement('div');
        track.className = 'pm-track';

        slides.forEach((sl, i) => {
            const a = sl.querySelector('.px-cta');
            const card = document.createElement('article');
            card.className = 'pm-card' + (i === 0 ? ' on' : '');
            const ph = document.createElement('a');
            ph.className = 'pm-ph';
            ph.href = a.href;
            ph.target = '_blank';
            ph.rel = 'noopener';
            ph.innerHTML = `<img src="${imgs[i].src}" alt=""><span class="pm-n">0${i + 1}</span>`;
            const body = document.createElement('div');
            body.className = 'pm-body';
            ['.px-out', '.px-h', '.px-dek', '.px-cta'].forEach(sel => {
                const el = sl.querySelector(sel);
                if (el) body.appendChild(el.cloneNode(true));
            });
            card.appendChild(ph);
            card.appendChild(body);
            track.appendChild(card);
        });

        const dots = document.createElement('div');
        dots.className = 'pm-dots';
        dots.innerHTML = slides.map((_, i) => `<button aria-label="${i + 1}" class="${i === 0 ? 'on' : ''}"></button>`).join('');
        wrapEl.appendChild(topBar);
        wrapEl.appendChild(track);
        wrapEl.appendChild(dots);
        root.appendChild(wrapEl);

        const dotBtns = [...dots.children];
        const cards = [...track.children];
        const counterEl = topBar.querySelector('#pm-counter');
        track.addEventListener('scroll', () => {
            const w = track.firstElementChild.getBoundingClientRect().width + 14;
            const k = Math.max(0, Math.min(N - 1, Math.round(track.scrollLeft / w)));
            dotBtns.forEach((d, j) => d.classList.toggle('on', j === k));
            cards.forEach((c, j) => c.classList.toggle('on', j === k));
            if (counterEl) counterEl.innerHTML = `<b>0${k + 1}</b> / 0${N}`;
        }, { passive: true });
        dotBtns.forEach((d, j) => d.addEventListener('click', () => {
            const w = track.firstElementChild.getBoundingClientRect().width + 14;
            track.scrollTo({ left: j * w, behavior: 'smooth' });
        }));
        return;
    }

    // Escena 3D de escritorio con física de arrastre libre + polvo platino/azul
    const st = document.createElement('div');
    st.className = 'p3';
    const cardsHtml = imgs.map((im, i) => `
        <div class="p3-card" data-i="${i}">
            <div class="p3-face">
                <img src="${im.src}" alt="">
                <div class="p3-tag"><b>0${i + 1}</b><span data-i18n="px_t${i}">${i18n[currentLang]['px_t' + i]}</span></div>
            </div>
            <div class="p3-refl"><img src="${im.src}" alt=""></div>
        </div>
    `).join('');

    st.innerHTML = `
        <div class="p3-cam">
            <div class="p3-floor"></div>
            <div class="p3-ring">${cardsHtml}</div>
        </div>
        <canvas class="p3-dust"></canvas>
        <div class="p3-hint" data-i18n="drag_hint">${i18n[currentLang].drag_hint}</div>
    `;
    media.prepend(st);

    const ring = st.querySelector('.p3-ring');
    const cam = st.querySelector('.p3-cam');
    const cs = [...st.querySelectorAll('.p3-card')];
    const STEP = 36;
    let R = 460, pos = 0, vel = 0, target = null, dragging = false, lastX = 0, lastT = 0, shown = -1;
    ring.style.transform = `translateZ(${-R}px)`;

    const wrap = v => ((v % N) + N) % N;

    function selectInfo(i) {
        slides.forEach((sl, k) => sl.classList.toggle('on', k === i));
        [...amb.children].forEach((d, k) => d.classList.toggle('on', k === i));
        thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
        if (cnt) cnt.innerHTML = `<b>0${i + 1}</b><span>/ 0${N}</span>`;
    }

    function renderRing() {
        cs.forEach((c, k) => {
            let off = k - pos;
            off = ((off % N) + N) % N;
            if (off >= N / 2) off -= N;
            const a = Math.abs(off);
            c.style.transform = `rotateY(${off * STEP}deg) translateZ(${R}px)`;
            c.style.filter = `brightness(${(1 - Math.min(a, 1.5) * 0.46).toFixed(3)}) saturate(${(1 - Math.min(a, 1) * 0.35).toFixed(3)})` + (a > 1.2 ? ` blur(${((a - 1.2) * 3).toFixed(1)}px)` : '');
            c.style.opacity = (a > 1.75 ? Math.max(0, 1 - (a - 1.75) * 2) : 1).toFixed(3);
            c.style.zIndex = String(100 - Math.round(a * 10));
            c.classList.toggle('on', a < 0.5);
        });
        const activeIdx = wrap(Math.round(pos));
        if (activeIdx !== shown) {
            shown = activeIdx;
            selectInfo(activeIdx);
        }
    }

    function goTo(i) {
        let d = i - wrap(pos);
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        target = pos + d;
    }

    cs.forEach(c => c.addEventListener('click', () => {
        if (Math.abs(vel) > 0.004) return;
        goTo(Number(c.dataset.i));
    }));

    thumbs.forEach(t => t.addEventListener('click', () => goTo(Number(t.dataset.i))));
    document.getElementById('px-next').addEventListener('click', () => goTo(wrap(Math.round(pos)) + 1));
    document.getElementById('px-prev').addEventListener('click', () => goTo(wrap(Math.round(pos)) - 1));
    document.addEventListener('keydown', e => {
        const sec = document.getElementById('press');
        if (!sec || !sec.classList.contains('active')) return;
        if (e.key === 'ArrowRight') goTo(wrap(Math.round(pos)) + 1);
        if (e.key === 'ArrowLeft') goTo(wrap(Math.round(pos)) - 1);
    });

    // Arrastre con inercia
    st.addEventListener('pointerdown', e => {
        dragging = true;
        target = null;
        lastX = e.clientX;
        lastT = performance.now();
        vel = 0;
        if (st.setPointerCapture) st.setPointerCapture(e.pointerId);
        st.style.cursor = 'grabbing';
    });
    st.addEventListener('pointermove', e => {
        if (!dragging) return;
        const now = performance.now();
        const dx = e.clientX - lastX;
        pos -= dx / 310;
        const v = (-dx / 310) / Math.max(8, now - lastT) * 16;
        vel = vel * 0.6 + v * 0.4;
        lastX = e.clientX;
        lastT = now;
    });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        st.style.cursor = 'grab';
    };
    st.addEventListener('pointerup', endDrag);
    st.addEventListener('pointercancel', endDrag);

    // Seguimiento sutil de cámara + partículas de polvo dorado
    let mx = 0, my = 0, tx = 0, ty = 0;
    st.addEventListener('mousemove', e => {
        const r = st.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
    });
    st.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

    const cv = st.querySelector('.p3-dust');
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, P = [];
    function resizeCanvas() {
        const r = cv.getBoundingClientRect();
        const d = Math.min(2, window.devicePixelRatio || 1);
        W = r.width || 600;
        H = r.height || 560;
        cv.width = W * d;
        cv.height = H * d;
        ctx.setTransform(d, 0, 0, d, 0, 0);
        P = Array.from({ length: 65 }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            z: 0.25 + Math.random() * 0.75,
            v: 0.08 + Math.random() * 0.22,
            t: Math.random() * Math.PI * 2
        }));
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const pressSec = document.getElementById('press');
    renderRing();

    (function loop() {
        requestAnimationFrame(loop);
        if (!pressSec.classList.contains('active')) return;
        if (!dragging) {
            if (target !== null) {
                const d = target - pos;
                pos += d * 0.13;
                vel = 0;
                if (Math.abs(d) < 0.001) { pos = target; target = null; }
            } else if (Math.abs(vel) > 0.0004) {
                pos += vel;
                vel *= 0.955;
            }
        }
        renderRing();
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;
        cam.style.transform = `rotateY(${(mx * 10).toFixed(2)}deg) rotateX(${(-my * 6).toFixed(2)}deg)`;

        ctx.clearRect(0, 0, W, H);
        P.forEach((p, idx) => {
            p.y -= p.v * p.z;
            p.t += 0.012;
            if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
            const x = p.x + Math.sin(p.t) * 6 - mx * 36 * p.z;
            const y = p.y - my * 22 * p.z;
            ctx.globalAlpha = 0.22 + 0.52 * p.z * (0.6 + 0.4 * Math.sin(p.t * 3));
            ctx.fillStyle = idx % 3 === 0 ? '#A5C0E8' : '#E6CCB8';
            ctx.beginPath();
            ctx.arc(x, y, 0.5 + 1.25 * p.z, 0, Math.PI * 2);
            ctx.fill();
        });
    })();
}

/* ==========================================================================
   11. COPIAR CORREO Y FORMULARIO DE CONTACTO
   ========================================================================== */
function copyToClipboard(text, btn) {
    const done = () => {
        btn.classList.add('copied');
        const orig = i18n[currentLang].contact_copy;
        btn.textContent = i18n[currentLang].contact_copied;
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.textContent = orig;
        }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
        done();
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    const L = i18n[currentLang];
    const name = (document.getElementById('cf-name')?.value || '').trim();
    const email = (document.getElementById('cf-email')?.value || '').trim();
    const topicSelect = document.getElementById('cf-topic');
    const topicText = topicSelect ? topicSelect.options[topicSelect.selectedIndex].text : '';
    const msg = (document.getElementById('cf-msg')?.value || '').trim();

    const subject = encodeURIComponent(`${topicText} — ${name}`);
    const body = encodeURIComponent(`${msg}\n\n—\n${name}\n${email}`);
    const mailHref = `mailto:booking@andresdavidascanio.com?subject=${subject}&body=${body}`;

    const fb = document.getElementById('form-feedback');
    if (fb) {
        fb.innerHTML = `${L.form_sent_ok}<br><a href="${mailHref}">${L.form_mailto_cta}</a>`;
        fb.classList.add('show');
    }
    e.target.reset();
}

/* Accesibilidad global de teclado (Escape cierra modal y menú móvil) */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('quoteModal');
        if (modal && modal.classList.contains('open')) {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
        }
        const menu = document.getElementById('mobileMenu');
        if (menu && menu.classList.contains('open')) {
            toggleMobileMenu();
        }
    }
});

/* Scroll suave compensado para los chips de Biografía */
document.addEventListener('click', (e) => {
    const chip = e.target.closest('#about-chips a[data-chip]');
    if (!chip) return;
    e.preventDefault();
    const target = document.getElementById(chip.dataset.chip);
    if (!target) return;
    const hdr = document.getElementById('main-header')?.offsetHeight || 86;
    const chipsH = document.getElementById('about-chips')?.offsetHeight || 56;
    const y = target.getBoundingClientRect().top + window.scrollY - hdr - chipsH - 14;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
});

/* ==========================================================================
   12. ARRANQUE INICIAL
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    syncHeaderHeight();
    applyLanguage();
    activatePage(getPageFromHash());
    initPress3D();
    restartHqTimer();

    // Obertura: abrir el telón doble cuando termina el dibujo del monograma y revelar el Hero
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sp = document.getElementById('splash-screen');
    if (reduce) {
        if (sp) sp.classList.add('splash-hidden');
        document.body.classList.add('site-ready');
    } else {
        setTimeout(() => {
            if (sp) sp.classList.add('opening');
            setTimeout(() => document.body.classList.add('site-ready'), 160);
            setTimeout(() => {
                if (sp) sp.classList.add('splash-hidden');
            }, 980);
        }, 1150);
    }

    // Rotación suave de citas en biografía
    setInterval(() => {
        if (currentPage === 'about') {
            bioQuoteIndex = (bioQuoteIndex + 1) % i18n[currentLang].quotes.length;
            updateQuoteDisplay();
        }
    }, 8000);

    // Cursor editorial magnético + botones magnéticos + scroll reveal
    initEditorialCursor();
    initMagneticButtons();
    refreshScrollReveal(document.getElementById(currentPage));
});

/* Scroll Reveal coreografiado con escalonado y red de seguridad */
let rvObserver = null;
function refreshScrollReveal(scopeEl) {
    if (!scopeEl) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const selector = '.home-feature > div, .home-stats .hs, .explore-row, .bio-dossier, .cv-card, .event-item, .media-card, .disc-card, .brand-showcase-card, .contact-grid > div';
    const items = [...scopeEl.querySelectorAll(selector)];

    if (reduce || !('IntersectionObserver' in window)) {
        items.forEach(el => { el.classList.remove('rv'); el.classList.add('in'); });
        return;
    }

    if (!rvObserver) {
        rvObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    rvObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    }

    items.forEach((el, idx) => {
        el.classList.add('rv');
        el.classList.remove('in');
        el.style.setProperty('--rv-d', ((idx % 4) * 75) + 'ms');
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92) {
            requestAnimationFrame(() => el.classList.add('in'));
        } else {
            rvObserver.observe(el);
        }
    });
}

/* Micro-física magnética sutil en botones (solo escritorio) */
function initMagneticButtons() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('.btn, .px-arrow, .instagram-floating-btn');
    targets.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect();
            const dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
            const dy = ((e.clientY - r.top) / r.height - 0.5) * 7;
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px, 0)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

function initEditorialCursor() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ring = document.getElementById('cursor-ring');
    const dot = document.getElementById('cursor-dot');
    if (!ring || !dot) return;

    let x = -100, y = -100, rx = -100, ry = -100, visible = false;
    document.addEventListener('mousemove', (e) => {
        x = e.clientX;
        y = e.clientY;
        if (!visible) {
            visible = true;
            ring.classList.add('on');
            dot.classList.add('on');
        }
        dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        visible = false;
        ring.classList.remove('on');
        dot.classList.remove('on');
    });

    const interactiveSel = 'a, button, .event-item, .p3-card, .bio-quote-wrapper, .media-card, input, textarea, select';
    document.addEventListener('mouseover', (e) => {
        if (e.target.closest(interactiveSel)) ring.classList.add('hover');
    });
    document.addEventListener('mouseout', (e) => {
        if (e.target.closest(interactiveSel)) ring.classList.remove('hover');
    });

    (function follow() {
        rx += (x - rx) * 0.16;
        ry += (y - ry) * 0.16;
        ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        requestAnimationFrame(follow);
    })();
}
