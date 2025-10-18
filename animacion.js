    document.addEventListener('DOMContentLoaded', () => {
        const searchForm = document.getElementById('search-form');
        const searchInput = searchForm.querySelector('.search-bar');
        const searchButton = document.getElementById('search-button');

        // Función para saber si estamos en móvil (misma lógica que el CSS)
        const isMobile = () => window.innerWidth <= 768;

        // 1. MANEJO DE LA BÚSQUEDA
        searchForm.addEventListener('submit', (e) => {
            const query = searchInput.value.trim();

            if (isMobile()) {
                // En móvil, la barra de input está oculta,
                // por lo que el primer click en la lupa no debe buscar, sino actuar como placeholder/activador
                e.preventDefault(); 
                handleMobileSearchToggle(query);
            } else if (query === '') {
                // En PC, si el campo está vacío, impedimos el envío
                e.preventDefault();
                searchInput.focus();
            }
            // Si no es móvil y hay texto, se permite el envío normal del formulario (redirección)
        });

        // 2. LÓGICA DE ANIMACIÓN MÓVIL
        
        let isSearchActive = false; // Estado para saber si la barra está abierta en móvil
        
        function handleMobileSearchToggle(query) {
            
            // Si la barra ya estaba activa (segundo click o Enter) y hay texto, hacemos la búsqueda real.
            if (isSearchActive && query !== '') {
                searchForm.submit(); // Envío final.
                return;
            }

            // Primer click: Muestra el placeholder animado
            if (!isSearchActive) {
                // Paso 1: Activar el estado de búsqueda y la animación
                isSearchActive = true;
                searchButton.classList.add('is-searching');
                
                // Paso 2: Después de un tiempo, quitar la animación y mostrar el input.
                // Este "tiempo" simula que la interfaz "se mueve" para dejar espacio al input.
                setTimeout(() => {
                    // Quitamos la animación de los puntos
                    searchButton.classList.remove('is-searching');
                    
                    // Mostramos el input de búsqueda
                    searchInput.style.display = 'block'; 
                    searchInput.style.width = '10rem'; // Le damos un ancho para que aparezca
                    searchInput.style.paddingLeft = '1rem'; 
                    searchInput.focus();
                    
                    // La lupa vuelve a su posición, ahora como botón de envío real
                    searchButton.style.position = 'static';
                }, 700); // Duración de la animación (ajustable)
            } else {
                // Si la barra ya estaba visible y se hizo click, pero no hay texto, cerramos.
                resetMobileSearch();
            }
        }

        // Función para restablecer el estado al inicio (útil al cambiar tamaño de pantalla, por ejemplo)
        function resetMobileSearch() {
            isSearchActive = false;
            searchButton.classList.remove('is-searching');
            searchInput.style.display = 'none'; // Ocultamos el input
            searchInput.value = ''; // Limpiamos el valor
        }

        // Observamos el cambio de tamaño de pantalla para resetear la vista móvil
        window.addEventListener('resize', () => {
            if (!isMobile()) {
                // Restauramos la vista de PC por si se estaba buscando en móvil
                searchInput.style.display = 'block';
                searchInput.style.width = '12rem';
                searchInput.style.paddingLeft = '1rem';
                searchButton.style.position = 'absolute';
                isSearchActive = false;
                searchButton.classList.remove('is-searching');
            } else {
                // Aseguramos que el input esté oculto al iniciar en móvil
                if (!isSearchActive) {
                    searchInput.style.display = 'none';
                }
            }
        });

        // Asegurarse de que al cargar en móvil, el input esté oculto
        if (isMobile() && !isSearchActive) {
            searchInput.style.display = 'none';
        }
    });