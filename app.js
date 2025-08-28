const products = [
  {
    name: 'HP Essentials 255 G8 AMD',
    price: 289,
    stars: 4,
    reviews: 250,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
  },
  // Añade aquí al menos 9 productos más para tener un total de 10 productos
  // puedes cambiar los campos de cada objeto si es necesario para tu diseño...
  {
    name: 'Lenovo IdeaPad 3 15ADA3',
    price: 399,
    stars: 5,
    reviews: 150,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/31/317323/1398-lenovo-ideapad-3-15ada05-amd-3020e-8gb-128gb-ssd-156.jpg'
  },
  {
    name: 'Acer Aspire 5 A515-45',
    price: 499,
    stars: 4.5,
    reviews: 300,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1037/10370476/1597-acer-aspire-5-a515-45-amd-ryzen-5-5500u-8gb-512gb-ssd-156.jpg'
  },
  {
    name: 'Asus VivoBook 15 M515',
    price: 549,
    stars: 4,
    reviews: 200,
    seller: 'PcComponentes',
    image: 'https://dlcdnwebimgs.asus.com/gain/5c6b756c-ca00-409c-8341-c5ac5eeabf56//w300/fwebp'
  },
  {
    name: 'Dell Inspiron 15 3515',
    price: 599,
    stars: 4.5,
    reviews: 180,
    seller: 'PcComponentes',
    image: 'https://intercompras.com/images/product/DELL_D6DM6.jpg'
  },
  {
    name: 'MSI Modern 14 B5M',
    price: 699,
    stars: 5,
    reviews: 120,
    seller: 'PcComponentes',
    image: 'https://storage-asset.msi.com/global/picture/image/feature/nb/Modern/Modern14B5M/msi_nb-5.png'
  },
  {
    name: 'HP Pavilion 15-eh2024ns',
    price: 749,
    stars: 4.5,
    reviews: 220,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1086/10869891/1836-hp-15-fc0089ns-amd-ryzen-7-7730u-16gb-1tb-ssd-156.jpg'
  },
  {
    name: 'Lenovo Legion 5 15ACH6H',
    price: 899,
    stars: 5,
    reviews: 90,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1039/10392482/1124-lenovo-legion-5-15ach6h-amd-ryzen-7-5800h-16-gb-512gb-ssd-rtx-3070-156.jpg'
  },
  {
    name: 'Asus ROG Zephyrus G14',
    price: 1299,
    stars: 5,
    reviews: 60,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1087/10878963/1201-asus-rog-zephyrus-g14-ga403um-qs002-oled-amd-ryzen-9-270-32gb-1tb-ssd-rtx-5060-14.jpg'
  },
  {
    name: 'Apple MacBook Air M1',
    price: 1099,
    stars: 5,
    reviews: 300,
    seller: 'PcComponentes',
    image: 'https://www.backmarket.es/cdn-cgi/image/format%3Dauto%2Cquality%3D75%2Cwidth%3D640/https://d2e6ccujb3mkqf.cloudfront.net/7c5494ef-0af5-4b28-bf2a-524b1d284464-1_0a569569-357c-4d60-87c5-2691525f2ed3.jpg'
  }
];


// El header lleva
// 1 div con logo + menu hamburguesa button
// 1 div con una barra de búsqueda central con un desplegable a su izquierda, para elegir entre "Todo el catálogo" y "Reacondicionados"
// y 1 div con botón "Mi cuenta" y "Mi cesta" a la derecha.
// El botón del menú hamburguesa debe tener la clase "menu-button" y el logo del menú debe tener la clase "menu-img".
// Dentro del menú hamburguesa, después del img, debe poner "Todas las categorías" como texto del botón.


// Obtengo el elemento header del DOM
const header = document.querySelector('header');

// Creo el contenedor del logo y el menú
const logoMenuContainer = document.createElement('div');
logoMenuContainer.classList.add('logo-menu-container');

// Creo el logo
const logoImg = document.createElement('img');
logoImg.classList.add('logo-img');
logoImg.src = 'assets/media/svg/logos/pccomponentes.svg';
logoImg.alt = 'Logo de PCComponentes';
logoMenuContainer.appendChild(logoImg);

// Creo el botón del menú hamburguesa
const menuButton = document.createElement('button');
menuButton.classList.add('menu-button');

// Creo la imagen del menú hamburguesa
const menuImg = document.createElement('img');
menuImg.classList.add('menu-button-img');
menuImg.src = 'assets/media/svg/menu-hamburguesa.svg';
menuImg.alt = 'Menú';

