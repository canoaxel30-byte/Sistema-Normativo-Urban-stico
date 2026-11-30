/**
 * CONFIGURACIÓN DE ARCHIVO OFICIAL COMPLETO DEL SISTEMA NORMATIVO
 */
const SNU_CONFIG = {
    fullSystemFileUrl: 'SISTEMA NORMATIVO URBANISTICO borrador.doc.pdf', // Ejemplo: './doc/Sistema_Normativo_Urbanistico_Managua.pdf'
    fullSystemFilename: 'Sistema_Normativo_Urbanistico_Managua.pdf'
};

function downloadFullNormativeSystem() {
    if (SNU_CONFIG.fullSystemFileUrl && SNU_CONFIG.fullSystemFileUrl.trim() !== '') {
        const link = document.createElement('a');
        link.href = SNU_CONFIG.fullSystemFileUrl;
        link.download = SNU_CONFIG.fullSystemFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Descargando ${SNU_CONFIG.fullSystemFilename}...`);
        return;
    }

    let fullText = `====================================================================\n`;
    fullText += `ALCALDÍA DE MANAGUA — DIRECCIÓN ESPECÍFICA DE URBANISMO\n`;
    fullText += `SISTEMA NORMATIVO URBANÍSTICO (SNU) — DOCUMENTO INTEGRAL\n`;
    fullText += `====================================================================\n\n`;

    BOOKS_DATA.forEach(book => {
        fullText += `--------------------------------------------------------------------\n`;
        fullText += `${book.fullTitle.toUpperCase()} (${book.code})\n`;
        fullText += `--------------------------------------------------------------------\n`;
        fullText += `${book.description}\n\n`;
        book.contents.forEach(item => {
            fullText += `  • ${item}\n`;
        });
        if (book.driveUrl) {
            fullText += `\nEnlace oficial en Google Drive: ${book.driveUrl}\n`;
        }
        fullText += `\n`;
    });

    triggerTextDownload('Sistema_Normativo_Urbanistico_Completo.txt', fullText, 'text/plain;charset=utf-8;');
    showToast('Descargando Sistema Normativo Urbanístico...');
}

/**
 * 1. DATOS OFICIALES DE CARTOGRAFÍA (17 MAPAS)
 */
const MAPS_DATA = [
    {
        id: 'mapa-01-mdpa-1',
        code: 'MDPA-1',
        filename: 'MAPA DE DIVISIÓN POLITICA ADMINISTRATIVA DEL MUNICIPIO DE MANAGUA - MDPA-1',
        imagePath: 'Division Politco Administrativo del Municipio de Managua MDPA-1.png',
        category: 'Ordenamiento Territorial',
        title: 'Mapa de División Política Administrativa del Municipio de Managua Alcaldesa Lady Diana ',
        subtitle: 'Delimitación oficial de los distritos urbanos, límites municipales y circunscripciones administrativas.',
        description: 'Representa la organización político-administrativa vigente del municipio de Managua, definiendo los límites distritales y jurisdiccionales que sirven de base para la planificación territorial y la gestión urbanística.'
    },
    {
        id: 'mapa-02-mla-2',
        code: 'MLA-2',
        filename: 'Mapa de límites y áreas urbana, suburbana y de protección. -MLA-2',
        imagePath: '2-MAPA Y ÁREAS URBANA, SUBURBANA Y DE PROYECCIÓN MLA-2.png',
        category: 'Clasificación del Suelo',
        title: 'Mapa de Límites y Áreas Urbana, Suburbana y de Protección',
        subtitle: 'Clasificación territorial del suelo según su grado de consolidación, expansión y resguardo ambiental.',
        description: 'Delimita los perímetros urbanos consolidados, las áreas suburbanas de transición y las zonas de protección ambiental o de valor paisajístico y natural en el municipio de Managua.'
    },
    {
        id: 'mapa-03-mzusus-3',
        code: 'MZUS-3',
        filename: 'MAPA DE ZONIFICACIÓN Y USO DEL SUELO - MZUS-3',
        imagePath: '3-MAPA ZONIFICACIÓN Y USO DEL SUELO MZUS-3.png',
        category: 'Zonificación y Usos de Suelo',
        title: 'Mapa de Zonificación y Uso del Suelo',
        subtitle: 'Distribución espacial de las zonas normativas y usos permitidos, condicionados y restringidos.',
        description: 'Establece la zonificación urbanística oficial para orientar el aprovechamiento del suelo residencial, comercial, mixto, institucional, industrial y de áreas verdes en el municipio.'
    },
    {
        id: 'mapa-04-mccyt-4',
        code: 'MCCyT-4',
        filename: 'MAPA DE ZONIFICACIÓN Y USO DEL SUELO DEL CENTRO CREATIVO Y TRADICIONAL - MCCyT_4',
        imagePath: '4-MAPA DE ZONIFICACIÓN Y USO DEL SUELO DEL CENTRO CREATIVO Y TRADICIONAL - MCCyT-4.png',
        category: 'Patrimonio y Centralidad',
        title: 'Mapa de Zonificación y Uso del Suelo del Centro Creativo y Tradicional',
        subtitle: 'Ordenamiento de usos y actividades en el ámbito del Centro Creativo y Tradicional.',
        description: 'Detalla la zonificación específica y los lineamientos de uso de suelo para el Centro Creativo y Tradicional, promoviendo la actividad cultural, comercial, de servicios y la preservación del carácter urbano.'
    },
    {
        id: 'mapa-05-mcscc-5',
        code: 'MCSCC-5',
        filename: 'MAPA DE CENTRO, SUBCENTROS Y CORREDORES DE COMERCIO - MCSCC-5',
        imagePath: '5-MAPA DE CENTRO, SUBCENTROS Y CORREDORES DE COMERCIO - MCSCC-5.png',
        category: 'Estructura Comercial y Centralidades',
        title: 'Mapa de Centro, Subcentros y Corredores de Comercio',
        subtitle: 'Jerarquía de centralidades urbanas, subcentros de servicio y ejes de actividad comercial.',
        description: 'Identifica el centro principal, los subcentros urbanos y los corredores comerciales que estructuran la oferta de bienes, servicios y comercio en los distintos sectores de Managua.'
    },
    {
        id: 'mapa-06-mvp-6',
        code: 'MVP-6',
        filename: 'MAPA SISTEMA VIAL PRINCIPAL - MVP-6',
        imagePath: '6-MAPA SISTEMA VIAL PRINCIPAL - MVP-6.png',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa del Sistema Vial Principal',
        subtitle: 'Red de vías estructurantes y ejes principales de conexión municipal y metropolitana.',
        description: 'Muestra la configuración del sistema vial principal de Managua, articulando los corredores troncales que conectan los distritos, centralidades y accesos estratégicos del municipio.'
    },
    {
        id: 'mapa-07-mvc-7',
        code: 'MVC-7',
        filename: 'SISTEMA VIAL COMPLEMENTARIO - MVC-7',
        imagePath: '7-MAPA SISTEMA VIALCOMPLEMENTARIO - MVC-7.png',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa del Sistema Vial Complementario',
        subtitle: 'Red vial secundaria, colectora y de enlace que alimenta el sistema vial principal.',
        description: 'Integra las vías complementarias que dan capilaridad a la movilidad urbana, facilitando la conexión barrial, distrital y el acceso hacia los ejes viales principales.'
    },
    {
        id: 'mapa-08-mea-8',
        code: 'MEA-8',
        filename: 'MAPA DE EJES RADIALES Y ANILLOS VIALES - MEA-8',
        imagePath: '8-MAPA DE EJES RADIALES Y ANILLOS VIALES - MEA-8.png',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa de Ejes Radiales y Anillos Viales',
        subtitle: 'Esquema de articulación radial y circunvalar para la distribución del tránsito urbano.',
        description: 'Representa los ejes radiales y anillos viales que organizan los desplazamientos transversales y longitudinales, favoreciendo la continuidad y fluidez de la red vial.'
    },
    {
        id: 'mapa-09-mfg-9',
        code: 'MFG-9',
        filename: 'MAPA DE FALLAS GEOLÓGICAS - MFG-9',
        imagePath: '9-MAPA DE FALLAS GEOLÓGICAS - MFG-9.png',
        category: 'Gestión del Riesgo y Geología',
        title: 'Mapa de Fallas Geológicas',
        subtitle: 'Ubicación de trazas de fallamiento geológico y franjas de precaución en el territorio.',
        description: 'Localiza las fallas geológicas identificadas en el municipio de Managua como insumo técnico fundamental para el análisis de amenaza sísmica y las restricciones de edificación.'
    },
    {
        id: 'mapa-10-mav-10',
        code: 'MAV-10',
        filename: 'MAPA DE AFECTACIÓN HÍDRICA - MAV-10',
        imagePath: '10-MAPA DE AFECTACIÓN HÍDRICA-MAV-10.png',
        category: 'Gestión Ambiental e Hídrica',
        title: 'Mapa de Afectación Hídrica',
        subtitle: 'Cauces, cuerpos de agua, escorrentía y áreas sujetas a dinámica o protección hídrica.',
        description: 'Señala las zonas con afectación o condicionamiento hídrico asociadas a cauces, drenajes naturales y cuerpos de agua para resguardar el régimen hidrológico y la seguridad urbana.'
    },
    {
        id: 'mapa-11-mav-11',
        code: 'MAV-11',
        filename: 'MAPA DE ÁREAS VULNERABLES - CONDICIONES NATURALES - MAV-11',
        imagePath: '11-MAPA DE ÁREAS VULNERABLES-CONDICIONES NATURALES-MAV-11.png',
        category: 'Resiliencia y Amenazas Naturales',
        title: 'Mapa de Áreas Vulnerables - Condiciones Naturales',
        subtitle: 'Sectores sensibles ante condiciones topográficas, geotécnicas o ambientales adversas.',
        description: 'Identifica las áreas que presentan vulnerabilidad frente a condiciones naturales como pendientes, inestabilidad de terrenos o exposición ambiental, orientando medidas de prevención.'
    },
    {
        id: 'mapa-12-mra-12',
        code: 'MRA-12',
        filename: 'MAPA DE RESTRICCIÓN DE ALTURA POR TRAFICO ÁREO - MRA-12',
        imagePath: '12-MAPA DE RESTRICCIÓN DE ALTURA POR TRAFICO ÁEREO-MRA-12.png',
        category: 'Normativa Aeronáutica y Edificación',
        title: 'Mapa de Restricción de Altura por Tráfico Aéreo',
        subtitle: 'Superficies limitadoras de obstáculos y cotas máximas vinculadas a la operación aérea.',
        description: 'Delimita las áreas sujetas a limitación de altura por seguridad y tránsito aéreo, estableciendo referencias técnicas para la revisión de proyectos y edificaciones en altura.'
    },
    {
        id: 'mapa-13-maa-13',
        code: 'MAA-13',
        filename: 'MAPA DE AFECTACIÓN ANTRÓPICA - MAA-13',
        imagePath: '13-MAPA DE AFECTACIÓN ANTRÓPICA-MAA-13.png',
        category: 'Gestión Ambiental y Riesgo',
        title: 'Mapa de Afectación Antrópica',
        subtitle: 'Áreas con condicionantes derivadas de actividades humanas, infraestructura o usos especiales.',
        description: 'Registra los sectores con afectación o condicionamiento de origen antrópico que requieren consideraciones técnicas específicas en la evaluación urbanística y ambiental.'
    },
    {
        id: 'mapa-14-mpci-14',
        code: 'MPCI-14',
        filename: 'MAPA DE PUNTOS CRÍTICOS POR INUNDACIÓN - MPCI-14',
        imagePath: '14-MAPA DE PUNOS CRÍTICOS POR INUNDACIÓN-MPCI-14.png',
        category: 'Drenaje y Prevención de Riesgos',
        title: 'Mapa de Puntos Críticos por Inundación',
        subtitle: 'Sitios recurrentes de acumulación de agua, anegamiento o desbordamiento pluvial.',
        description: 'Ubica los puntos críticos susceptibles a inundaciones durante eventos de lluvia, apoyando la planificación de obras de drenaje, mitigación y gestión preventiva del riesgo.'
    },
    {
        id: 'mapa-15-meu-15',
        code: 'MEU-15',
        filename: 'MAPA DE EQUIPAMIENTO URBANO I - MEU-15',
        imagePath: '15-MAPA DE EQUIPAMIENTE URBANO I-MEU-15.png',
        category: 'Equipamiento y Servicios Públicos',
        title: 'Mapa de Equipamiento Urbano I',
        subtitle: 'Localización de equipamientos públicos y servicios comunitarios del primer grupo normativo.',
        description: 'Presenta la distribución espacial de los equipamientos urbanos contemplados en el grupo I, facilitando el análisis de cobertura y planificación de servicios a la población.'
    },
    {
        id: 'mapa-16-meu-16',
        code: 'MEU-16',
        filename: 'MAPA DE EQUIPAMIENTO URBANO II - MEU-16',
        imagePath: '16-MAPA DE EQUIPAMIENTO URBANO II-MEU-16.png',
        category: 'Equipamiento y Servicios Públicos',
        title: 'Mapa de Equipamiento Urbano II',
        subtitle: 'Localización de equipamientos públicos y servicios comunitarios del segundo grupo normativo.',
        description: 'Complementa el inventario cartográfico de servicios urbanos mediante el grupo II de equipamientos, apoyando la equidad territorial y el ordenamiento de infraestructuras sociales.'
    },
    {
        id: 'mapa-17-mecx-17',
        code: 'MECX-17',
        filename: 'MAPA DE EQUIPAMIENTO CREATIVO XOLOTLÁN - MECX-17',
        imagePath: '17-MAPA DEL CIRCUITO CREATIVO XOLOTLÁN-MCCX-17.png',
        category: 'Equipamiento Cultural y Costero',
        title: 'Mapa de Equipamiento Creativo Xolotlán',
        subtitle: 'Espacios y equipamientos vinculados al frente costero del lago Xolotlán y la economía creativa.',
        description: 'Identifica los equipamientos creativos, recreativos y culturales asociados al entorno del lago Xolotlán, integrando el espacio público, la cultura y la revitalización urbana.'
    }
];

const generatedMapDataUrls = {};

function getMapImageSrc(mapObj) {
    if (mapObj.imagePath && mapObj.imagePath.trim() !== '') {
        return encodeURI(mapObj.imagePath);
    }
    if (!generatedMapDataUrls[mapObj.id] && typeof generateCartographicJPEG === 'function') {
        generatedMapDataUrls[mapObj.id] = generateCartographicJPEG(mapObj);
    }
    return generatedMapDataUrls[mapObj.id] || '';
}

/**
 * 2. RENDERIZADO DE CARTOGRAFÍA EN ORDEN ALTERNO (ZIGZAG ESTRICTO)
 */
function renderZigzagMaps() {
    const container = document.getElementById('maps-zigzag-container');
    container.innerHTML = '';

    MAPS_DATA.forEach((map, index) => {
        const imgSrc = getMapImageSrc(map);
        const isEven = index % 2 === 0;
        const textOrderClass = isEven ? 'lg:order-1' : 'lg:order-2';
        const imageOrderClass = isEven ? 'lg:order-2' : 'lg:order-1';

        const article = document.createElement('article');
        article.className = 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center reveal';

        article.innerHTML = `
            <div class="lg:col-span-5 ${textOrderClass} space-y-5">
                <div class="flex items-center gap-3">
                    <span class="px-3 py-1 rounded-lg bg-alma-900 text-gold-400 font-mono font-bold text-xs tracking-wider">
                        ${map.code}
                    </span>
                    <span class="text-xs font-semibold uppercase tracking-wider text-alma-700">
                        ${map.category}
                    </span>
                </div>

                <h3 class="font-display font-bold text-2xl sm:text-3xl text-slate-900 leading-tight">
                    ${map.title}
                </h3>

                <p class="text-sm font-medium text-alma-800">
                    ${map.subtitle}
                </p>

                <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
                    ${map.description}
                </p>

                <div class="flex flex-wrap items-center gap-3 pt-3">
                    <button onclick="downloadMapJPEG('${map.id}')" class="px-5 py-3 rounded-xl bg-alma-800 hover:bg-alma-700 text-white font-display font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2.5 cursor-pointer">
                        <i data-lucide="download" class="w-4 h-4 text-gold-400"></i>
                        <span>Descargar Mapa (JPEG)</span>
                    </button>

                    <button onclick="openMapLightbox('${map.id}')" class="px-4 py-3 rounded-xl border border-slate-300 hover:border-alma-700 bg-white hover:bg-alma-50 text-slate-800 hover:text-alma-900 font-display font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer">
                        <i data-lucide="maximize-2" class="w-4 h-4 text-alma-700"></i>
                        <span>Vista Previa</span>
                    </button>
                </div>
            </div>

            <div class="lg:col-span-7 ${imageOrderClass}">
                <div onclick="openMapLightbox('${map.id}')" class="map-preview-container group relative rounded-2xl overflow-hidden border-2 border-slate-200/90 bg-slate-100 shadow-card cursor-pointer">
                    <div class="px-4 py-2.5 bg-alma-950 text-white flex items-center justify-between text-xs">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                            <span class="font-mono text-emerald-100 truncate">${map.filename}</span>
                        </div>
                        <span class="px-2 py-0.5 rounded bg-white/10 text-gold-400 font-mono text-[11px] shrink-0">JPEG</span>
                    </div>

                    <div class="relative overflow-hidden bg-slate-200">
                        <img src="${imgSrc}" alt="Vista preliminar de ${map.title}" loading="lazy" class="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]">
                        <div class="absolute inset-0 bg-alma-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                            <div class="px-5 py-3 rounded-2xl bg-white text-alma-950 font-display font-bold text-sm shadow-xl flex items-center gap-2.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <i data-lucide="zoom-in" class="w-5 h-5 text-alma-700"></i>
                                <span>Ampliar Vista Preliminar</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        container.appendChild(article);
    });
}

