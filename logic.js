/**
 * CONFIGURACIÓN DE ARCHIVO OFICIAL COMPLETO DEL SISTEMA NORMATIVO
 * Coloca tu archivo (ej. en ./doc/Sistema_Normativo_Urbanistico_Managua.pdf)
 * y define su ruta aquí para descarga directa del archivo original.
 */
const SNU_CONFIG = {
    fullSystemFileUrl: '', // Ejemplo: './doc/Sistema_Normativo_Urbanistico_Managua.pdf'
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

        book.matrices.forEach(m => {
            fullText += `[${m.code}] ${m.title}\n${m.summary}\n`;
            m.rows.forEach(r => {
                fullText += `  • ${r.join(' | ')}\n`;
            });
            fullText += `\n`;
        });

        fullText += `${book.table.title}\n`;
        fullText += `${book.table.headers.join(' | ')}\n`;
        book.table.rows.forEach(r => {
            fullText += `  ${r.join(' | ')}\n`;
        });
        fullText += `\n`;
    });

    triggerTextDownload('Sistema_Normativo_Urbanistico_Completo.txt', fullText, 'text/plain;charset=utf-8;');
    showToast('Descargando Sistema Normativo Urbanístico...');
}

/**
 * 1. DATOS OFICIALES DE CARTOGRAFÍA (17 MAPAS EN CARPETA Mapa_27112026)
 * Orden correlativo del 1 al 17
 */