// Primero añado la imagen al botón
menuButton.appendChild(menuImg);

// Luego añado el texto al botón
const menuText = document.createTextNode('Todas las categorías');
menuButton.appendChild(menuText);

// Añado el botón al contenedor
logoMenuContainer.appendChild(menuButton);

// Añado el contenedor completo al header
header.appendChild(logoMenuContainer);

// Creo el contenedor para la barra de búsqueda
const searchContainer = document.createElement('div');
searchContainer.classList.add('search-container');

// Creo el desplegable para la búsqueda
const searchSelect = document.createElement('select');
searchSelect.classList.add('search-select');

// Añado una flecha al desplegable
const arrowImg = document.createElement('img');
arrowImg.classList.add('search-select-arrow');
arrowImg.src = 'assets/media/svg/flecha-desplegable.png';
arrowImg.alt = 'Flecha desplegable';

// Añado la flecha al desplegable
searchSelect.appendChild(arrowImg);

// Creo las opciones del desplegable
const optionAll = document.createElement('option');
optionAll.value = 'all';
optionAll.textContent = 'Todo el catálogo';
const optionReacondicionados = document.createElement('option');
optionReacondicionados.value = 'refurbished';
optionReacondicionados.textContent = 'Reacondicionados';

// Añado las opciones al desplegable
searchSelect.appendChild(optionAll);
searchSelect.appendChild(optionReacondicionados);

// Creo la barra de búsqueda
const asideFiltersInput = document.createElement('input');
asideFiltersInput.classList.add('search-input');
asideFiltersInput.type = 'text';
asideFiltersInput.placeholder = 'Buscar';

// Creo el botón de búsqueda con una imagen de lupa
const searchButton = document.createElement('button');
searchButton.classList.add('search-button');
const searchButtonImg = document.createElement('img');
searchButtonImg.classList.add('search-button-img');
searchButtonImg.src = 'assets/media/svg/aylupita.svg';
searchButtonImg.alt = 'Buscar';

// Añado la imagen al botón de búsqueda
searchButton.appendChild(searchButtonImg);

// Añado el desplegable, la barra de búsqueda y el botón al contenedor de búsqueda
searchContainer.appendChild(searchSelect);
searchContainer.appendChild(asideFiltersInput);
searchContainer.appendChild(searchButton);

// Añado el contenedor de búsqueda al header
header.appendChild(searchContainer);

// Creo el contenedor para "Mi cuenta" y "Mi cesta"
const accountCartContainer = document.createElement('div');
accountCartContainer.classList.add('account-cart-container');

// Creo el botón "Mi cuenta"
const accountButton = document.createElement('button');
accountButton.classList.add('account-button');

// Creo la imagen del botón "Mi cuenta"
const accountButtonImg = document.createElement('img');
accountButtonImg.classList.add('account-button-img');
accountButtonImg.src = 'assets/media/svg/profile.svg';
accountButtonImg.alt = 'Mi cuenta';

// Añado la imagen al botón "Mi cuenta"
accountButton.appendChild(accountButtonImg);

// Añado el texto al botón "Mi cuenta"
const accountText = document.createTextNode('Mi cuenta');
accountButton.appendChild(accountText);

// Añado el botón "Mi cuenta" al contenedor
accountCartContainer.appendChild(accountButton);

// Creo el botón "Mi cesta"
const cartButton = document.createElement('button');
cartButton.classList.add('cart-button');

// Creo la imagen del botón "Mi cesta"
const cartButtonImg = document.createElement('img');
cartButtonImg.classList.add('cart-button-img');
cartButtonImg.src = 'assets/media/svg/carrito.svg';
cartButtonImg.alt = 'Mi cesta';

// Añado la imagen al botón "Mi cesta"
cartButton.appendChild(cartButtonImg);

// Añado el texto al botón "Mi cesta"
const cartText = document.createTextNode('Mi cesta');
cartButton.appendChild(cartText);

// Añado el botón "Mi cesta" al contenedor
accountCartContainer.appendChild(cartButton);

// Añado el contenedor de "Mi cuenta" y "Mi cesta" al header
header.appendChild(accountCartContainer);

// Obtengo el .header-divider del HTML
const headerDivider = document.querySelector('.header-divider');

// Creo una lista ul con li con enlaces a las ofertas destacadas
const featuredOffersList = document.createElement('ul');
featuredOffersList.classList.add('offers-list');