/**
 * 3. DESCARGA DEL ARCHIVO REAL
 */
function downloadMapJPEG(mapId) {
    const mapObj = MAPS_DATA.find(m => m.id === mapId);
    const imgSrc = mapObj ? getMapImageSrc(mapObj) : '';
    if (!mapObj || !imgSrc) return;

    const cleanSrc = imgSrc.split('?')[0];
    const extMatch = cleanSrc.match(/\.(png|jpe?g|webp)$/i);
    const ext = extMatch ? extMatch[0].toLowerCase() : '.png';

    let finalName = (mapObj.filename || mapObj.code || 'mapa').trim();
    if (!/\.(png|jpe?g|webp)$/i.test(finalName)) {
        finalName += ext;
    }

    const link = document.createElement('a');
    link.href = imgSrc;
    link.download = finalName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Descargando plano oficial: ${finalName}`);
}

/**
 * 4. LIGHTBOX MODAL INTERACTIVO CON ZOOM PARA MAPAS
 */
let currentModalMapId = null;
let currentZoom = 1;

function openMapLightbox(mapId) {
    const mapObj = MAPS_DATA.find(m => m.id === mapId);
    const imgSrc = mapObj ? getMapImageSrc(mapObj) : '';
    if (!mapObj || !imgSrc) return;

    currentModalMapId = mapId;
    currentZoom = 1;

    document.getElementById('modal-map-code').textContent = mapObj.code;
    document.getElementById('modal-map-title').textContent = mapObj.title;
    document.getElementById('modal-map-meta').textContent = `${mapObj.category} • ${mapObj.filename}`;

    const imgEl = document.getElementById('modal-map-image');
    imgEl.src = imgSrc;
    imgEl.style.transform = 'scale(1)';
    document.getElementById('zoom-level-label').textContent = '100%';

    const modal = document.getElementById('map-lightbox-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeMapLightbox() {
    const modal = document.getElementById('map-lightbox-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

function updateModalZoom(delta) {
    currentZoom = Math.min(2.2, Math.max(0.8, +(currentZoom + delta).toFixed(2)));
    const imgEl = document.getElementById('modal-map-image');
    imgEl.style.transform = `scale(${currentZoom})`;
    document.getElementById('zoom-level-label').textContent = `${Math.round(currentZoom * 100)}%`;
}

/**
 * 5. DATOS DE LOS 6 LIBROS DEL SISTEMA NORMATIVO URBANÍSTICO
 * Coloca la imagen de portada horizontal (4:3) de cada libro en coverImage
 * y su enlace en driveUrl
 */
const BOOKS_DATA = [
    {
        id: 'libro-1', 
        shortTitle: 'Libro 1',
        code: 'SNU-LIBRO-01',
        fullTitle: 'Libro Uno: Disposiciones Generales',
        coverImage: 'PORTADA LIBRO UNO.png', // <-- Ruta de la portada del Libro 1
        driveUrl: 'https://drive.google.com/drive/folders/1I4LVWLGf0zf93Tmmdp1aqpBLfXJBkeR4?usp=sharing',
        description: 'Establece el marco conceptual, definiciones urbanísticas fundamentales y láminas gráficas de referencia obligatoria para la interpretación y aplicación del Sistema Normativo Urbanístico del Municipio de Managua.',
        contents: [
            'Gráfico 1 (Lám. 1): Factores de Ocupación del Suelo (F.O.S.) y Factor de Ocupación Total (F.O.T.) — Art. 10 #63 y 64.',
            'Gráfico 3 (Lám. 2): Línea de Construcción, Retiros (Frontal, Lateral y de Fondo), Linderos y Derecho de Vía — Art. 10 #71, 72, 98, 99 y 100.',
            'Gráfico 4 (Lám. 3): Tipos de Taludes y Afectaciones por Cauces (resguardo de 7.00 m en cauces sin revestir y 5.00 m en revestidos o caja túnel) — Art. 10 #113, Art. 14 #6, Art. 19 y Art. 85.',
            'Gráfico 5 (Lám. 4): Superficie Limitadora de Obstáculos y Zonas de Restricción Aeroportuaria A y B — Definición #24.',
            'Imagen Ilustrativa 1 (Lám. 5): Concepto de Retícula Vial y articulación con el Sistema Vial Principal.'
        ]
    },
    {
        id: 'libro-2',
        shortTitle: 'Libro 2',
        code: 'SNU-LIBRO-02',
        fullTitle: 'Libro Dos: Zonificación y Uso del Suelo',
        coverImage: 'PORTADA LIBRO DOS.png', // <-- Ruta de la portada del Libro 2
        driveUrl: 'https://drive.google.com/drive/folders/1extjQk711za3WmW7G8FgqToNgClE3Pd7?usp=sharing',
        description: 'Regula la clasificación territorial del municipio de Managua, las zonas normativas urbanas, suburbanas y de protección, así como la compatibilidad de usos permitidos, condicionados y restringidos.',
        contents: [
            'Clasificación del suelo urbano, suburbano, de protección ambiental y áreas especiales.',
            'Criterios de compatibilidad de usos residenciales, comerciales, mixtos, industriales y de equipamiento.',
            'Parámetros de ocupación del suelo (FOS), edificabilidad (FOT), alturas máximas y retiros por zona normativa.',
            'Disposiciones específicas para centralidades, corredores comerciales y el Centro Creativo y Tradicional.'
        ]
    },
    {
        id: 'libro-3',
        shortTitle: 'Libro 3',
        code: 'SNU-LIBRO-03',
        fullTitle: 'Libro Tres: Vialidad y Movilidad Urbana',
        coverImage: 'PORTADA LIBRO TRES.png', // <-- Ruta de la portada del Libro 3
        driveUrl: 'https://drive.google.com/drive/folders/1KAonJP5EyGW6NFV2t2FBOak5d4dCnt3e?usp=sharing',
        description: 'Define la jerarquía de la red vial municipal, derechos de vía, secciones transversales normativas, ejes radiales, anillos viales y criterios de accesibilidad y estacionamiento.',
        contents: [
            'Clasificación funcional del Sistema Vial Principal, Sistema Vial Complementario, Ejes Radiales y Anillos Viales.',
            'Secciones transversales oficiales: calzadas, medianas, andenes peatonales, franjas verdes y ciclovías.',
            'Derechos de vía, radios de giro, intersecciones y continuidad de la trama vial.',
            'Dotación mínima de estacionamientos vehiculares, bicicletas y bahías de carga según tipología de uso.'
        ]
    },
    {
        id: 'libro-4',
        shortTitle: 'Libro 4',
        code: 'SNU-LIBRO-04',
        fullTitle: 'Libro Cuatro: Fraccionamiento y Urbanizaciones',
        coverImage: 'PORTADA LIBRO CUARTO_DRENAJE PLUVIAL.png', // <-- Ruta de la portada del Libro 4
        driveUrl: 'https://drive.google.com/drive/folders/1xV6-hHGu8eF_-gsgnpwyR6SZwO8cLBXO?usp=sharing',
        description: 'Norma los procesos de subdivisión predial, lotificaciones, desarrollos habitacionales, condominios horizontales y verticales, densidades y cesiones de áreas comunales.',
        contents: [
            'Dimensiones mínimas de lote, frentes mínimos y rangos de densidad habitacional por zona.',
            'Porcentajes obligatorios de cesión para áreas verdes, parques y equipamiento institucional.',
            'Regulación de conjuntos habitacionales, condominios y conectividad con el entorno urbano.',
            'Requisitos de infraestructura básica, drenaje pluvial, agua potable y redes soterradas.'
        ]
    },
    {
        id: 'libro-5',
        shortTitle: 'Libro 5',
        code: 'SNU-LIBRO-05',
        fullTitle: 'Libro Cinco: Gestión Ambiental y Reducción de Riesgos',
        coverImage: 'PORTADA LIBRO CINCO_DESARROLLOS URBANOS.png', // <-- Ruta de la portada del Libro 5
        driveUrl: 'https://drive.google.com/drive/folders/1jwPVHlVUBHScQspyK_K20kSsckjkFykQ?usp=sharing',
        description: 'Establece las regulaciones para la protección de los recursos hídricos, fallas geológicas, vulnerabilidad natural, afectaciones antrópicas y puntos críticos por inundación.',
        contents: [
            'Franjas de precaución y restricciones constructivas por trazas de fallas geológicas.',
            'Regulación de afectación hídrica, cauces, lagunas cratéricas, costa del lago Xolotlán y recarga acuífera.',
            'Criterios técnicos para áreas vulnerables por condiciones naturales y afectaciones antrópicas.',
            'Lineamientos de mitigación en puntos críticos por inundación y permeabilidad mínima del suelo.'
        ]
    },
    {
        id: 'libro-6',
        shortTitle: 'Libro 6',
        code: 'SNU-LIBRO-06',
        fullTitle: 'Libro Seis: Equipamiento Urbano y Normas de Edificación',
        coverImage: '100-PORTADA LIBRO SEIS.png', // <-- Ruta de la portada del Libro 6
        driveUrl: 'https://drive.google.com/drive/folders/1f31VPHO_7wiXA1v37qdN4yHT721p8nMn?usp=sharing',
        description: 'Regula los estándares de dotación y cobertura del equipamiento urbano, espacios públicos y las condiciones técnicas de habitabilidad, seguridad y diseño arquitectónico.',
        contents: [
            'Estándares normativos y radios de cobertura para Equipamiento Urbano I, Equipamiento Urbano II y Equipamiento Creativo Xolotlán.',
            'Condiciones mínimas de habitabilidad, iluminación, ventilación natural y alturas libres.',
            'Criterios de accesibilidad universal, circulaciones verticales, rampas y seguridad contra incendios.',
            'Lineamientos técnicos para la presentación y revisión de proyectos de edificación.'
        ]
    }
];

let currentBookIndex = 0;

function generateFallbackBookCover(book) {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 800, 600);

    ctx.fillStyle = '#6D8C89';
    ctx.fillRect(0, 0, 800, 110);

    ctx.fillStyle = '#D9AD2B';
    ctx.fillRect(0, 110, 800, 10);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALCALDÍA DE MANAGUA', 400, 48);
    ctx.font = '14px sans-serif';
    ctx.fillText('DIRECCIÓN ESPECÍFICA DE URBANISMO', 400, 78);

    ctx.fillStyle = '#0D0D0D';
    ctx.font = 'bold 110px sans-serif';
    ctx.fillText(book.shortTitle.replace(/\D/g, ''), 400, 245);

    ctx.fillStyle = '#6D8C89';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(book.shortTitle.toUpperCase(), 400, 295);

    ctx.fillStyle = '#63666D';
    ctx.font = 'bold 20px sans-serif';
    const titleClean = book.fullTitle.replace(/^Libro [^:]+:\s*/i, '').toUpperCase();
    const words = titleClean.split(' ');
    let line = '';
    let y = 345;
    words.forEach(w => {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > 640 && line !== '') {
            ctx.fillText(line.trim(), 400, y);
            line = w + ' ';
            y += 28;
        } else {
            line = test;
        }
    });
    if (line) ctx.fillText(line.trim(), 400, y);

    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 535, 800, 65);
    ctx.fillStyle = '#F2E205';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('SISTEMA NORMATIVO URBANÍSTICO PARA EL MUNICIPIO DE MANAGUA', 400, 573);

    return canvas.toDataURL('image/jpeg', 0.92);
}

function renderBookTabs() {
    const tabsContainer = document.getElementById('books-tabs');
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';

    BOOKS_DATA.forEach((book, idx) => {
        const isActive = idx === currentBookIndex;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.setAttribute('aria-selected', isActive);
        btn.className = `shrink-0 px-4 py-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
            isActive
                ? 'bg-alma-700 border-alma-700 text-white shadow-md ring-2 ring-gold-500/60'
                : 'bg-white border-alma-700/25 text-alma-950 hover:border-alma-700 hover:bg-alma-50'
        }`;

        btn.innerHTML = `
            <div class="flex items-center justify-between w-full mb-1">
                <span class="font-display font-extrabold text-xs uppercase tracking-wider ${isActive ? 'text-gold-400' : 'text-alma-700'}">
                    ${book.shortTitle}
                </span>
                <span class="w-2 h-2 rounded-full ${isActive ? 'bg-gold-400' : 'bg-alma-100'}"></span>
            </div>
            <div class="font-display font-semibold text-xs leading-snug line-clamp-2">
                ${book.fullTitle.replace(/^Libro [^:]+:\s*/i, '')}
            </div>
        `;

        btn.addEventListener('click', () => {
            currentBookIndex = idx;
            renderBookTabs();
            renderActiveBookContent();
        });

        tabsContainer.appendChild(btn);
    });
}

function renderActiveBookContent() {
    const book = BOOKS_DATA[currentBookIndex];
    if (!book) return;

    document.getElementById('active-book-cover-label').textContent = `PORTADA OFICIAL • ${book.shortTitle.toUpperCase()}`;
    document.getElementById('active-book-badge').textContent = book.shortTitle.toUpperCase();
    document.getElementById('active-book-code').textContent = book.code;
    document.getElementById('active-book-title').textContent = book.fullTitle;
    document.getElementById('active-book-desc').textContent = book.description;

    const coverEl = document.getElementById('active-book-cover');
    coverEl.onerror = () => {
        coverEl.onerror = null;
        coverEl.src = generateFallbackBookCover(book);
    };
    coverEl.src = book.coverImage ? encodeURI(book.coverImage) : generateFallbackBookCover(book);

    const contentsEl = document.getElementById('active-book-contents');
    contentsEl.innerHTML = book.contents.map(item => `
        <li class="flex items-start gap-2.5">
            <i data-lucide="check-circle-2" class="w-4 h-4 text-alma-700 shrink-0 mt-0.5"></i>
            <span>${item}</span>
        </li>
    `).join('');

    const driveBtn = document.getElementById('active-book-drive-btn');
    const driveLabel = document.getElementById('active-book-drive-label');
    const driveNote = document.getElementById('active-book-drive-note');

    driveLabel.textContent = `Acceder y Descargar ${book.shortTitle} en Drive`;

    if (book.driveUrl && book.driveUrl.trim() !== '') {
        driveBtn.href = book.driveUrl;
        driveBtn.onclick = () => showToast(`Abriendo carpeta oficial de ${book.shortTitle} en Google Drive...`);
        driveBtn.classList.remove('opacity-65');
        driveNote.textContent = 'Abre la carpeta oficial en Google Drive en una pestaña nueva.';
    } else {
        driveBtn.href = '#libros-matrices';
        driveBtn.onclick = (e) => {
            e.preventDefault();
            showToast(`Enlace de Google Drive para ${book.shortTitle} pendiente de configurar.`);
        };
        driveBtn.classList.add('opacity-65');
        driveNote.textContent = 'Enlace de Google Drive pendiente de vincular.';
    }

    if (window.lucide) {
        lucide.createIcons();
    }
}

function triggerTextDownload(filename, content, mimeType = 'text/csv;charset=utf-8;') {
    const blob = new Blob(['\uFEFF' + content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-alma-950 text-white border border-gold-400/40 shadow-elevated text-xs sm:text-sm font-medium';
    toast.innerHTML = `
        <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400 shrink-0"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

