/* ==========================================
   MENU MOBILE
========================================== */

const btnMobile =
document.getElementById("btn-mobile");

const menu =
document.getElementById("menu");

btnMobile.addEventListener("click", () => {

    menu.classList.toggle("active");

});


/* ==========================================
   FECHAR MENU AO CLICAR
========================================== */

const linksMenu =
document.querySelectorAll("#menu a");

linksMenu.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});


/* ==========================================
   LIGHTBOX DA GALERIA
========================================== */

const imagens =
document.querySelectorAll(".galeria-grid img");

const lightbox =
document.createElement("div");

lightbox.id = "lightbox";

document.body.appendChild(lightbox);

imagens.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.classList.add("active");

        const imagem =
        document.createElement("img");

        imagem.src = img.src;

        while(lightbox.firstChild){

            lightbox.removeChild(
                lightbox.firstChild
            );

        }

        lightbox.appendChild(imagem);

    });

});

lightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});


/* ==========================================
   ANIMAÇÕES AO ROLAR
========================================== */

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:0.15
}

);

const elementos =
document.querySelectorAll(

".destino-card, .pacote-card, .depoimento, .formulario"

);

elementos.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});


/* ==========================================
   FORMULÁRIO
========================================== */

const formulario =
document.querySelector(".formulario");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "Solicitação enviada com sucesso! Nossa equipe entrará em contato."
    );

    formulario.reset();

});


/* ==========================================
   HEADER AO ROLAR
========================================== */

const header =
document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 100){

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.12)";

    }else{

        header.style.boxShadow =
        "none";

    }

});


/* ==========================================
   BOTÕES DOS PACOTES
========================================== */

const pacotes =
document.querySelectorAll(".pacote-card button");

pacotes.forEach(botao => {

    botao.addEventListener("click", () => {

        const pacote =
        botao.parentElement.querySelector("h3").textContent;

        alert(
            `Você selecionou o ${pacote}. Entre em contato para receber mais informações.`
        );

    });

});


/* ==========================================
   DESTINOS - EFEITO DE CLIQUE
========================================== */

const destinos =
document.querySelectorAll(".destino-card");

destinos.forEach(destino => {

    destino.addEventListener("click", () => {

        const nome =
        destino.querySelector("h3").textContent;

        alert(
            `Destino selecionado: ${nome}`
        );

    });

});


/* ==========================================
   SCROLL SUAVE EXTRA
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const alvo =
        document.querySelector(
            this.getAttribute("href")
        );

        if(alvo){

            alvo.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* ==========================================
   BOTÃO VOLTAR AO TOPO
========================================== */

const btnTopo =
document.createElement("button");

btnTopo.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

btnTopo.id =
"btn-topo";

document.body.appendChild(btnTopo);

btnTopo.style.position = "fixed";
btnTopo.style.bottom = "100px";
btnTopo.style.right = "25px";
btnTopo.style.width = "55px";
btnTopo.style.height = "55px";
btnTopo.style.borderRadius = "50%";
btnTopo.style.border = "none";
btnTopo.style.cursor = "pointer";
btnTopo.style.display = "none";
btnTopo.style.zIndex = "999";
btnTopo.style.background = "#0ea5e9";
btnTopo.style.color = "#fff";
btnTopo.style.fontSize = "18px";

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        btnTopo.style.display = "block";

    }else{

        btnTopo.style.display = "none";

    }

});

btnTopo.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});