// Creo los elementos li con enlaces a las ofertas destacadas
const offer1 = document.createElement('li');
const offer1Link = document.createElement('a');
offer1Link.href = '#';
offer1Link.textContent = 'MSI week -35%';
offer1.appendChild(offer1Link);
const offer2 = document.createElement('li');
const offer2Link = document.createElement('a');
offer2Link.href = '#';
offer2Link.textContent = 'Ventilación y clima';
offer2.appendChild(offer2Link);
const offer3 = document.createElement('li');
const offer3Link = document.createElement('a');
offer3Link.href = '#';
offer3Link.textContent = '¡Ofertas TOP de la semana!';
offer3.appendChild(offer3Link);

// Añado los elementos li a la lista ul
featuredOffersList.appendChild(offer1);
featuredOffersList.appendChild(offer2);
featuredOffersList.appendChild(offer3);

// Añado la lista de ofertas destacadas al divider
headerDivider.appendChild(featuredOffersList);

// Obtengo el main del DOM
const main = document.querySelector('main');
main.classList.add('main')

const pathDescriptionContainer = document.createElement('div');
pathDescriptionContainer.classList.add('path-description-container');

pathDescriptionContainer.innerHTML = `
  <ul class="path-ul">
    <li><a href="#">Home</a></li>
    <li><img src="assets/media/svg/simbolo-mayor-que.svg" alt=">" class="flecha-derecha"/></li>
    <li><a href="#">Ordenadores</a></li>
    <li><img src="assets/media/svg/simbolo-mayor-que.svg" alt=">" class="flecha-derecha"/></li>
    <li><a href="#">Ordenadores Portátiles</a></li>
    <li><img src="assets/media/svg/simbolo-mayor-que.svg" alt=">" class="flecha-derecha"/></li>
    <li><a href="#">Portátiles</a></li>
  </ul>

  <h2>Portátiles</h2>
  <p class="description-p">
    Exprime hasta la última hora del día con 
    <span>nuestros portátiles de las mejores marcas:</span>
    <a href="#">HP</a>,
    <a href="#">Acer</a>,
    <a href="#">MSI</a>,
    <a href="#">Lenovo</a>,
    <a href="#">Dell</a>,
    <a href="#">Gigabyte</a>,
    <a href="#">LG</a>,
    <a href="#">Asus</a>
    <span> y </span>
    <a href="#">Macbook</a>
  </p>
`;

main.appendChild(pathDescriptionContainer);

// Creo un contenedor para los articulos
const articlesContainer = document.createElement('div');
articlesContainer.classList.add('articles-container');
// Añado el contenedor de artículos al main
main.appendChild(articlesContainer);

// Creo un article para los filtros
const filtersArticle = document.createElement('article');
filtersArticle.classList.add('filters-article');
filtersArticle.innerHTML = `
  <div class="help-card">
  <a href="#" class="help-card-link">
  <img src="assets/media/help-card.jpg" alt="Ayuda" class="help-card-img">
  </a>
  </div>
`;

// Añado el artículo de filtros al main
articlesContainer.appendChild(filtersArticle);

// Creo un div para filtros populares
const popularFiltersDiv = document.createElement('div');
popularFiltersDiv.classList.add('popular-filters');
// Creo un título para filtros populares
const popularFiltersTitle = document.createElement('h3');
popularFiltersTitle.classList.add('popular-filters-title');
popularFiltersTitle.textContent = 'Filtros populares';
// Añado el título al div de filtros populares
popularFiltersDiv.appendChild(popularFiltersTitle);
// Creo un ul para los filtros populares
const popularFiltersList = document.createElement('ul');
popularFiltersList.classList.add('popular-filters-list');
// Creo los filtros populares
const popularFilters = [
  'HP',
  '32GB RAM',
  'Asus',
  '16GB RAM',
  'Gaming',
  'Nuevo',
  'Portátil para thePower', 
]
// Itero sobre los filtros populares y creo un li con un enlace para cada uno
popularFilters.forEach(filter => {
  const filterItem = document.createElement('li');
  const filterLink = document.createElement('a');
  filterLink.classList.add('filter-link');
  filterLink.href = '#';
  filterLink.textContent = filter;
  filterItem.appendChild(filterLink);
  popularFiltersList.appendChild(filterItem);
});
// Añado la lista de filtros populares al div de filtros populares
popularFiltersDiv.appendChild(popularFiltersList);
// Añado el div de filtros populares al artículo de filtros
filtersArticle.appendChild(popularFiltersDiv);

