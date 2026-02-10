const yesBtn = document.querySelector('#yes');
const noBtn = document.querySelector('#no');

// Variables para el tamaño inicial
let fontSize = 18;
let paddingHorizontal = 35;
let paddingVertical = 12;

noBtn.addEventListener('click', () => {
    // Aumentar tamaño de letra
    fontSize += 12; 
    // Aumentar el relleno (padding) para que el botón se haga gordo
    paddingHorizontal += 15;
    paddingVertical += 10;

    // Aplicar los nuevos estilos al botón YES
    yesBtn.style.fontSize = `${fontSize}px`;
    yesBtn.style.padding = `${paddingVertical}px ${paddingHorizontal}px`;

    // (Opcional) Hacer que el botón NO se haga un poco más pequeño visualmente o cambie de texto
    // Esto es sutil para dar énfasis al SI
    // noBtn.style.transform = 'scale(0.95)';
});

yesBtn.addEventListener('click', () => {
    // Aquí puedes poner lo que pasa cuando dice que SÍ
    document.querySelector('.card').innerHTML = `
        <img src="https://media.tenor.com/4WfyJMd04NgAAAAM/love.gif" style="width:100%; border-radius:15px;">
        <h1 style="margin-top:20px;">Sabíaaaaa que SII ❤️</h1>
        <p>Te amo Anjiii te amooo ✨</p>
    `;
});