const MAPS_DATA = [
    {
        id: 'mapa-01-mdpa-1',
        code: 'MDPA-1',
        filename: 'MAPA DE DIVISIÓN POLITICA ADMINISTRATIVA DEL MUNICIPIO DE MANAGUA - MDPA-1',
        imagePath: 'Mapa_27112026/MAPA DE DIVISIÓN POLITICA ADMINISTRATIVA DEL MUNICIPIO DE MANAGUA - MDPA-1.jpeg',
        category: 'Ordenamiento Territorial',
        title: 'Mapa de División Política Administrativa del Municipio de Managua',
        subtitle: 'Delimitación oficial de los distritos urbanos, límites municipales y circunscripciones administrativas.',
        description: 'Representa la organización político-administrativa vigente del municipio de Managua, definiendo los límites distritales y jurisdiccionales que sirven de base para la planificación territorial y la gestión urbanística.'
    },
    {
        id: 'mapa-02-mla-2',
        code: 'MLA-2',
        filename: 'Mapa de límites y áreas urbana, suburbana y de protección. -MLA-2',
        imagePath: 'Mapa_27112026/Mapa de límites y áreas urbana, suburbana y de protección. -MLA-2.jpeg',
        category: 'Clasificación del Suelo',
        title: 'Mapa de Límites y Áreas Urbana, Suburbana y de Protección',
        subtitle: 'Clasificación territorial del suelo según su grado de consolidación, expansión y resguardo ambiental.',
        description: 'Delimita los perímetros urbanos consolidados, las áreas suburbanas de transición y las zonas de protección ambiental o de valor paisajístico y natural en el municipio de Managua.'
    },
    {
        id: 'mapa-03-mzusus-3',
        code: 'MZUS-3',
        filename: 'MAPA DE ZONIFICACIÓN Y USO DEL SUELO - MZUS-3',
        imagePath: 'Mapa_27112026/MAPA DE ZONIFICACIÓN Y USO DEL SUELO - MZUS-3_.jpeg',
        category: 'Zonificación y Usos de Suelo',
        title: 'Mapa de Zonificación y Uso del Suelo',
        subtitle: 'Distribución espacial de las zonas normativas y usos permitidos, condicionados y restringidos.',
        description: 'Establece la zonificación urbanística oficial para orientar el aprovechamiento del suelo residencial, comercial, mixto, institucional, industrial y de áreas verdes en el municipio.'
    },
    {
        id: 'mapa-04-mccyt-4',
        code: 'MCCyT-4',
        filename: 'MAPA DE ZONIFICACIÓN Y USO DEL SUELO DEL CENTRO CREATIVO Y TRADICIONAL - MCCyT_4',
        imagePath: 'Mapa_27112026/MAPA DE ZONIFICACIÓN Y USO DEL SUELO DEL CENTRO CREATIVO Y TRADICIONAL - MCCyT - 4.jpeg',
        category: 'Patrimonio y Centralidad',
        title: 'Mapa de Zonificación y Uso del Suelo del Centro Creativo y Tradicional',
        subtitle: 'Ordenamiento de usos y actividades en el ámbito del Centro Creativo y Tradicional.',
        description: 'Detalla la zonificación específica y los lineamientos de uso de suelo para el Centro Creativo y Tradicional, promoviendo la actividad cultural, comercial, de servicios y la preservación del carácter urbano.'
    },
    {
        id: 'mapa-05-mcscc-5',
        code: 'MCSCC-5',
        filename: 'MAPA DE CENTRO, SUBCENTROS Y CORREDORES DE COMERCIO - MCSCC-5',
        imagePath: 'Mapa_27112026/MAPA DE CENTRO, SUBCENTROS Y CORREDORES DE COMERCIO - MCSCC-5.jpeg',
        category: 'Estructura Comercial y Centralidades',
        title: 'Mapa de Centro, Subcentros y Corredores de Comercio',
        subtitle: 'Jerarquía de centralidades urbanas, subcentros de servicio y ejes de actividad comercial.',
        description: 'Identifica el centro principal, los subcentros urbanos y los corredores comerciales que estructuran la oferta de bienes, servicios y comercio en los distintos sectores de Managua.'
    },
    {
        id: 'mapa-06-mvp-6',
        code: 'MVP-6',
        filename: 'MAPA SISTEMA VIAL PRINCIPAL - MVP-6',
        imagePath: 'Mapa_27112026/MAPA SISTEMA VIAL PRINCIPAL - MVP-6.jpeg',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa del Sistema Vial Principal',
        subtitle: 'Red de vías estructurantes y ejes principales de conexión municipal y metropolitana.',
        description: 'Muestra la configuración del sistema vial principal de Managua, articulando los corredores troncales que conectan los distritos, centralidades y accesos estratégicos del municipio.'
    },
    {
        id: 'mapa-07-mvc-7',
        code: 'MVC-7',
        filename: 'SISTEMA VIAL COMPLEMENTARIO - MVC-7',
        imagePath: 'Mapa_27112026/SISTEMA VIAL COMPLEMENTARIO - MVC-7.jpeg',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa del Sistema Vial Complementario',
        subtitle: 'Red vial secundaria, colectora y de enlace que alimenta el sistema vial principal.',
        description: 'Integra las vías complementarias que dan capilaridad a la movilidad urbana, facilitando la conexión barrial, distrital y el acceso hacia los ejes viales principales.'
    },
    {
        id: 'mapa-08-mea-8',
        code: 'MEA-8',
        filename: 'MAPA DE EJES RADIALES Y ANILLOS VIALES - MEA-8',
        imagePath: 'Mapa_27112026/MAPA DE EJES RADIALES Y ANILLOS VIALES - MEA-8.jpeg',
        category: 'Movilidad y Estructura Vial',
        title: 'Mapa de Ejes Radiales y Anillos Viales',
        subtitle: 'Esquema de articulación radial y circunvalar para la distribución del tránsito urbano.',
        description: 'Representa los ejes radiales y anillos viales que organizan los desplazamientos transversales y longitudinales, favoreciendo la continuidad y fluidez de la red vial.'
    },
    {
        id: 'mapa-09-mfg-9',
        code: 'MFG-9',
        filename: 'MAPA DE FALLAS GEOLÓGICAS - MFG-9',
        imagePath: 'Mapa_27112026/MAPA DE FALLAS GEOLÓGICAS - MFG-9.jpeg',
        category: 'Gestión del Riesgo y Geología',
        title: 'Mapa de Fallas Geológicas',
        subtitle: 'Ubicación de trazas de fallamiento geológico y franjas de precaución en el territorio.',
        description: 'Localiza las fallas geológicas identificadas en el municipio de Managua como insumo técnico fundamental para el análisis de amenaza sísmica y las restricciones de edificación.'
    },
    {
        id: 'mapa-10-mav-10',
        code: 'MAV-10',
        filename: 'MAPA DE AFECTACIÓN HÍDRICA - MAV-10',
        imagePath: 'Mapa_27112026/MAPA DE AFECTACIÓN HÍDRICA - MAV-10.jpeg',
        category: 'Gestión Ambiental e Hídrica',
        title: 'Mapa de Afectación Hídrica',
        subtitle: 'Cauces, cuerpos de agua, escorrentía y áreas sujetas a dinámica o protección hídrica.',
        description: 'Señala las zonas con afectación o condicionamiento hídrico asociadas a cauces, drenajes naturales y cuerpos de agua para resguardar el régimen hidrológico y la seguridad urbana.'
    },
    {
        id: 'mapa-11-mav-11',
        code: 'MAV-11',
        filename: 'MAPA DE ÁREAS VULNERABLES - CONDICIONES NATURALES - MAV-11',
        imagePath: 'Mapa_27112026/MAPA DE ÁREAS VULNERABLES - CONDICIONES NATURALES - MAV-11.jpeg',
        category: 'Resiliencia y Amenazas Naturales',
        title: 'Mapa de Áreas Vulnerables - Condiciones Naturales',
        subtitle: 'Sectores sensibles ante condiciones topográficas, geotécnicas o ambientales adversas.',
        description: 'Identifica las áreas que presentan vulnerabilidad frente a condiciones naturales como pendientes, inestabilidad de terrenos o exposición ambiental, orientando medidas de prevención.'
    },
    {
        id: 'mapa-12-mra-12',
        code: 'MRA-12',
        filename: 'MAPA DE RESTRICCIÓN DE ALTURA POR TRAFICO ÁREO - MRA-12',
        imagePath: 'Mapa_27112026/MAPA DE RESTRICCIÓN DE ALTURA POR TRAFICO ÁREO - MRA-12.jpeg',
        category: 'Normativa Aeronáutica y Edificación',
        title: 'Mapa de Restricción de Altura por Tráfico Aéreo',
        subtitle: 'Superficies limitadoras de obstáculos y cotas máximas vinculadas a la operación aérea.',
        description: 'Delimita las áreas sujetas a limitación de altura por seguridad y tránsito aéreo, estableciendo referencias técnicas para la revisión de proyectos y edificaciones en altura.'
    },
    {
        id: 'mapa-13-maa-13',
        code: 'MAA-13',
        filename: 'MAPA DE AFECTACIÓN ANTRÓPICA - MAA-13',
        imagePath: 'Mapa_27112026/MAPA DE AFECTACIÓN ANTRÓPICA - MAA-13.jpeg',
        category: 'Gestión Ambiental y Riesgo',
        title: 'Mapa de Afectación Antrópica',
        subtitle: 'Áreas con condicionantes derivadas de actividades humanas, infraestructura o usos especiales.',
        description: 'Registra los sectores con afectación o condicionamiento de origen antrópico que requieren consideraciones técnicas específicas en la evaluación urbanística y ambiental.'
    },
    {
        id: 'mapa-14-mpci-14',
        code: 'MPCI-14',
        filename: 'MAPA DE PUNTOS CRÍTICOS POR INUNDACIÓN - MPCI-14',
        imagePath: 'Mapa_27112026/MAPA DE PUNTOS CRÍTICOS POR INUNDACIÓN - MPCI-14.jpeg',
        category: 'Drenaje y Prevención de Riesgos',
        title: 'Mapa de Puntos Críticos por Inundación',
        subtitle: 'Sitios recurrentes de acumulación de agua, anegamiento o desbordamiento pluvial.',
        description: 'Ubica los puntos críticos susceptibles a inundaciones durante eventos de lluvia, apoyando la planificación de obras de drenaje, mitigación y gestión preventiva del riesgo.'
    },
    {
        id: 'mapa-15-meu-15',
        code: 'MEU-15',
        filename: 'MAPA DE EQUIPAMIENTO URBANO I - MEU-15',
        imagePath: 'Mapa_27112026/MAPA DE EQUIPAMIENTO URBANO I - MEU-15.jpeg',
        category: 'Equipamiento y Servicios Públicos',
        title: 'Mapa de Equipamiento Urbano I',
        subtitle: 'Localización de equipamientos públicos y servicios comunitarios del primer grupo normativo.',
        description: 'Presenta la distribución espacial de los equipamientos urbanos contemplados en el grupo I, facilitando el análisis de cobertura y planificación de servicios a la población.'
    },
    {
        id: 'mapa-16-meu-16',
        code: 'MEU-16',
        filename: 'MAPA DE EQUIPAMIENTO URBANO II - MEU-16',
        imagePath: 'Mapa_27112026/MAPA DE EQUIPAMIENTO URBANO II - MEU-16.jpeg',
        category: 'Equipamiento y Servicios Públicos',
        title: 'Mapa de Equipamiento Urbano II',
        subtitle: 'Localización de equipamientos públicos y servicios comunitarios del segundo grupo normativo.',
        description: 'Complementa el inventario cartográfico de servicios urbanos mediante el grupo II de equipamientos, apoyando la equidad territorial y el ordenamiento de infraestructuras sociales.'
    },
    {
        id: 'mapa-17-mecx-17',
        code: 'MECX-17',
        filename: 'MAPA DE EQUIPAMIENTO CREATIVO XOLOTLÁN - MECX-17',
        imagePath: 'Mapa_27112026/MAPA DE EQUIPAMIENTO CREATIVO XOLOTLÁN - MECX-17.jpeg',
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
 * Sin cuadros de Escala Cartográfica ni Formato y Salida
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
 * 3. DESCARGA DEL ARCHIVO JPEG REAL
 */
function downloadMapJPEG(mapId) {
    const mapObj = MAPS_DATA.find(m => m.id === mapId);
    const imgSrc = mapObj ? getMapImageSrc(mapObj) : '';
    if (!mapObj || !imgSrc) return;

    const link = document.createElement('a');
    link.href = imgSrc;
    link.download = mapObj.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Descargando plano oficial: ${mapObj.filename}`);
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
 */
const BOOKS_DATA = [
    {
        id: 'libro-1',
        shortTitle: 'Libro 1',
        code: 'SNU-LIBRO-01',
        fullTitle: 'Libro 1: Disposiciones Generales y Zonificación Urbana',
        description: 'Regula la clasificación del suelo municipal, delimitación de zonas urbanas, compatibilidad de usos y criterios generales para el otorgamiento de constancias de uso de suelo.',
        matrices: [
            {
                id: 'm1-1',
                code: 'MAT-L1-01',
                title: 'Matriz de Compatibilidad de Usos de Suelo Urbano',
                summary: 'Cruza las 14 zonas normativas (ZR, CC, ZI, ZE) contra actividades residenciales, comerciales, institucionales e industriales.',
                entriesCount: '14 Zonas × 28 Usos',
                rows: [
                    ['Zona Residencial Baja (ZR-3)', 'Permitido (Vivienda Unifamiliar)', 'Condicionado (Comercio Vecinal ≤ 60m²)', 'Prohibido'],
                    ['Zona Residencial Alta (ZR-1)', 'Permitido (Multifamiliar / Vertical)', 'Permitido (Comercio y Oficinas)', 'Prohibido'],
                    ['Corredor Comercial (CC-1)', 'Permitido (Mixto en niveles sup.)', 'Permitido (Comercio Metropolitano)', 'Condicionado (Taller limpio)'],
                    ['Zona Industrial Liviana (ZI-1)', 'Prohibido', 'Permitido (Logística y Bodegas)', 'Permitido (Industria no contaminante)']
                ]
            },
            {
                id: 'm1-2',
                code: 'MAT-L1-02',
                title: 'Matriz de Jerarquía de Instrumentos de Planificación',
                summary: 'Establece la prelación normativa entre el Plan Maestro, Planes Parciales, Planes Especiales y Normas Específicas.',
                entriesCount: '4 Niveles Jerárquicos',
                rows: [
                    ['Nivel 1: Plan Maestro Municipal', 'Cobertura Total Municipio', 'Vigencia 15 años', 'Aprobación Concejo Municipal'],
                    ['Nivel 2: Planes Parciales', 'Sectores de Expansión / Renovación', 'Vigencia 10 años', 'Dirección de Urbanismo'],
                    ['Nivel 3: Planes Especiales', 'Centro Histórico / Lagunas / Riesgo', 'Vigencia 8 años', 'Comisión Interinstitucional'],
                    ['Nivel 4: Normas Complementarias', 'Corredores Viales y Proyectos', 'Actualización Anual', 'Dirección Específica Urbanismo']
                ]
            }
        ],
        table: {
            title: 'Tabla 1.1: Parámetros de Ocupación y Edificabilidad por Zona',
            subtitle: 'Factor de Ocupación del Suelo (FOS), Factor de Ocupación Total (FOT) y alturas máximas',
            headers: ['Código Zona', 'Denominación', 'Lote Mín. (m²)', 'FOS Máx.', 'FOT Máx.', 'Altura Máx.'],
            rows: [
                ['ZR-1', 'Residencial Alta Densidad', '200 m²', '0.70', '3.50', '24.0 m (8 pisos)'],
                ['ZR-2', 'Residencial Media Densidad', '250 m²', '0.65', '1.95', '12.0 m (4 pisos)'],
                ['ZR-3', 'Residencial Baja Densidad', '450 m²', '0.55', '1.10', '9.0 m (2 pisos)'],
                ['CC-1', 'Corredor Comercial Principal', '400 m²', '0.80', '4.80', '36.0 m (12 pisos)'],
                ['CM-2', 'Centralidad Mixta Distrital', '300 m²', '0.75', '3.00', '21.0 m (7 pisos)'],
                ['ZI-1', 'Zona Industrial y Logística', '1,000 m²', '0.65', '1.30', '14.0 m (Nave)']
            ]
        },
        chart: {
            title: 'Distribución de Superficie Zonificada (%)',
            subtitle: 'Proporción del suelo urbano reglamentado en Managua',
            type: 'doughnut',
            labels: ['Residencial (ZR)', 'Corredores Mixtos (CC)', 'Áreas Verdes y Protección', 'Industrial (ZI)', 'Equipamiento Urbano'],
            data: [52, 18, 15, 8, 7],
            colors: ['#0F6E4A', '#D99B26', '#10B981', '#6366F1', '#0284C7'],
            note: 'El 52% del área urbana consolidada corresponde a zonas habitacionales con incentivos de densificación ordenada.'
        }
    },
    {
        id: 'libro-2',
        shortTitle: 'Libro 2',
        code: 'SNU-LIBRO-02',
        fullTitle: 'Libro 2: Vialidad, Movilidad Urbana y Espacio Público',
        description: 'Define las secciones transversales oficiales del sistema vial, derechos de vía, radios de giro, accesibilidad universal, ciclovías y normativa de estacionamientos.',
        matrices: [
            {
                id: 'm2-1',
                code: 'MAT-L2-01',
                title: 'Matriz de Secciones Viales y Componentes del Derecho de Vía',
                summary: 'Especifica anchos mínimos de calzada, mediana central, andenes peatonales, franja verde y ciclovía según jerarquía.',
                entriesCount: '6 Categorías Viales',
                rows: [
                    ['Autopista Urbana (AU)', 'Derecho de Vía: 60.0 m', '6 Carriles + Marginales', 'Andén 3.5m + Ciclovía 2.5m'],
                    ['Pista Primaria (PP)', 'Derecho de Vía: 40.0 m', '4 a 6 Carriles + Mediana 4m', 'Andén 3.0m + Arborización'],
                    ['Vía Colectora (VC)', 'Derecho de Vía: 24.0 m', '4 Carriles (3.30m c/u)', 'Andén 2.5m ambos lados'],
                    ['Calle Local Residencial (CL)', 'Derecho de Vía: 14.0 m', '2 Carriles (3.25m c/u)', 'Andén 2.0m + Franja verde']
                ]
            },
            {
                id: 'm2-2',
                code: 'MAT-L2-02',
                title: 'Matriz de Dotación Mínima de Estacionamientos por Uso',
                summary: 'Requerimientos obligatorios de plazas vehiculares, bicicletas y carga/descarga según área útil construida.',
                entriesCount: '12 Tipologías Edilicias',
                rows: [
                    ['Vivienda Multifamiliar', '1 plaza / cada 90 m² útiles', '10% plazas visitas', '1 bici / cada 2 viviendas'],
                    ['Comercio y Centros Comerciales', '1 plaza / cada 35 m² área venta', 'Bahía carga obligatoria', '5% plazas accesibles'],
                    ['Oficinas Corporativas', '1 plaza / cada 45 m² útiles', 'Estacionamiento subterráneo', '1 bici / cada 100 m²'],
                    ['Equipamiento Hospitalario', '1 plaza / cada 2 camas', 'Área ambulancias exclusiva', 'Acceso nivelado universal']
                ]
            }
        ],
        table: {
            title: 'Tabla 2.1: Dimensiones Mínimas de Secciones Viales Normativas',
            subtitle: 'Valores expresados en metros lineales según clasificación funcional',
            headers: ['Tipo de Vía', 'Derecho Vía', 'Calzada Total', 'Mediana', 'Andén Peatonal', 'Velocidad Diseño'],
            rows: [
                ['Autopista Urbana', '60.00 m', '22.00 m', '6.00 m', '3.50 m', '80 km/h'],
                ['Pista Principal', '40.00 m', '14.40 m', '4.00 m', '3.00 m', '60 km/h'],
                ['Vía Colectora Mayor', '30.00 m', '13.20 m', '2.40 m', '2.50 m', '50 km/h'],
                ['Vía Colectora Menor', '24.00 m', '12.00 m', '1.50 m', '2.25 m', '40 km/h'],
                ['Calle Local', '14.00 m', '7.00 m', '0.00 m', '2.00 m', '30 km/h'],
                ['Pasaje Peatonal', '8.00 m', '0.00 m', '0.00 m', '4.00 m', 'Peatonal']
            ]
        },
        chart: {
            title: 'Distribución del Derecho de Vía en Pista Primaria (40m)',
            subtitle: 'Asignación espacial transversal en metros lineales',
            type: 'bar',
            labels: ['Calzada Vehicular', 'Andenes Peatonales', 'Franja Arborizada', 'Mediana Central', 'Ciclovía Segregada'],
            data: [14.4, 6.0, 5.6, 4.0, 3.0],
            colors: ['#063B27', '#0F6E4A', '#1EA874', '#D99B26', '#0284C7'],
            note: 'Prioriza la movilidad sostenible destinando más del 35% de la sección transversal al peatón, ciclista y arbolado urbano.'
        }
    },
    {
        id: 'libro-3',
        shortTitle: 'Libro 3',
        code: 'SNU-LIBRO-03',
        fullTitle: 'Libro 3: Fraccionamiento, Urbanizaciones y Densidades',
        description: 'Norma los procesos de lotificación, condominios horizontales y verticales, cesiones obligatorias de áreas comunales y estándares de densidad poblacional.',
        matrices: [
            {
                id: 'm3-1',
                code: 'MAT-L3-01',
                title: 'Matriz de Cesiones Obligatorias en Urbanizaciones',
                summary: 'Porcentajes del área útil a ceder a la municipalidad para parques, equipamiento institucional y vialidad.',
                entriesCount: '5 Rangos de Superficie',
                rows: [
                    ['Urbanización < 1.0 Ha', '10% Área Verde y Comunal', '5% Equipamiento Social', 'Vialidad según diseño'],
                    ['Urbanización 1.0 a 5.0 Ha', '12% Área Verde y Comunal', '6% Equipamiento Social', 'Continuidad vial primaria'],
                    ['Urbanización > 5.0 Ha', '15% Área Verde y Comunal', '8% Equipamiento Institucional', 'Reserva transporte público'],
                    ['Condominio Vertical', '15% Área Libre Permeable', 'Áreas recreativas internas', 'Mitigación vial externa']
                ]
            },
            {
                id: 'm3-2',
                code: 'MAT-L3-02',
                title: 'Matriz de Retiros Mínimos de Construcción',
                summary: 'Separaciones obligatorias respecto a linderos frontal, lateral y posterior según altura de edificación.',
                entriesCount: '4 Rangos de Altura',
                rows: [
                    ['Edificación 1 a 2 Pisos', 'Frontal: 3.00 m', 'Lateral: 0.00 / 1.50 m', 'Posterior: 3.00 m'],
                    ['Edificación 3 a 4 Pisos', 'Frontal: 4.00 m', 'Lateral: 2.50 m ambos lados', 'Posterior: 4.00 m'],
                    ['Edificación 5 a 8 Pisos', 'Frontal: 5.00 m', 'Lateral: 3.50 m ambos lados', 'Posterior: 5.00 m'],
                    ['Torre > 8 Pisos', 'Frontal: 6.00 m + Plazoleta', 'Lateral: H/5 (mín. 4.50 m)', 'Posterior: 6.00 m']
                ]
            }
        ],
        table: {
            title: 'Tabla 3.1: Densidades Habitacionales y Frente Mínimo de Lote',
            subtitle: 'Parámetros de subdivisión predial por categoría residencial',
            headers: ['Categoría', 'Densidad Bruta', 'Lote Mínimo', 'Frente Mín.', 'Área Libre Mín.', 'Viviendas / Ha'],
            rows: [
                ['ZR-1 Vertical', '650 hab/Ha', '300 m²', '12.00 m', '30 %', '130 viv/Ha'],
                ['ZR-2 Media-Alta', '400 hab/Ha', '200 m²', '10.00 m', '35 %', '80 viv/Ha'],
                ['ZR-3 Media', '250 hab/Ha', '250 m²', '10.00 m', '40 %', '50 viv/Ha'],
                ['ZR-4 Baja', '120 hab/Ha', '450 m²', '15.00 m', '45 %', '24 viv/Ha'],
                ['ZPR Periurbana', '60 hab/Ha', '1,000 m²', '20.00 m', '65 %', '12 viv/Ha']
            ]
        },
        chart: {
            title: 'Densidad Habitacional Máxima por Zona (Hab/Ha)',
            subtitle: 'Capacidad de carga poblacional permitida',
            type: 'bar',
            labels: ['ZR-1 Vertical', 'ZR-2 Media-Alta', 'ZR-3 Media', 'ZR-4 Baja', 'ZPR Periurbana'],
            data: [650, 400, 250, 120, 60],
            colors: ['#042619', '#063B27', '#0F6E4A', '#1EA874', '#D99B26'],
            note: 'La densificación vertical en corredores dotados de infraestructura reduce la expansión horizontal sobre la cuenca sur.'
        }
    },
    {
        id: 'libro-4',
        shortTitle: 'Libro 4',
        code: 'SNU-LIBRO-04',
        fullTitle: 'Libro 4: Equipamiento Urbano e Infraestructura de Servicios',
        description: 'Establece los radios de cobertura, superficie mínima de terreno y estándares de diseño para equipamientos educativos, de salud, recreativos y redes técnicas.',
        matrices: [
            {
                id: 'm4-1',
                code: 'MAT-L4-01',
                title: 'Matriz de Estándares de Equipamiento Social por Escala',
                summary: 'Define población atendida, radio de influencia peatonal y superficie mínima requerida por equipamiento.',
                entriesCount: '8 Subsistemas Sociales',
                rows: [
                    ['Educación Preescolar y Primaria', 'Población: 5,000 hab', 'Radio: 500 m (caminable)', 'Terreno mín: 2,500 m²'],
                    ['Centro de Salud Familiar', 'Población: 15,000 hab', 'Radio: 1,200 m', 'Terreno mín: 3,200 m²'],
                    ['Parque Vecinal y Cancha', 'Población: 3,500 hab', 'Radio: 400 m', 'Terreno mín: 1,800 m²'],
                    ['Centro Cultural / Biblioteca', 'Población: 30,000 hab', 'Radio: 2,500 m', 'Terreno mín: 4,000 m²']
                ]
            },
            {
                id: 'm4-2',
                code: 'MAT-L4-02',
                title: 'Matriz de Infraestructura Hidrosanitaria y Drenaje Pluvial',
                summary: 'Criterios obligatorios de retención pluvial en sitio, alcantarillado sanitario y redes soterradas.',
                entriesCount: '5 Sistemas Técnicos',
                rows: [
                    ['Drenaje Pluvial Sostenible', 'Tanque laminación obligatorio', 'Caudal post ≤ pre-proyecto', 'Pozos de infiltración'],
                    ['Agua Potable y Contra Incendios', 'Hidrantes cada 150 m', 'Cisterna reserva 48 hrs', 'Presión mín. 15 m.c.a.'],
                    ['Alcantarillado Sanitario', 'Conexión red colectora', 'Planta tratamiento si no hay red', 'Separación estanca pluvial'],
                    ['Energía y Telecomunicaciones', 'Ductería subterránea en CC/ZR-1', 'Transformadores en recinto', 'Alumbrado LED eficiente']
                ]
            }
        ],
        table: {
            title: 'Tabla 4.1: Cobertura y Requerimientos de Equipamiento Urbano',
            subtitle: 'Indicadores normativos por habitante y radio de servicio',
            headers: ['Subsistema', 'Equipamiento', 'Índice (m²/hab)', 'Radio Servicio', 'Terreno Mín.', 'Nivel Cobertura'],
            rows: [
                ['Educación', 'Escuela Primaria', '1.20 m²/hab', '500 m', '2,500 m²', 'Vecinal'],
                ['Educación', 'Instituto Secundaria', '1.50 m²/hab', '1,500 m', '6,000 m²', 'Distrital'],
                ['Salud', 'Puesto / Centro Salud', '0.45 m²/hab', '1,200 m', '3,200 m²', 'Sectorial'],
                ['Recreación', 'Parque Urbano Distrital', '4.50 m²/hab', '2,000 m', '25,000 m²', 'Distrital'],
                ['Deporte', 'Polideportivo Municipal', '1.80 m²/hab', '3,000 m', '15,000 m²', 'Metropolitano']
            ]
        },
        chart: {
            title: 'Índice Normativo de Suelo por Equipamiento (m²/hab)',
            subtitle: 'Estándar objetivo de dotación urbana en nuevos desarrollos',
            type: 'bar',
            labels: ['Parques y Áreas Verdes', 'Deporte y Recreación', 'Educación', 'Cultura y Cívico', 'Salud'],
            data: [4.5, 1.8, 1.5, 0.8, 0.45],
            colors: ['#059669', '#0284C7', '#D99B26', '#7C3AED', '#DC2626'],
            note: 'Los estándares aseguran la proximidad de servicios esenciales bajo el modelo de ciudad compacta de 15 minutos.'
        }
    },
    {
        id: 'libro-5',
        shortTitle: 'Libro 5',
        code: 'SNU-LIBRO-05',
        fullTitle: 'Libro 5: Gestión Ambiental, Cuenca Sur y Reducción de Riesgos',
        description: 'Regula la protección de recursos hídricos, zonas de recarga acuífera, franjas de seguridad en cauces, taludes y estudios de microzonificación sísmica.',
        matrices: [
            {
                id: 'm5-1',
                code: 'MAT-L5-01',
                title: 'Matriz de Restricciones por Amenaza Geológica e Hidrometeorológica',
                summary: 'Define zonas no urbanizables, retiros de falla sísmica y obras de mitigación obligatorias.',
                entriesCount: '6 Categorías de Amenaza',
                rows: [
                    ['Falla Geológica Comprobada', 'Franja retiro: 15.0 m a cada lado', 'Prohibida edificación habitable', 'Uso permitido: Área verde'],
                    ['Cauce Pluvial Primario', 'Franja retiro: 25.0 m desde borde', 'Prohibido relleno o estrechamiento', 'Muro gavión / Talud vegetal'],
                    ['Borde de Laguna Cratérica', 'Franja protección: 100.0 m', 'Prohibido vertido o urbanización', 'Senderismo ecológico'],
                    ['Pendiente > 30% (Cuenca Sur)', 'Zona de Conservación Hídrica', 'Impermeabilización máx. 15%', 'Estudio geotécnico estricto']
                ]
            },
            {
                id: 'm5-2',
                code: 'MAT-L5-02',
                title: 'Matriz de Arborización Urbana y Permeabilidad del Suelo',
                summary: 'Cuota mínima de árboles nativos por lote y porcentaje de superficie permeable para recarga del acuífero.',
                entriesCount: '5 Zonas Climáticas/Hídricas',
                rows: [
                    ['Subcuenca Alta (Sur)', 'Suelo Permeable Mín: 65%', '1 árbol / cada 60 m² terreno', 'Especies nativas perennes'],
                    ['Subcuenca Media', 'Suelo Permeable Mín: 40%', '1 árbol / cada 80 m² terreno', 'Pavimento permeable en parqueos'],
                    ['Subcuenca Baja (Costera)', 'Suelo Permeable Mín: 30%', '1 árbol / cada 100 m² terreno', 'Jardines de lluvia en aceras'],
                    ['Corredores Viales', 'Alcorques cada 8.0 m', 'Copa frondosa de sombra', 'Riego por captación pluvial']
                ]
            }
        ],
        table: {
            title: 'Tabla 5.1: Franjas de Protección Ambiental y Retiros de Seguridad',
            subtitle: 'Distancias mínimas no edificables medidas desde el borde del elemento natural',
            headers: ['Elemento Natural / Riesgo', 'Franja Protección', 'Uso Permitido', 'Permiso Requerido', 'Nivel Restricción'],
            rows: [
                ['Lagunas Cratéricas', '100.00 m', 'Conservación y Miradores', 'MARENA + ALMA', 'Máxima'],
                ['Cauces Primarios', '25.00 m', 'Parques Lineales / Ciclovía', 'Dirección Ambiental', 'Alta'],
                ['Cauces Secundarios', '15.00 m', 'Franja Verde Amortiguamiento', 'Dirección Ambiental', 'Alta'],
                ['Fallas Sísmicas Activas', '15.00 m', 'Estacionamiento abierto / Jardín', 'Estudio Paleosísmico', 'Crítica'],
                ['Costa Lago Xolotlán', '50.00 m', 'Malecón y Espacio Público', 'Plan Especial Costero', 'Alta']
            ]
        },
        chart: {
            title: 'Requerimiento Mínimo de Permeabilidad del Suelo (%)',
            subtitle: 'Porcentaje de terreno natural libre de impermeabilización por subcuenca',
            type: 'doughnut',
            labels: ['Cuenca Alta (Recarga)', 'Cuenca Media (Transición)', 'Cuenca Baja (Urbana)', 'Áreas Protegidas'],
            data: [65, 40, 30, 90],
            colors: ['#047857', '#10B981', '#D99B26', '#063B27'],
            note: 'Garantiza la infiltración natural hacia el acuífero de Managua y reduce la escorrentía superficial en época lluviosa.'
        }
    },
    {
        id: 'libro-6',
        shortTitle: 'Libro 6',
        code: 'SNU-LIBRO-06',
        fullTitle: 'Libro 6: Normas de Construcción, Habitabilidad y Permisos',
        description: 'Regula los requisitos arquitectónicos de habitabilidad, iluminación, ventilación natural, seguridad contra incendios, accesibilidad universal y trámites de permiso de construcción.',
        matrices: [
            {
                id: 'm6-1',
                code: 'MAT-L6-01',
                title: 'Matriz de Requisitos para Permiso de Construcción por Categoría',
                summary: 'Documentación técnica exigida según magnitud de la obra (Obra Menor, Mediana y Mayor Complejidad).',
                entriesCount: '4 Categorías de Obra',
                rows: [
                    ['Categoría A: Obra Menor (≤ 60 m²)', 'Constancia Uso de Suelo', 'Croquis arquitectónico firmado', 'Resolución en 5 días hábiles'],
                    ['Categoría B: Vivienda / Comercio (61-500 m²)', 'Planos Arq. + Estructurales', 'Memoria cálculo estructural', 'Resolución en 12 días hábiles'],
                    ['Categoría C: Edificación (501-2,500 m²)', 'Juego completo ingenierías', 'Aval Bomberos + Estudio Suelos', 'Resolución en 20 días hábiles'],
                    ['Categoría D: Gran Escala (> 2,500 m²)', 'Impacto Vial y Ambiental', 'Revisión estructural por pares', 'Comisión Técnica Integral']
                ]
            },
            {
                id: 'm6-2',
                code: 'MAT-L6-02',
                title: 'Matriz de Habitabilidad y Accesibilidad Universal (NTON)',
                summary: 'Dimensiones mínimas de locales habitables, vanos de ventilación, rampas y ascensores.',
                entriesCount: '6 Estándares Edilicios',
                rows: [
                    ['Locales Habitables (Dormitorios/Sala)', 'Área mín: 9.00 m² / Lado: 2.70 m', 'Altura libre mín: 2.60 m', 'Ventilación natural ≥ 15% piso'],
                    ['Circulaciones y Escaleras', 'Ancho mín. escalera: 1.20 m', 'Huella ≥ 0.28m / Contrahuella ≤ 0.18m', 'Pasamanos doble altura'],
                    ['Rampas Accesibilidad Universal', 'Pendiente máxima: 8%', 'Ancho libre mínimo: 1.20 m', 'Descanso cada 9.00 m'],
                    ['Edificios > 4 Niveles', 'Ascensor obligatorio', 'Cabina accesible (1.10 × 1.40m)', 'Escalera presurizada emergencia']
                ]
            }
        ],
        table: {
            title: 'Tabla 6.1: Estándares Mínimos de Habitabilidad y Seguridad Edilicia',
            subtitle: 'Dimensiones reglamentarias para aprobación de planos arquitectónicos',
            headers: ['Elemento Arquitectónico', 'Dimensión Mínima', 'Altura Libre', 'Iluminación / Vent.', 'Norma Aplicable'],
            rows: [
                ['Dormitorio Principal', '9.00 m² (lado 2.70m)', '2.60 m', '15% área de piso', 'SNU-L6 Art. 14'],
                ['Cocina / Área Servicio', '4.50 m² (lado 1.60m)', '2.40 m', '12% o ducto mecánico', 'SNU-L6 Art. 16'],
                ['Patio de Iluminación', '3.00 m × 3.00 m', 'A cielo abierto', 'Incrementa +0.5m/piso', 'SNU-L6 Art. 22'],
                ['Pasillo Uso Público', '1.50 m ancho libre', '2.40 m', 'Señalización fotolum.', 'SNU-L6 Art. 31'],
                ['Rampa Vehicular', '3.50 m (1 sentido)', '2.20 m libre', 'Pendiente máx. 15%', 'SNU-L6 Art. 45']
            ]
        },
        chart: {
            title: 'Tiempos Máximos de Respuesta de Permisos (Días Hábiles)',
            subtitle: 'Compromiso de eficiencia administrativa por categoría de proyecto',
            type: 'bar',
            labels: ['Cat. A: Obra Menor', 'Cat. B: Obra Mediana', 'Cat. C: Obra Mayor', 'Cat. D: Gran Escala'],
            data: [5, 12, 20, 30],
            colors: ['#10B981', '#0F6E4A', '#D99B26', '#063B27'],
            note: 'Plazos sujetos a la presentación completa de los requisitos técnicos en la Ventanilla Única de Construcción.'
        }
    }
];

let currentBookIndex = 0;
let currentChartInstance = null;
let currentModalMatrix = null;

function renderBookTabs() {
    const tabsContainer = document.getElementById('books-tabs');
    tabsContainer.innerHTML = '';

    BOOKS_DATA.forEach((book, idx) => {
        const isActive = idx === currentBookIndex;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.setAttribute('aria-selected', isActive);
        btn.className = `shrink-0 px-4 py-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
            isActive
                ? 'bg-alma-900 border-alma-900 text-white shadow-md ring-2 ring-gold-400/50'
                : 'bg-white border-slate-200 text-slate-700 hover:border-alma-600 hover:bg-alma-50/60'
        }`;

        btn.innerHTML = `
            <div class="flex items-center justify-between w-full mb-1">
                <span class="font-display font-extrabold text-xs uppercase tracking-wider ${isActive ? 'text-gold-400' : 'text-alma-700'}">
                    ${book.shortTitle}
                </span>
                <span class="w-2 h-2 rounded-full ${isActive ? 'bg-emerald-400' : 'bg-slate-200'}"></span>
            </div>
            <div class="font-display font-semibold text-xs leading-snug line-clamp-2">
                ${book.fullTitle.replace(/^Libro [IVX]+:\s*/, '')}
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

    document.getElementById('active-book-badge').textContent = book.shortTitle.toUpperCase();
    document.getElementById('active-book-code').textContent = book.code;
    document.getElementById('active-book-title').textContent = book.fullTitle;
    document.getElementById('active-book-desc').textContent = book.description;
    document.getElementById('compendium-btn-label').textContent = `Descargar Compendio ${book.shortTitle}`;

    const matricesGrid = document.getElementById('book-matrices-grid');
    matricesGrid.innerHTML = '';

    book.matrices.forEach((matrix, mIdx) => {
        const card = document.createElement('div');
        card.className = 'p-5 rounded-2xl border border-slate-200/90 bg-slate-50/70 hover:bg-white hover:border-alma-600/50 hover:shadow-card transition-all flex flex-col justify-between gap-4';

        const previewRowsHtml = matrix.rows.slice(0, 2).map(r => `
            <div class="flex items-center justify-between text-xs py-1.5 border-b border-slate-200/60 last:border-none gap-2">
                <span class="font-semibold text-slate-800 truncate">${r[0]}</span>
                <span class="text-alma-800 bg-alma-100/80 px-2 py-0.5 rounded font-medium shrink-0">${r[1]}</span>
            </div>
        `).join('');

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="px-2.5 py-0.5 rounded-md bg-alma-900 text-gold-400 font-mono text-[11px] font-bold">
                        ${matrix.code}
                    </span>
                    <span class="text-[11px] font-semibold text-slate-500">
                        ${matrix.entriesCount}
                    </span>
                </div>
                <h5 class="font-display font-bold text-base text-slate-900 mb-1.5">
                    ${matrix.title}
                </h5>
                <p class="text-xs text-slate-600 leading-relaxed mb-3">
                    ${matrix.summary}
                </p>
                <div class="p-3 rounded-xl bg-white border border-slate-200/70 space-y-0.5">
                    ${previewRowsHtml}
                </div>
            </div>

            <div class="flex items-center justify-between pt-2 border-t border-slate-200/70">
                <button onclick="openMatrixModal(${currentBookIndex}, ${mIdx})" class="text-xs font-display font-bold text-alma-800 hover:text-alma-600 flex items-center gap-1.5 cursor-pointer">
                    <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                    <span>Inspeccionar Matriz</span>
                </button>
                <button onclick="downloadMatrixCSV(${currentBookIndex}, ${mIdx})" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-alma-700 text-slate-700 hover:text-alma-900 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer">
                    <i data-lucide="download" class="w-3.5 h-3.5 text-alma-700"></i>
                    <span>CSV</span>
                </button>
            </div>
        `;
        matricesGrid.appendChild(card);
    });

    document.getElementById('active-table-title').textContent = book.table.title;
    document.getElementById('active-table-subtitle').textContent = book.table.subtitle;
    document.getElementById('table-search-input').value = '';

    renderBookTableRows(book.table.headers, book.table.rows);
    renderBookChart(book.chart);

    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderBookTableRows(headers, rows) {
    const thead = document.getElementById('book-table-head');
    const tbody = document.getElementById('book-table-body');

    thead.innerHTML = `
        <tr>
            ${headers.map(h => `<th class="py-3.5 px-4 font-semibold whitespace-nowrap">${h}</th>`).join('')}
        </tr>
    `;

    if (rows.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="${headers.length}" class="py-8 text-center text-slate-400 text-xs">
                    No se encontraron registros que coincidan con el filtro.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = rows.map(row => `
        <tr class="hover:bg-alma-50/70 transition-colors">
            ${row.map((cell, cIdx) => `
                <td class="py-3 px-4 whitespace-nowrap ${cIdx === 0 ? 'font-mono font-bold text-alma-800 text-xs' : 'text-xs sm:text-sm'}">
                    ${cell}
                </td>
            `).join('')}
        </tr>
    `).join('');
}

function renderBookChart(chartData) {
    document.getElementById('active-chart-title').textContent = chartData.title;
    document.getElementById('active-chart-subtitle').textContent = chartData.subtitle;
    document.getElementById('active-chart-note').innerHTML = `
        <i data-lucide="info" class="w-4 h-4 text-alma-700 shrink-0 mt-0.5"></i>
        <span>${chartData.note}</span>
    `;

    const ctx = document.getElementById('bookStatsChart').getContext('2d');

    if (currentChartInstance) {
        currentChartInstance.destroy();
    }

    const isDoughnut = chartData.type === 'doughnut';

    currentChartInstance = new Chart(ctx, {
        type: chartData.type,
        data: {
            labels: chartData.labels,
            datasets: [{
                label: chartData.title,
                data: chartData.data,
                backgroundColor: chartData.colors,
                borderColor: isDoughnut ? '#FFFFFF' : chartData.colors,
                borderWidth: isDoughnut ? 3 : 0,
                borderRadius: isDoughnut ? 0 : 8,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: isDoughnut,
                    position: 'bottom',
                    labels: {
                        boxWidth: 12,
                        padding: 14,
                        font: { family: 'Inter', size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: '#042619',
                    titleFont: { family: 'Plus Jakarta Sans', size: 12 },
                    bodyFont: { family: 'Inter', size: 12 },
                    padding: 10,
                    cornerRadius: 10
                }
            },
            scales: isDoughnut ? {} : {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(15, 23, 42, 0.06)' },
                    ticks: { font: { family: 'Inter', size: 11 }, color: '#475569' }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { family: 'Inter', size: 10 }, color: '#475569' }
                }
            }
        }
    });
}

function openMatrixModal(bookIdx, matrixIdx) {
    const book = BOOKS_DATA[bookIdx];
    const matrix = book.matrices[matrixIdx];
    currentModalMatrix = { bookIdx, matrixIdx };

    document.getElementById('matrix-modal-title').textContent = `${matrix.code} — ${matrix.title}`;

    const rowsHtml = matrix.rows.map(r => `
        <tr class="border-b border-slate-100 hover:bg-alma-50/50">
            ${r.map((col, i) => `<td class="p-3 ${i === 0 ? 'font-bold text-alma-900 bg-slate-50/70' : ''}">${col}</td>`).join('')}
        </tr>
    `).join('');

    document.getElementById('matrix-modal-body').innerHTML = `
        <p class="text-slate-600 leading-relaxed">${matrix.summary}</p>
        <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead class="bg-alma-950 text-white font-display text-xs uppercase">
                    <tr>
                        <th class="p-3">Categoría / Parámetro</th>
                        <th class="p-3">Disposición 1</th>
                        <th class="p-3">Disposición 2</th>
                        <th class="p-3">Observación Técnica</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    `;

    const modal = document.getElementById('matrix-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeMatrixModal() {
    const modal = document.getElementById('matrix-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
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

function downloadMatrixCSV(bookIdx, matrixIdx) {
    const book = BOOKS_DATA[bookIdx];
    const matrix = book.matrices[matrixIdx];
    const csvLines = [
        `"ALCALDÍA DE MANAGUA - DIRECCIÓN ESPECÍFICA DE URBANISMO"`,
        `"${book.fullTitle}"`,
        `"${matrix.code} - ${matrix.title}"`,
        '',
        '"Categoría","Disposición 1","Disposición 2","Observación Técnica"',
        ...matrix.rows.map(r => r.map(c => `"${c}"`).join(','))
    ];
    const filename = `${matrix.code}_Matriz_Normativa.csv`;
    triggerTextDownload(filename, csvLines.join('\n'));
    showToast(`Matriz descargada: ${filename}`);
}

function downloadActiveTableCSV() {
    const book = BOOKS_DATA[currentBookIndex];
    const csvLines = [
        `"ALCALDÍA DE MANAGUA - SISTEMA NORMATIVO URBANÍSTICO"`,
        `"${book.fullTitle}"`,
        `"${book.table.title}"`,
        '',
        book.table.headers.map(h => `"${h}"`).join(','),
        ...book.table.rows.map(r => r.map(c => `"${c}"`).join(','))
    ];
    const filename = `${book.code}_Tabla_Tecnica.csv`;
    triggerTextDownload(filename, csvLines.join('\n'));
    showToast(`Tabla técnica descargada: ${filename}`);
}

function downloadActiveChartImage() {
    if (!currentChartInstance) return;
    const book = BOOKS_DATA[currentBookIndex];
    const link = document.createElement('a');
    link.href = currentChartInstance.toBase64Image('image/png', 1);
    link.download = `${book.code}_Grafico_Estadistico.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Gráfico guardado: ${book.code}_Grafico_Estadistico.png`);
}

function downloadActiveBookCompendium() {
    const book = BOOKS_DATA[currentBookIndex];
    let report = `====================================================================\n`;
    report += `ALCALDÍA DE MANAGUA — DIRECCIÓN ESPECÍFICA DE URBANISMO\n`;
    report += `SISTEMA NORMATIVO URBANÍSTICO (SNU)\n`;
    report += `====================================================================\n\n`;
    report += `${book.fullTitle.toUpperCase()}\n`;
    report += `Código: ${book.code}\n`;
    report += `Descripción: ${book.description}\n\n`;

    report += `--- 1. MATRICES NORMATIVAS ---\n`;
    book.matrices.forEach(m => {
        report += `\n[${m.code}] ${m.title}\n${m.summary}\n`;
        m.rows.forEach(r => {
            report += `  • ${r.join(' | ')}\n`;
        });
    });

    report += `\n--- 2. ${book.table.title.toUpperCase()} ---\n`;
    report += `${book.table.headers.join(' | ')}\n`;
    book.table.rows.forEach(r => {
        report += `  ${r.join(' | ')}\n`;
    });

    report += `\n--- 3. INDICADORES DEL GRÁFICO (${book.chart.title}) ---\n`;
    book.chart.labels.forEach((lbl, idx) => {
        report += `  • ${lbl}: ${book.chart.data[idx]}\n`;
    });

    const filename = `Compendio_${book.code}.txt`;
    triggerTextDownload(filename, report, 'text/plain;charset=utf-8;');
    showToast(`Compendio técnico descargado: ${filename}`);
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

    document.getElementById('close-matrix-modal').addEventListener('click', closeMatrixModal);
    document.getElementById('matrix-modal-download').addEventListener('click', () => {
        if (currentModalMatrix) {
            downloadMatrixCSV(currentModalMatrix.bookIdx, currentModalMatrix.matrixIdx);
        }
    });
    document.getElementById('matrix-modal').addEventListener('click', (e) => {
        if (e.target.id === 'matrix-modal') closeMatrixModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMapLightbox();
            closeMatrixModal();
        }
    });

    document.getElementById('table-search-input').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const book = BOOKS_DATA[currentBookIndex];
        const filteredRows = book.table.rows.filter(row =>
            row.some(cell => cell.toLowerCase().includes(query))
        );
        renderBookTableRows(book.table.headers, filteredRows);
    });

    document.getElementById('download-table-btn').addEventListener('click', downloadActiveTableCSV);
    document.getElementById('download-chart-btn').addEventListener('click', downloadActiveChartImage);
    document.getElementById('download-book-compendium-btn').addEventListener('click', downloadActiveBookCompendium);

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