// Creo un div para el input de busqueda de filtros, con un h3 de título y un div para el input y el boton de búsqueda
const asideFiltersDiv = document.createElement('div');
asideFiltersDiv.classList.add('aside-filters-search');
// Creo un título para la búsqueda de filtros
const asideFiltersInputTitle = document.createElement('h3');
asideFiltersInputTitle.classList.add('aside-filters-input-title');
asideFiltersInputTitle.textContent = 'Buscar filtros';
// Añado el título al div de búsqueda de filtros
asideFiltersDiv.appendChild(asideFiltersInputTitle);
// Creo un div para el input de búsqueda y el botón
const asideFiltersInputDiv = document.createElement('div');
asideFiltersInputDiv.classList.add('aside-filters-input-div');
// Creo el input de búsqueda
const filtersSearchInput = document.createElement('input');
filtersSearchInput.classList.add('search-filters-input');
filtersSearchInput.type = 'text';
filtersSearchInput.placeholder = 'Buscar filtros';
// Creo el botón de búsqueda con una imagen de lupa
const filtersSearchButton = document.createElement('button');
filtersSearchButton.classList.add('search-filters-button');
const filtersSearchButtonImg = document.createElement('img');
filtersSearchButtonImg.classList.add('search-filters-button-img');
filtersSearchButtonImg.src = 'assets/media/svg/aylupita.svg';
filtersSearchButtonImg.alt = 'Buscar filtros';
// Añado la imagen al botón de búsqueda de filtros
filtersSearchButton.appendChild(filtersSearchButtonImg);
// Añado el input de búsqueda y el botón al div de búsqueda de filtros
asideFiltersInputDiv.appendChild(filtersSearchInput);
asideFiltersInputDiv.appendChild(filtersSearchButton);
// Añado el div de búsqueda de filtros al div de búsqueda de filtros
asideFiltersDiv.appendChild(asideFiltersInputDiv);
// Añado el div de búsqueda de filtros al artículo de filtros
filtersArticle.appendChild(asideFiltersDiv);

// Creo un array con los filtros del aside a montar seguidos
const asideFilters = [
  'Precio',
  'Marcas',
  'Tipo de Portátil',
  'Memoria Ram',
  'Procesador',
  'Tarjeta Gráfica',
  'Idioma del Teclado',
  'Pulgadas',
  'Almacenamiento SSD',
  'Sistema Operativo',
  'Tipo Pantalla',
  'Inteligencia Artificial',
  'Resolución',
  'Color',
  'Frecuencia de Refresco',
  'Clase de Teclado',
  'Conectividad',
  'Autonomía',
  'Peso Portátiles',
  'Tipo de Teclado Portátil',
  'Destacados',
  'Entrega',
  'Vendido por',
  'Valoración',
  'Disponibilidad en tienda',
  'Estado del Artículo',
  ]

// Creo un div para los filtros del aside
const asideFiltersContainer = document.createElement('div');
asideFiltersContainer.classList.add('aside-filters-container');
// Añado el div de filtros del aside al artículo de filtros
filtersArticle.appendChild(asideFiltersContainer);
// Itero sobre el array de filtros y creo un div para cada uno
asideFilters.forEach(filter => {
  const filterDiv = document.createElement('div');
  filterDiv.classList.add('aside-filter-div');
  // Creo un h3 para el título del filtro
  const filterTitle = document.createElement('h3');
  filterTitle.classList.add('aside-filter-title');
  filterTitle.textContent = filter;
  // Añado el título al div del filtro
  filterDiv.appendChild(filterTitle);
  // Añado al div del filtro la flecha de desplegable
  const filterArrow = document.createElement('img');
  filterArrow.classList.add('aside-filter-arrow');
  filterArrow.src = 'assets/media/svg/flecha-desplegable.png';
  filterArrow.alt = 'Flecha desplegable';
  // Añado la flecha al div del filtro
  filterDiv.appendChild(filterArrow);
  // Añado cada div de filtro al div principal
  filtersArticle.appendChild(filterDiv)
});

// Creo una lista de enlaces para el aside

