// Sistema de almacenamiento en memoria
let articles = {
    noticias: [],
    actividades: [],
    deportes: [],
    cultura: []
};

// Datos de ejemplo iniciales
const exampleData = {
    noticias: [
        {
            id: 1,
            titulo: "Inauguración del Año Escolar 2025",
            autor: "Dirección General",
            fecha: "2025-02-01",
            contenido: "Con gran entusiasmo inauguramos el nuevo año escolar 2025. Damos la bienvenida a todos los estudiantes, docentes y personal administrativo. Este año promete estar lleno de nuevos desafíos y oportunidades de aprendizaje para toda nuestra comunidad educativa.",
            imagen: ""
        },
        {
            id: 2,
            titulo: "Nuevos Laboratorios de Ciencias",
            autor: "Coordinación Académica",
            fecha: "2025-02-15",
            contenido: "Nos complace anunciar la apertura de nuestros nuevos laboratorios de ciencias, equipados con tecnología de última generación para mejorar la experiencia de aprendizaje de nuestros estudiantes. Estos espacios permitirán desarrollar experimentos más complejos y fomentar la investigación científica.",
            imagen: ""
        }
    ],
    actividades: [
        {
            id: 3,
            titulo: "Feria de Ciencias 2025",
            autor: "Departamento de Ciencias",
            fecha: "2025-03-10",
            contenido: "Se llevará a cabo la Feria de Ciencias anual donde los estudiantes presentarán sus proyectos innovadores. Los padres de familia están cordialmente invitados a participar y conocer los trabajos de investigación que han desarrollado nuestros alumnos durante este año escolar.",
            imagen: ""
        }
    ],
    deportes: [
        {
            id: 4,
            titulo: "Campeonato Intercolegial de Fútbol",
            autor: "Profesor de Educación Física",
            fecha: "2025-04-05",
            contenido: "Nuestro equipo de fútbol se prepara para el campeonato intercolegial que se realizará el próximo mes. Los entrenamientos se intensifican y nuestros estudiantes demuestran gran compromiso y dedicación. ¡Vamos a apoyar a nuestros deportistas en esta importante competencia!",
            imagen: ""
        }
    ],
    cultura: [
        {
            id: 5,
            titulo: "Festival de Danza Folklórica",
            autor: "Departamento Cultural",
            fecha: "2025-05-20",
            contenido: "Celebramos la diversidad cultural con nuestro Festival de Danza Folklórica, donde estudiantes presentarán danzas tradicionales de diferentes regiones de Bolivia. Este evento busca preservar nuestras tradiciones y fortalecer la identidad cultural de nuestros jóvenes.",
            imagen: ""
        }
    ]
};

// Inicializar datos
function initializeData() {
    articles = JSON.parse(JSON.stringify(exampleData));
}

// Función para mostrar notificaciones personalizadas
function showNotification(message, type = 'success') {
    const notification = document.getElementById('custom-notification');
    const icon = notification.querySelector('.notification-icon');
    const messageEl = notification.querySelector('.notification-message');
    
    // Establecer el ícono según el tipo
    if (type === 'success') {
        icon.textContent = '✅';
        notification.className = 'notification success';
    } else if (type === 'error') {
        icon.textContent = '🛑';
        notification.className = 'notification error';
    } else {
        icon.textContent = '⚠️';
        notification.className = 'notification';
    }
    
    messageEl.textContent = message;
    notification.classList.add('show');
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Función para mostrar confirmación personalizada
function showConfirm(message) {
    return new Promise((resolve) => {
        const modal = document.getElementById('custom-confirm');
        const messageEl = modal.querySelector('.custom-modal-message');
        const acceptBtn = modal.querySelector('.btn-accept');
        const cancelBtn = modal.querySelector('.btn-cancel');
        
        messageEl.textContent = message;
        modal.classList.add('show');
        
        const handleAccept = () => {
            modal.classList.remove('show');
            acceptBtn.removeEventListener('click', handleAccept);
            cancelBtn.removeEventListener('click', handleCancel);
            resolve(true);
        };
        
        const handleCancel = () => {
            modal.classList.remove('show');
            acceptBtn.removeEventListener('click', handleAccept);
            cancelBtn.removeEventListener('click', handleCancel);
            resolve(false);
        };
        
        acceptBtn.addEventListener('click', handleAccept);
        cancelBtn.addEventListener('click', handleCancel);
    });
}

// Navegación
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

function navigateToSection(sectionName) {
    navButtons.forEach(btn => {
        if (btn.getAttribute('data-section') === sectionName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === sectionName) {
            section.classList.add('active');
        }
    });
    
    if (sectionName === 'inicio') {
        loadRecentArticles();
    } else if (['noticias', 'actividades', 'deportes', 'cultura'].includes(sectionName)) {
        loadArticles(sectionName);
    } else if (sectionName === 'admin') {
        loadAdminList();
    }
}

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetSection = button.getAttribute('data-section');
        navigateToSection(targetSection);
    });
});

