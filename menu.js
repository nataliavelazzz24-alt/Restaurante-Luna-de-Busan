document.addEventListener("DOMContentLoaded", () => {

    // -------------------
    // PANTALLA DE CARGA
    // -------------------
    const pantallaCarga = document.getElementById("pantalla-carga");
    setTimeout(() => {
        pantallaCarga.style.display = "none";
    }, 2000); // 2 segundos de animación

    // -------------------
    // VARIABLES
    // -------------------
    const carrito = [];
    const listaCarrito = document.getElementById("lista-carrito");
    const totalSpan = document.getElementById("total");
    const toast = document.getElementById("toast");

    // -------------------
    // DATOS DE MENÚ (puedes adaptar)
    // -------------------
    const comidas = [
        { nombre: "짜장면 (Fideos con salsa negra de frijol)", precio: 260, img: "img/comida1.jpeg", descripcion: "Fideos gruesos de trigo servidos con una abundante salsa negra de frijol (chunjang)." },
        { nombre: "돈코츠 라멘 (Ramen estilo Tonkotsu)", precio: 320, img: "img/comida2.jpeg", descripcion: "Este tipo de ramen es conocido por su caldo rico y cremoso, elaborado a fuego lento con huesos de cerdo." },
        { nombre: "미역국 (Sopa de algas con carne)", precio: 180, img: "img/comida3.jpeg", descripcion: "Es una sopa a base de algas marinas (miyeok), muy conocida en Corea por su sabor suave y sus propiedades saludables." },
        { nombre: "삼계탕 (Sopa de pollo con ginseng) ", precio: 240, img: "img/comida4.jpeg", descripcion: "Es una sopa caliente elaborada con un pollo entero pequeño relleno de arroz glutinoso." },
        { nombre: "비빔밥 (Bibimbap)", precio: 180, img: "img/comida5.jpeg", descripcion: "Es arroz mezclado y se sirve con una base de arroz blanco, sobre la cual se acomodan cuidadosamente varios toppings coloridos." },
        { nombre: "삼겹살 (Panceta de cerdo a la parrilla)", precio: 220, img: "img/comida6.jpeg", descripcion: "Hecho con panceta de cerdo cortada en tiras gruesas, cocinada a la parrilla." },
        { nombre: "잡채 (Japchae)", precio: 180, img: "img/comida7.jpeg", descripcion: "Es uno de los platillos más representativos de la cocina coreana, ideal como entrada o plato principal." },
        { nombre: "군만두 (Mandu Fritos)", precio: 150, img: "img/comida8.jpeg", descripcion: "Son dumplings rellenos de carne y vegetales, y esta versión frita (gunmandu) es especialmente crujiente." },
        { nombre: "떡볶이 (Tteokbokki)", precio: 160, img: "img/comida9.jpeg", descripcion: "Es uno de los platos más populares de Corea del Sur, conocido por su textura chiclosa y su salsa dulce-picante." },
        { nombre: "김치 (Kimchi)", precio: 120, img: "img/comida10.jpeg", descripcion: "Es un alimento fermentado tradicional de Corea, hecho principalmente de col napa (repollo chino) y rábano." },
        { nombre: "소불고기 (Bulgogi de res)", precio: 200, img: "img/comida11.jpeg", descripcion: "Consiste en carne de res marinada y luego cocinada a la parrilla o salteada." },
        { nombre: "순두부찌개 (Estofado de tofu suave)", precio: 250, img: "img/comida12.jpeg", descripcion: "Hecho con tofu sedoso (sin prensar), que se deshace delicadamente en la sopa." },
        { nombre: "마키 스시 (Sushi estilo maki)", precio: 120, img: "img/comida13.jpeg", descripcion: "Es uno de los tipos más populares de sushi, elaborado enrollando arroz sazonado con vinagre junto con ingredientes como pescado y vegetales, todo envuelto en alga nori." },
        { nombre: "핫도그 퓨전 스타일 (Corn dogs)", precio: 130, img: "img/comida14.jpeg", descripcion: "Son una versión innovadora del clásico americano, y suelen incluir ingredientes y texturas únicas." },
    ];
    const postres = [
        { nombre: "붕어빵 (Pastelitos en forma de pez rellenos)", precio: 90, img: "img/postre1.jpeg", descripcion: "Es un pastelito coreano hecho con masa de waffle suave y dorada, cocinado en moldes con forma de pez." },
        { nombre: "찐빵 (Panecillos al vapor rellenos de frijol rojo)", precio: 90, img: "img/postre2.jpeg", descripcion: "Es un tipo de pan al vapor suave, con relleno dulce de frijol rojo (pat), muy popular en Corea durante épocas frescas." },
        { nombre: "달고나 커피 (Dalgona Coffee)", precio: 100, img: "img/postre3.jpeg", descripcion: "Es una bebida hecha con café instantáneo, azúcar y agua caliente, batidos hasta obtener una crema espumosa que se sirve sobre leche fría con hielo." },
        { nombre: "와플 디저트 플레이트 (Plato de waffles con toppings variados)", precio: 220, img: "img/postre4.jpeg", descripcion: "Este platillo incluye waffles individuales decorados con distintos toppings dulces." },
        { nombre: "팬케이크 견과류 속 (Pancakes rellenos con nueces y sirope)", precio: 180, img: "img/postre5.jpeg", descripcion: "Este postre/desayuno es una variación gourmet de los clásicos pancakes." },
        { nombre: "경단 (Dango)", precio: 90, img: "img/postre6.jpeg", descripcion: "Es un dulce hecho de harina de arroz glutinoso, amasado en bolitas y ensartado en palillos." },
        { nombre: "빙수 (Bingsu)", precio: 180, img: "img/postre7.jpeg", descripcion: "Es un postre coreano elaborado con hielo finamente raspado, que se cubre con ingredientes variados." },
        { nombre: "약과 (Pastelitos de miel)", precio: 120, img: "img/postre8.jpeg", descripcion: "Es un postre tradicional coreano con forma de flor, elaborado principalmente con ingredientes naturales." },
        { nombre: "딸기 샌드위치 (Sándwich de fresa y crema con pan rosa)", precio: 100, img: "img/postre9.jpeg", descripcion: "Hecho con pan tipo brioche o leche, teñido de rosa con color natural (como jugo de fresa o remolacha)" },
        { nombre: "수제 푸딩 (Flan artesanal o pudín de caramelo)", precio: 80, img: "img/postre10.jpeg", descripcion: "Elaborado con huevos, leche, azúcar y vainilla, cocinado al horno o al vapor." },
    ];
    const bebidas = [
        { nombre: "막걸리 (Cerveza)", precio: 95, img: "img/bebida-alcohol1.jpeg", descripcion: "Estas son cervezas artesanales coreanas, cada una inspirada en un lugar emblemático del país" },
        { nombre: "국순당 명작 (Kooksoondang Myeongjak)", precio: 350, img: "img/bebida-alcohol2.jpeg", descripcion: "Este vino coreano de arroz es producido por Kooksoondang, una reconocida marca de bebidas tradicionales en Corea." },
        { nombre: "롯데 (Soju)", precio: 120, img: "img/bebida-alcohol3.jpeg", descripcion: "Es una bebida alcohólica coreana tradicional hecha a base de arroz o batata fermentada." },
        { nombre: "예담 (Yedam)", precio: 300, img: "img/bebida-alcohol4.jpeg", descripcion: "Es un tipo de vino de arroz coreano se elabora con arroz fermentado y tiene una textura suave y un sabor ligeramente dulce" },
        { nombre: "복숭아 막걸리 (Makgeolli sabor durazno)", precio: 120, img: "img/bebida-alcohol5.jpeg", descripcion: "Es una bebida alcohólica tradicional coreana hecha a base de arroz fermentado." },
        { nombre: "디저트 (Leche)", precio: 45, img: "img/bebida-alcohol6.jpeg", descripcion: "Son bebidas lácteas saborizadas muy populares en Corea del Sur." },
        { nombre: "베리 요거트 디저트 (Postre de yogur con frutos rojos)", precio: 130, img: "img/bebida-alcohol7.jpeg", descripcion: "Este postre es una mezcla de yogur natural o griego con frutos rojos" }
    ];

    // -------------------
    // FUNCIONES RENDER
    // -------------------
    function renderSeccion(gridId, items) {
        const grid = document.getElementById(gridId);
        grid.innerHTML = "";
        items.forEach((item, i) => {
            const div = document.createElement("div");
            div.classList.add("item-menu");
            div.innerHTML = `
                <img src="${item.img}" alt="${item.nombre}">
                <h4>${item.nombre}</h4>
                <p>Lps ${item.precio}</p>
                <button class="agregar-carrito" data-nombre="${item.nombre}" data-precio="${item.precio}">🛒</button>
            `;
            grid.appendChild(div);
        });
    }

    renderSeccion("grid-comidas", comidas);
    renderSeccion("grid-postres", postres);
    renderSeccion("grid-bebidas-alcohol", bebidas); // aquí bebidas alcohólicas
    renderSeccion("grid-bebidas-sin", [{ nombre: "딸기 로즈마리 에이드 (Strawberry Rosemary Ade)", precio: 180, img: "img/bebida-sin1.jpeg", descripcion: "Es refrescante, ligeramente ácida y con un perfume herbal que la hace muy especial." },
        { nombre: "유자차 (Yujacha)", precio: 150, img: "img/bebida-sin2.jpeg", descripcion: "Es un té tradicional coreano elaborado con yuzu, un cítrico aromático que parece una mezcla entre limón y mandarina." },
        { nombre: "롯데 밀키스 (Milkis de Lotte)", precio: 45, img: "img/bebida-sin3.jpeg", descripcion: "Milkis es una bebida gaseosa coreana que combina leche con soda y un toque afrutado." },
        { nombre: "동원 정성껏 빚은 식혜 (Sikhye de Dongwon)", precio: 40, img: "img/bebida-sin4.jpeg", descripcion: "Es una bebida tradicional coreana elaborada con arroz cocido y agua dulce, fermentada ligeramente." },
        { nombre: "칠성사이다 (Chilsung Cider)", precio: 100, img: "img/bebida-sin5.jpeg", descripcion: "Es una bebida gaseosa coreana sin cafeína, parecida a una soda de limón-lima como Sprite o 7UP." },
        { nombre: "버블티 (Té con tapioca)", precio: 90, img: "img/bebida-sin6.jpeg", descripcion: "Té (negro, verde, o de frutas), leche o crema vegetal, frío con hielo." },
        { nombre: "청귤 반숙 치즈 음료 (Bebida fría de queso semicurado con lima verde)", precio: 130, img: "img/bebida-sin7.jpeg", descripcion: "Esta bebida es una fusión creativa entre té frío, cítricos y crema de queso." },
        { nombre: "캔 허브 티 (Tés artesanales y jugos enlatados con frutas y hierbas)", precio: 140, img: "img/bebida-sin8.jpeg", descripcion: "Son bebidas preparadas con ingredientes naturales visibles dentro de la lata, ofreciendo una experiencia estética y refrescante" },
        { nombre: "레이어드 허브 레모네이드 (Limonada herbal en capas)", precio: 120, img: "img/bebida-sin9.jpeg", descripcion: "Esta bebida es una limonada artesanal con capas de colores naturales, ideal para fotos y momentos refrescantes." },]); // si quieres bebidas sin alcohol, agrega

    // -------------------
    // MOSTRAR SECCIONES
    // -------------------
    window.mostrarSeccion = function(seccionId) {
        document.querySelectorAll(".seccion-menu").forEach(s => s.classList.remove("active"));
        document.getElementById(seccionId).classList.add("active");
    }

    // -------------------
    // AGREGAR AL CARRITO
    // -------------------
    document.body.addEventListener("click", e => {
        if(e.target.classList.contains("agregar-carrito")){
            const nombre = e.target.dataset.nombre;
            const precio = parseFloat(e.target.dataset.precio);
            carrito.push({nombre, precio});
            actualizarCarrito();
            mostrarToast(`✅ ${nombre} agregado al carrito`);
        }
    });

    function actualizarCarrito(){
        listaCarrito.innerHTML = "";
        let total = 0;
        carrito.forEach((item,i)=>{
            total += item.precio;
            const li = document.createElement("li");
            li.textContent = `${item.nombre} - Lps ${item.precio}`;
            listaCarrito.appendChild(li);
        });
        totalSpan.textContent = `Total: L. ${total}`;
    }

    // -------------------
    // VACÍAR CARRITO
    // -------------------
    document.getElementById("vaciar-carrito").addEventListener("click", () => {
        carrito.length = 0;
        actualizarCarrito();
        mostrarToast("🗑️ Carrito vacío");
    });

    // -------------------
    // TOAST
    // -------------------
    function mostrarToast(mensaje){
        toast.textContent = mensaje;
        toast.style.display = "block";
        setTimeout(()=>toast.style.display="none",2000);
    }

    // -------------------
    // BOTÓN PEDIDO
    // -------------------
    const btnPedido = document.getElementById("btn-pedido");
    const modalDomicilio = document.getElementById("modal-domicilio");

    btnPedido.addEventListener("click", () => {
        if(carrito.length === 0){
            mostrarToast("❌ Agrega algo al carrito primero");
            return;
        }
        if(confirm("🎉 Pedido realizado correctamente!\n¿Deseas solicitar domicilio para tu pedido?")){
            modalDomicilio.style.display = "flex";
        }
    });

    // -------------------
    // CERRAR MODAL DOMICILIO
    // -------------------
    document.getElementById("cerrar-domicilio").addEventListener("click", ()=>{
        modalDomicilio.style.display = "none";
    });

    // -------------------
    // MÉTODOS DE PAGO
    // -------------------
    const radios = document.querySelectorAll('input[name="metodoPago"]');
    const divEfectivo = document.getElementById("pagoEfectivo");
    const divTarjeta = document.getElementById("pagoTarjeta");
    const divTransferencia = document.getElementById("pagoTransferencia");
    const totalPagar = 650; // ejemplo total, se puede calcular del carrito
    const cambioSpan = document.querySelector("#pagoEfectivo #cambio");
    const inputEfectivo = document.querySelector("#pagoEfectivo input");

    radios.forEach(radio => {
        radio.addEventListener("change", ()=>{
            divEfectivo.style.display="none";
            divTarjeta.style.display="none";
            divTransferencia.style.display="none";

            if(radio.value==="efectivo") divEfectivo.style.display="block";
            if(radio.value==="tarjeta") divTarjeta.style.display="block";
            if(radio.value==="transferencia") divTransferencia.style.display="block";
        });
    });

    if(inputEfectivo){
        inputEfectivo.addEventListener("input", ()=>{
            let cantidad = parseFloat(inputEfectivo.value) || 0;
            cambioSpan.textContent = (cantidad - totalPagar >=0) ? (cantidad - totalPagar) : "Falta dinero";
        });
    }

    // -------------------
    // SELECCIONAR TARJETA
    // -------------------
    const tarjetasImgs = document.querySelectorAll("#pagoTarjeta .tarjeta");
    const tarjetaSeleccionada = document.getElementById("tarjetaSeleccionada");

    tarjetasImgs.forEach(img=>{
        img.addEventListener("click", ()=>{
            tarjetasImgs.forEach(i=>i.style.border="2px solid transparent");
            img.style.border="2px solid #007bff";
            tarjetaSeleccionada.textContent = img.alt;
        });
    });

    // -------------------
    // BOTÓN INICIO
    // -------------------
    document.getElementById("btnRegresar").addEventListener("click", ()=>{
        window.location.href = "index.html"; // cambiar según tu ruta
    });

    // -------------------
    // BOTÓN MÚSICA
    // -------------------
    const btnMusica = document.getElementById("btnMusica");
    const audioFondo = document.getElementById("audioFondo");

    btnMusica.addEventListener("click", ()=>{
        if(audioFondo.paused){
            audioFondo.play();
            btnMusica.textContent = "⏸ Música";
        }else{
            audioFondo.pause();
            btnMusica.textContent = "▶️ Música";
        }
    });

});