const asideHelpLinks = [
  {
    title:'Mejores portátiles relación calidad precio',
    link:'https://www.pccomponentes.com/mejor-portatil-gamer-calidad-precio'
  },
  {
    title:'¿Cómo elegir un portátil?',
    link:'https://www.pccomponentes.com/como-elegir-el-mejor-portatil-para-ti'
  },
  {
    title:'¿Cómo elegir portátil para un estudiante?',
    link:'https://www.pccomponentes.com/como-elegir-un-portatil-para-estudiantes'
  },
  {
    title:'¿Cómo elegir el mejor portátil para trabajar?',
    link:'https://www.pccomponentes.com/como-elegir-mejor-portatil-para-trabajar'
  },
  {
    title:'Mejores portátiles gaming',
    link:'https://www.pccomponentes.com/mejores-portatiles-gaming'
  },
  {
    title:'Mejores portátiles ligeros',
    link:'https://www.pccomponentes.com/mejores-portatiles-ligeros'
  },
  {
    title:'Mejores portátiles para niños',
    link:'https://www.pccomponentes.com/mejores-portatiles-para-ninos'
  },
  {
    title:'Mejores marcas de ordenadores portátiles',
    link:'https://www.pccomponentes.com/mejores-marcas-de-portatiles'
  }
]

// Itero sobre los enlaces que acabo de construir

  const ul = document.createElement('ul')
  ul.classList.add('lista-help-links')

  asideHelpLinks.forEach(enlace=> {
  
    const li = document.createElement('li')
    li.classList.add('elemento-lista-help-links')

    const a = document.createElement('a')
    a.classList.add('help-links')
    a.textContent = enlace.title;
    a.href = enlace.link;
// Añado cada elemento a su caja
    li.appendChild(a);
    ul.appendChild(li);
    filtersArticle.appendChild(ul);
});

// AQUI EMPIEZA EL ARTÍCULO DE PRODUCTOS

// Creo un article para las categorias
const productsArticle = document.createElement('article');
productsArticle.classList.add('products-article');
productsArticle.innerHTML =
`<div class="categories-container">
<ul class="categories-ul">
<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Gaming" class="categories-card-img">
<p class="categories-card-p">Gaming</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Gaming" class="categories-card-img">
<p class="categories-card-p">Gaming avanzado</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Estudiantes" class="categories-card-img">
<p class="categories-card-p">Perfectos para estudiantes</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Profesional" class="categories-card-img">
<p class="categories-card-p">Para uso profesional</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Diseño" class="categories-card-img">
<p class="categories-card-p">Diseño gráfico y edición</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Básicos" class="categories-card-img">
<p class="categories-card-p">Básicos hasta 500€</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Ultraligeros" class="categories-card-img">
<p class="categories-card-p">Ultraligeros</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="MacBook" class="categories-card-img">
<p class="categories-card-p">MacBook</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Reacondicionados gaming" class="categories-card-img">
<p class="categories-card-p">Reacondicionados gaming</p>
</a>
</li>

<li class="categories-card">
<a href="#">
<img src="assets/media/portatiles/1112-msi-sword-16-hx-b14vgkg-878xes-intel-core-i7-14650hx-32gb-1tb-ssd-rtx-4070-16.jpg" alt="Reacondicionados ofimática" class="categories-card-img">
<p class="categories-card-p">Reacondicionados ofimática</p>
</a>
</li>
</ul>
</div>`;



// Añado el artículo de productos al container de artículos
articlesContainer.appendChild(productsArticle);

// Creo un div separador para el contenedor de artículos con los tags predefinidos de búsqueda
const tagsContainer = document.createElement('div');
tagsContainer.classList.add('tags-container');

// Creo el boton de comparar y lo añado al contenedor de tags container
const compareButton = document.createElement('button');
compareButton.classList.add('compare-button');
compareButton.textContent = 'Comparar';
tagsContainer.appendChild(compareButton);

// Creo un ul con 7 botones de tags predefinidos
const tagsList = document.createElement('ul');
tagsList.classList.add('tags-list');

const tags = [
  'Relevancia',
  'Precio más bajo',
  'Precio más alto',
  'Más vendidos',
  'Oferta',
  'Mejor valorados',
  'Novedades'
];

// Itero sobre los tags y creo un li con un botón para cada uno
tags.forEach(tag => {
  const tagItem = document.createElement('li');
  const tagButton = document.createElement('button');
  tagButton.classList.add('tag-button');
  tagButton.textContent = tag;
  tagItem.appendChild(tagButton);
  tagsList.appendChild(tagItem);
});

// Creo un contador de elementos que coinciden con el filtro
const filterCount = document.createElement('span');
filterCount.classList.add('items-count');
filterCount.textContent = '10 artículos';

// Añado la lista de tags al contenedor de tags
tagsContainer.appendChild(tagsList);

// Añado el contador al contenedor de tags
tagsContainer.appendChild(filterCount);