// Cargar artículos recientes en la página de inicio
function loadRecentArticles() {
    const grid = document.getElementById('inicio-grid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    // Obtener todos los artículos y ordenarlos por fecha
    const allArticles = [];
    Object.keys(articles).forEach(category => {
        articles[category].forEach(article => {
            allArticles.push({ ...article, category });
        });
    });
    
    // Ordenar por fecha descendente y tomar los últimos 6
    allArticles.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    const recentArticles = allArticles.slice(0, 6);
    
    if (recentArticles.length === 0) {
        grid.innerHTML = '<p class="empty-message">No hay artículos publicados todavía.</p>';
        return;
    }
    
    recentArticles.forEach(article => {
        const card = createArticleCard(article, article.category);
        grid.appendChild(card);
    });
}

// Función para cargar artículos
function loadArticles(category) {
    const grid = document.getElementById(`${category}-grid`);
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (articles[category].length === 0) {
        grid.innerHTML = '<p class="empty-message">No hay publicaciones en esta sección todavía.</p>';
        return;
    }
    
    articles[category].forEach(article => {
        const card = createArticleCard(article, category);
        grid.appendChild(card);
    });
}

// Crear tarjeta de artículo
function createArticleCard(article, category) {
    const card = document.createElement('div');
    card.className = 'article-card';
    
    const imageHTML = article.imagen 
        ? `<img src="${article.imagen}" alt="${article.titulo}" onerror="this.style.display='none'">` 
        : '';
    
    const excerpt = article.contenido.length > 150 
        ? article.contenido.substring(0, 150) + '...' 
        : article.contenido;
    
    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = `
        ${imageHTML}
        <div>
            <h3>${article.titulo}</h3>
            <p class="date">📅 ${formatDate(article.fecha)}</p>
            <p class="author">✍️ ${article.autor}</p>
            <p class="excerpt">${excerpt}</p>
            <div style="display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap;">
                <button class="btn-read-more">📖 LEER MÁS</button>
                <button class="btn-delete-card">🗑️ ELIMINAR</button>
            </div>
        </div>
    `;
    
    card.appendChild(contentDiv);
    
    // Agregar evento click para abrir modal
    const readMoreBtn = card.querySelector('.btn-read-more');
    readMoreBtn.addEventListener('click', () => {
        openArticleModal(article);
    });
    
    // Agregar evento click para eliminar
    const deleteBtn = card.querySelector('.btn-delete-card');
    deleteBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const confirmed = await showConfirm('¿Estás seguro de que deseas eliminar este artículo?');
        if (confirmed) {
            deleteArticle(category, article.id);
        }
    });
    
    return card;
}

// Abrir modal con artículo completo
function openArticleModal(article) {
    let modal = document.getElementById('article-modal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'article-modal';
        modal.className = 'modal';
        document.body.appendChild(modal);
    }
    
    const imageHTML = article.imagen 
        ? `<img src="${article.imagen}" alt="${article.titulo}" class="modal-image" onerror="this.style.display='none'">` 
        : '';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${article.titulo}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="modal-meta">
                    <span>📅 ${formatDate(article.fecha)}</span>
                    <span class="author">✍️ ${article.autor}</span>
                </div>
                ${imageHTML}
                <p class="modal-text">${article.contenido}</p>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    // Cerrar modal
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Cerrar al hacer click fuera del contenido
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Cerrar con tecla ESC
    const escapeHandler = (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    };
    
    document.removeEventListener('keydown', escapeHandler);
    document.addEventListener('keydown', escapeHandler);
}

// Formatear fecha
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', options);
}

// Formulario de administración
document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    
    const form = document.getElementById('article-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const categoria = document.getElementById('categoria').value;
            const titulo = document.getElementById('titulo').value.trim();
            const autor = document.getElementById('autor').value;
            const contenido = document.getElementById('contenido').value;
            const imagen = document.getElementById('imagen').value;
            
            if (!categoria) {
                showNotification('Por favor selecciona una categoría', 'error');
                return;
            }

            // Validación de título
            const minLength = 10;
            const containsLetters = /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(titulo);
            
            if (titulo.length < minLength || !containsLetters) {
                showNotification(`El título debe ser descriptivo (mínimo ${minLength} caracteres) y no puede ser solo números o símbolos.`, 'error');
                return;
            }
            
            const newArticle = {
                id: Date.now(),
                titulo,
                autor,
                fecha: new Date().toISOString().split('T')[0],
                contenido,
                imagen
            };
            
            articles[categoria].push(newArticle);
            form.reset();
            showNotification('Artículo publicado exitosamente', 'success');
            loadAdminList();
            
            const activeSection = document.querySelector('.section.active');
            if (activeSection && activeSection.id === categoria) {
                loadArticles(categoria);
            }
        });
    }
    
    // Cargar artículos recientes en inicio
    loadRecentArticles();
});

// Cargar lista de administración
function loadAdminList() {
    const adminList = document.getElementById('admin-list');
    if (!adminList) return;
    
    adminList.innerHTML = '';
    
    let totalArticles = 0;
    
    Object.keys(articles).forEach(category => {
        articles[category].forEach(article => {
            totalArticles++;
            const item = document.createElement('div');
            item.className = 'admin-item';
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn-delete';
            deleteBtn.textContent = '🗑️ ELIMINAR';
            deleteBtn.addEventListener('click', async () => {
                const confirmed = await showConfirm('¿Estás seguro de que deseas eliminar este artículo?');
                if (confirmed) {
                    deleteArticle(category, article.id);
                }
            });
            
            const infoDiv = document.createElement('div');
            infoDiv.className = 'admin-item-info';
            infoDiv.innerHTML = `
                <h4>${article.titulo}</h4>
                <p>Categoría: ${category.toUpperCase()} | Fecha: ${formatDate(article.fecha)}</p>
            `;
            
            item.appendChild(infoDiv);
            item.appendChild(deleteBtn);
            
            adminList.appendChild(item);
        });
    });
    
    if (totalArticles === 0) {
        adminList.innerHTML = '<p class="empty-message">No hay artículos publicados.</p>';
    }
}

// Eliminar artículo
function deleteArticle(category, id) {
    articles[category] = articles[category].filter(article => article.id !== id);
    loadAdminList();
    
    const activeSection = document.querySelector('.section.active');
    if (activeSection && activeSection.id === category) {
        loadArticles(category);
    } else if (activeSection && activeSection.id === 'inicio') {
        loadRecentArticles();
    }
    
    showNotification('Artículo eliminado exitosamente', 'success');
}