/**
 * 6. INICIALIZACIÓN DE EVENTOS, SCROLL Y INTERSECTION OBSERVER
 */
document.addEventListener('DOMContentLoaded', () => {
    renderZigzagMaps();
    renderBookTabs();
    renderActiveBookContent();

    if (window.lucide) {
        lucide.createIcons();
    }

    const navbar = document.getElementById('navbar');
    const navSubtitle = document.getElementById('nav-subtitle');
    const navLogoBox = document.getElementById('nav-logo-box');

    const handleScroll = () => {
        if (window.scrollY > 40) {
            navbar.classList.remove('glass-nav-top', 'text-white');
            navbar.classList.add('glass-nav', 'text-slate-900', 'shadow-sm');
            navSubtitle.classList.remove('text-emerald-200/90');
            navSubtitle.classList.add('text-alma-700');
            navLogoBox.classList.remove('bg-white/10', 'border-white/20');
            navLogoBox.classList.add('bg-alma-900', 'border-alma-800');
        } else {
            navbar.classList.add('glass-nav-top', 'text-white');
            navbar.classList.remove('glass-nav', 'text-slate-900', 'shadow-sm');
            navSubtitle.classList.add('text-emerald-200/90');
            navSubtitle.classList.remove('text-alma-700');
            navLogoBox.classList.add('bg-white/10', 'border-white/20');
            navLogoBox.classList.remove('bg-alma-900', 'border-alma-800');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    document.getElementById('close-modal-btn').addEventListener('click', closeMapLightbox);
    document.getElementById('zoom-in-btn').addEventListener('click', () => updateModalZoom(0.25));
    document.getElementById('zoom-out-btn').addEventListener('click', () => updateModalZoom(-0.25));
    document.getElementById('modal-map-image').addEventListener('click', () => {
        updateModalZoom(currentZoom > 1 ? -(currentZoom - 1) : 0.5);
    });
    document.getElementById('modal-download-btn').addEventListener('click', () => {
        if (currentModalMapId) downloadMapJPEG(currentModalMapId);
    });
    document.getElementById('map-lightbox-modal').addEventListener('click', (e) => {
        if (e.target.id === 'map-lightbox-modal') closeMapLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMapLightbox();
        }
    });

    const snuBtn = document.getElementById('download-snu-btn');
    if (snuBtn) {
        snuBtn.addEventListener('click', downloadFullNormativeSystem);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});