// Añado el contenedor de tags al productsArticle
productsArticle.appendChild(tagsContainer);

// Creo un contenedor para los productos
const productsContainer = document.createElement('div');
productsContainer.classList.add('products-container');

// Itero sobre el array de productos y creo un artículo para cada uno
products.forEach(product => {
  const productCard = document.createElement('div');
  productCard.classList.add('product-card');
  productCard.innerHTML = `
    <img src="${product.image}" alt="${product.name}" class="product-img">
    <p class="product-name">${product.name}</p>
    <p class="product-price">${product.price} € <span class="over-price">${(product.price*1.25)}</span></p>
    <div class="product-rating">
      <span class="product-stars">${product.stars}/5 <img src="assets/media/svg/estrellita.svg" class="estrellita"></span>
      <span class="product-reviews">${product.reviews} opiniones</span>
    </div>
    
    <p class="product-sended-by">Envío gratis. Recíbelo mañana</p>
    <div class="comparar-div">
    <input type="checkbox" id="comparar">
    <label for="comparar">Comparar</label>
    </div>
  `;
  // Añado el del producto al contenedor de productos
  productsContainer.appendChild(productCard);
});

// Añado el contenedor de productos al productsArticle
productsArticle.appendChild(productsContainer);

const parteFinal = document.createElement('div');
parteFinal.classList.add('portatil-info');
parteFinal.innerHTML = `
    <h2>¿Buscas un ordenador portátil?</h2>
    <p>Ideales para todo tipo de tareas, los notebook son dispositivos orientados tanto a profesionales como estudiantes, gamers y para disfrutarlos en casa.</p>
    <p>Si necesitas ir siempre con un ordenador a tu lado, no te preocupes, pues en PcComponentes tenemos una amplia variedad de marcas y modelos para todo tipo de usuarios. La mayor lista de netbooks, ultrabooks y los mejores precios de toda España en una tienda Online y con envíos en 24 horas.</p>
    
    <h2>Principales características de un portátil</h2>
    <p>Al igual que en un sobremesa, las especificaciones de un portátil son muy importantes, pues ellas son las que determinan si nos encontramos ante un portátil gaming, un workstation o un portátil de oficina o para estudiantes. Vamos a hablar de ellas y para que sea más ameno, lo dividiremos en dos secciones: lo que ves y lo que no ves cuando compras un portátil.</p>
    
    <h2>Lo que ves...</h2>
    <p>Lo primero que nos entra por los ojos es su tamaño, su pantalla y su altura. En el caso de querer jugar, no recomendamos un tamaño inferior a las 15.6 pulgadas, aunque lo ideal es hacerlo en 17 pulgadas. En el resto de casos encontrarás modelos muy interesantes a partir de las 13 pulgadas, un tamaño que está cobrando gran popularidad gracias a su equilibrio perfecto entre movilidad y tamaño, pero siempre puedes optar por modelos más grandes según tus gustos y necesidades.</p>
    <p>Viene al hilo hablar de resolución, un factor determinante, sobre todo en videojuegos y en equipos pensados para edición y retoque de imágenes. Es en estos casos donde tiene sentido apostar por una resolución 4K, aunque en estos momentos para los gamers, jugar a 1080 es más que suficiente.</p>
    <p>El tipo de teclado puede no resultar algo relevante para muchos usuarios, y lo cierto es que con los clásicos mecanismos de tijera o de membrana la mayoría de tenemos más que suficiente. Los teclados mecánicos ofrecen mayor durabilidad, aunque el tamaño del portátil será mayor debido a que este tipo de interruptores no es tan plano como los anteriores. Este tipo de teclado es el indicado para quienes vayan a darle un uso intensivo a su portátil.</p>
    <p>Cerramos este apartado hablando de las conexiones, algo que también vemos a simple vista y que encontraremos en los laterales del equipo. Existen tantas conexiones y configuraciones posibles que tan sólo nombraremos las conexiones más populares: HDMI, Micro y Mini HDMI, USB 3.0, USB-C, DisplayPort y Mini DisplayPort, RJ45 y Jack 3.5 de audio. Estas son algunas de las que podemos encontrar y su disposición y número dependerá de cada portátil.</p>
    
    <h2>Lo que no ves de tu portátil pero está ahí…</h2>
    <p>El núcleo del portátil está formado por el procesador, la tarjeta gráfica y la memoria RAM. Este trío de componentes lo es todo y debemos tener muy clara la finalidad de nuestro portátil antes de decantarnos por una configuración u otra.</p>
    <p>En el ámbito de los procesadores podemos optar por los de Intel o AMD, siendo los más actuales de ellos la serie i7, i5 e i3 coffee lake de octava generación en Intel y los Ryzen 7, Ryzen 5 y Ryzen 3 en AMD.</p>
    <p>Para los gaming y workstation recomendamos las series Intel Core i7 y los Ryzen 7 para los presupuestos más grandes, o los modelos más potentes de los Core 5 y Ryzen 5 para presupuestos más moderados. Los Intel Core i3 y los Ryzen 3 están enfocados a portátiles de oficina y estudiantes por sus excelentes prestaciones y bajo consumo.</p>
    <p>La tarjeta gráfica puede ser integrada, se encuentra en el mismo chip que el procesador, (una opción interesante si buscas un portátil barato o un ultrabook ligero y de bajo consumo); o dedicada, una GPU de Nvidia o AMD ensamblada para las soluciones más potentes de nuestro catálogo.</p>
    <p>El último de los componentes más importantes de un portátil es la memoria RAM. En equipos de oficina o para consumir contenido digital en casa, y también para la mayoría de estudiantes, con 4 o 6 GB de RAM es suficiente, aunque recomendamos disponer de al menos de 8 GB de memoria DDR3.</p>
    <p>En el caso de necesitar mayor potencia (gaming, diseño, retoque, vídeo, imagen, etc.) la configuración no debe ser menor a 8 GB DDR4, siendo 16 GB la cifra ideal en estos momentos y 32 GB una cantidad pensando a largo plazo y en equipos profesionales como un workstation.</p>
    
    <p>Hemos dejado el almacenamiento para el final para hablaros de las distintas opciones que podemos encontrar o instalar en nuestros portátiles. Por un lado están los discos duros HDD, o discos mecánicos, utilizados en todos o casi todos los portátiles por su excelente relación capacidad/precio.</p>
    <p>Actualmente es verlos combinados con discos SSD, mucho más rápidos e ideales para instalar el sistema operativo y las aplicaciones principales. En los modelos más top nos podemos encontrar unidades M.2, una variedad de discos duros SSD que mejora aún más la velocidad de estos dispositivos.</p>
    <p>La solución perfecta es aquella que combine ambas tecnologías y ofrezca una gran cantidad de espacio (1 o 2 TB en el HDD) y a partir de 128 GB de capacidad en el SSD o M.2.</p>
    
    <p>La autonomía, o lo que es lo mismo, el tiempo que dura la batería del portátil, es un quebradero de cabeza. Muchas veces nos hacemos un lío al leer que un modelo tiene una batería de 3 celdas, y este otro 4 celdas de ión de litio. ¿Cuál es la diferencia? ¿Cuánto dura una celda de memoria?</p>
    <p>Por regla general, cada celda de batería equivale aproximadamente a dos horas de uso, y aunque no es una ciencia exacta debido al gran número de ordenadores portátiles que existen, es bastante fiel y nos puede servir como guía para elegir la batería de nuestro portátil.</p>
    
    <p>Recuerda que en PcComponentes te ofrecemos también todo lo que necesitas para sacar el máximo provecho a tu portátil y para hacerte la vida más fácil con nuestro catálogo de periféricos, siendo ratones y auriculares los más demandados por nuestros clientes, y accesorios para portátiles como bases refrigeradoras, fundas y maletines.</p>
`;