// -------------------
// FORMULARIO DOMICILIO
// -------------------
const formDomicilio = document.getElementById("form-domicilio");
const modalDomicilio = document.getElementById("modal-domicilio");
const cerrarDomicilio = document.getElementById("cerrar-domicilio");

// Mostrar opciones de pago dinámicamente
document.querySelectorAll("input[name='metodoPago']").forEach(radio => {
    radio.addEventListener("change", e => {
        document.getElementById("pagoEfectivo").style.display = (e.target.value === "efectivo") ? "block" : "none";
        document.getElementById("pagoTarjeta").style.display = (e.target.value === "tarjeta") ? "block" : "none";
        document.getElementById("pagoTransferencia").style.display = (e.target.value === "transferencia") ? "block" : "none";
    });
});

// Selección de tarjeta
document.querySelectorAll("#pagoTarjeta img").forEach(img => {
    img.addEventListener("click", () => {
        document.querySelectorAll("#pagoTarjeta img").forEach(i => i.style.border = "2px solid transparent");
        img.style.border = "2px solid var(--dorado-vivo)";
        document.getElementById("tarjetaSeleccionada").textContent = img.alt;
    });
});

// Confirmación al enviar
formDomicilio.addEventListener("submit", e => {
    e.preventDefault();

    // Crear modal de confirmación
    const confirmModal = document.createElement("div");
    confirmModal.style.position = "fixed";
    confirmModal.style.top = "0";
    confirmModal.style.left = "0";
    confirmModal.style.width = "100%";
    confirmModal.style.height = "100%";
    confirmModal.style.background = "rgba(0,0,0,0.7)";
    confirmModal.style.display = "flex";
    confirmModal.style.justifyContent = "center";
    confirmModal.style.alignItems = "center";
    confirmModal.style.zIndex = "2000";

    confirmModal.innerHTML = `
        <div style="background: var(--marron-claro); padding: 20px; border-radius: 15px; text-align: center; max-width: 300px;">
            <h3 style="color: var(--dorado-vivo);">✅ Solicitud enviada</h3>
            <p>Tu solicitud de domicilio fue registrada con éxito 🎉</p>
            <button id="btnConfirmar" style="margin-top: 10px; padding: 8px 15px; background: var(--dorado-vivo); color: var(--rojo-vivo); border: none; border-radius: 8px; cursor: pointer;">Aceptar</button>
        </div>
    `;

    document.body.appendChild(confirmModal);

    document.getElementById("btnConfirmar").addEventListener("click", () => {
        location.reload();
    });
});
