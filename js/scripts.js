document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const sidebarItems = document.querySelectorAll('.sidebar-nav a'); // Seleciona todos os links da sidebar

    // Evento para abrir/fechar a sidebar ao clicar no botão do menu
    menuBtn.addEventListener('click', () => {
        // Alterna a classe 'open' para mostrar ou esconder a sidebar
        sidebar.classList.toggle('open');
    });

    // Adiciona um evento de clique a cada item da sidebar
    sidebarItems.forEach(item => {
        item.addEventListener('click', (event) => {
            // Verifica se o link é uma âncora (começa com '#') e não um link para outra página
            if (item.getAttribute('href').startsWith('#')) {
                // Remove a classe 'open' para fechar a sidebar
                sidebar.classList.remove('open');
            }
        });
    });

    // Você pode adicionar um evento para fechar a sidebar se o usuário clicar fora dela, se quiser.
    document.addEventListener('click', (event) => {
        if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
            sidebar.classList.remove('open');
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.querySelector('.events-carousel');
    const container = document.querySelector('.carousel-container');
    const items = document.querySelectorAll('.poster-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentIndex = 0;

    // Função para atualizar a exibição do carrossel
    function updateCarousel() {
        // Remove a classe 'active' de todos os itens
        items.forEach((item, index) => {
            item.classList.remove('active', 'side-left', 'side-right');
            // Oculta todos os itens para um layout mais limpo
            item.style.opacity = '0.5';
            item.style.transform = 'scale(0.8)';
        });

        // Adiciona a classe 'active' ao item central
        items[currentIndex].classList.add('active');
        items[currentIndex].style.opacity = '1';
        items[currentIndex].style.transform = 'scale(1.1)';

        // Define as classes para os itens laterais
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        const nextIndex = (currentIndex + 1) % items.length;
        items[prevIndex].classList.add('side-left');
        items[prevIndex].style.opacity = '0.8';
        items[prevIndex].style.transform = 'scale(0.9)';

        items[nextIndex].classList.add('side-right');
        items[nextIndex].style.opacity = '0.8';
        items[nextIndex].style.transform = 'scale(0.9)';

        // Translação para centralizar o item ativo
        const itemWidth = items[0].offsetWidth;
        container.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
    }

    // Event listener para o botão "Próximo"
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
    });

    // Event listener para o botão "Anterior"
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel();
    });

    // Inicia o carrossel na primeira imagem
    updateCarousel();
});

document.addEventListener('DOMContentLoaded', () => {

    // Seleciona todos os elementos com a classe 'fade-in-section'
    const sections = document.querySelectorAll('.fade-in-section');

    // Opções para o Intersection Observer
    const options = {
        root: null, // Usa o viewport como o contêiner de observação
        rootMargin: '0px',
        threshold: 0.2 // A animação será acionada quando 20% do elemento estiver visível
    };

    // Cria um novo Intersection Observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento estiver visível na viewport
            if (entry.isIntersecting) {
                // Adiciona a classe 'is-visible' para acionar a animação
                entry.target.classList.add('is-visible');
                // Pára de observar o elemento para que a animação não se repita
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observa cada uma das seções
    sections.forEach(section => {
        observer.observe(section);
    });
});