productsContainer.appendChild(parteFinal)

// Obtengo el footer

const footer = document.querySelector('footer');
const footerDiv1 = document.createElement('div')
footerDiv1.classList.add('footer-div-1');
footerDiv1.innerHTML = `

<ul>
  <li>Por qué comprar</li>
  <li><a href="#">Por qué comprar</a></li>
  <li><a href="#">Formas de pago</a></li>
  <li><a href="#">Gastos de envío</a></li>
  <li><a href="#">Cupones descuento</a></li>
  <li><a href="#">Preguntas frecuentes</a></li>
  <li><a href="#">Opiniones de clientes</a></li>
  <li><a href="#">Tarjetas regalo</a></li>
  <li><a href="#">Servicios para empresas</a></li>
  <li><a href="#">Compras para empresas</a></li>
</ul>

<ul>
  <li>Quiénes somos</li>
  <li><a href="#">Quiénes somos</a></li>
  <li><a href="#">Compromisos</a></li>
  <li><a href="#">Nuestras tiendas</a></li>
  <li><a href="#">Nuestras marcas</a></li>
  <li><a href="#">Condiciones de compra</a></li>
  <li><a href="#">Afiliados</a></li>
  <li><a href="#">Aviso legal</a></li>
  <li><a href="#">Privacidad</a></li>
  <li><a href="#">Condiciones Generales Marketplace</a></li>
</ul>

<ul>
  <li>Contactar</li>
  <li><a href="#">Contacto y Ayuda</a></li>
  <li><a href="#">Devoluciones y Garantía</a></li>
  <li><a href="#">Wiki PcComponentes</a></li>
  <li><a href="#">Opina y Gana</a></li>
  <li><a href="#">Publicidad</a></li>
  <li><a href="#">Trabaja con nosotros</a></li>
  <li><a href="#">Canal ético</a></li>
  <li><a href="#">Política de cookies</a></li>
</ul>

<ul>
  <li>Otros</li>
  <li><a href="#">Replay</a></li>
  <li><a href="#">Black Friday</a></li>
  <li><a href="#">Cyber Monday</a></li>
  <li><a href="#">PcDays</a></li>
  <li><a href="#">Marketplace</a></li>
  <li><a href="#">Servicio logístico Fullfilment</a></li>
  <li><a href="#">Servicio de reparaciones</a></li>
  <li><a href="#">Concursos</a></li>
  <li><a href="#">Cita asistencia técnica</a></li>
  <li><a href="#">Programa de embajadores</a></li>
</ul>

<ul>
  <li>Comunidad</li>
  <li><a href="#"><img src="assets/media/svg/logos/pccomponentes.png" class="redes-icon">Blog</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/instagram.svg" class="redes-icon">Instagram</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/twitter.svg" class="redes-icon">Twitter</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/facebook.svg" class="redes-icon">Facebook</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/telegram.svg" class="redes-icon">Telegram</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/youtube.svg" class="redes-icon">Youtube</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/tiktok.svg" class="redes-icon">TikTok</a></li>
  <li><a href="#"><img src="assets/media/svg/logos/twitch.svg" class="redes-icon">Twitch</a></li>
</ul>
`;

// Creo un div para añadir al footer con un desplegable de paises y otro div con los logos de los medios de pago
const footerDiv2 = document.createElement('div');
footerDiv2.classList.add('footer-div-2');
footerDiv2.innerHTML = `
<ul>
    <li>PcComponentes en</li>
    <li class="country-select-container">
    <select class="country-select">
      <option value="es">España</option>
      <option value="pt">Portugal</option>
      <option value="fr">Francia</option>
      <option value="it">Italia</option>
      <option value="de">Alemania</option>
      <option value="uk">Reino Unido</option>
    </select>
    </li>
    <li class="awards-payments-container">
    <img src="assets/media/svg/imgi_56_eAward19.png" alt="eAwards" class="awards-icon">
    <img src="assets/media/svg/imgi_57_eCommerceAwards.png" alt="eCommerce awards" class="awards-icon">
    <img src="assets/media/svg/logos/imgi_58_Maestro.png" alt="Maestro" class="payment-icon">
    <img src="assets/media/svg/logos/imgi_59_MasterCard.png" alt="Master Card" class="payment-icon">
    <img src="assets/media/svg/logos/imgi_60_Visa.png" alt="Visa" class="payment-icon">
    <img src="assets/media/svg/logos/imgi_61_Paypal.png" alt=Paypal" class="payment-icon">
    <img src="assets/media/svg/logos/imgi_62_GooglePay.png" alt="GooglePay" class="payment-icon">
    <img src="assets/media/svg/logos/imgi_63_ApplePay.png" alt="ApplePay" class="payment-icon">
  </li>
`;

footer.appendChild(footerDiv1)

footer.appendChild(footerDiv2);

// Por último construyo un div que ocupe todo el ancho del footer con este texto centrado "PC Componentes y Multimedia SLU CIF B73347494. AVDA Europa, Parcela 2-5 y 2-6. Polígono industrial Las Salinas, 30840, Alhama de Murcia, Murcia. ESPAÑA."
const footerDivider = document.querySelector('.footer-divider');
const footerDiv3 = document.createElement('div');
footerDiv3.classList.add('footer-div-3');
footerDiv3.innerHTML = `
<p>PC Componentes y Multimedia SLU CIF B73347494. AVDA Europa,
Parcela 2-5 y 2-6. Polígono industrial Las Salinas, 30840, Alhama de Murcia, Murcia. ESPAÑA.</p>
`; 
footerDivider.appendChild(footerDiv3);
