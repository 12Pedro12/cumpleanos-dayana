
const music = document.getElementById('backgroundMusic');

const musicButton = document.getElementById('musicButton');
const musicLabel = document.getElementById('musicLabel');


// ACTIVAR Y PAUSAR MÚSICA

musicButton.addEventListener('click', async () => {

    if (music.paused) {

        try {

            await music.play();

            musicLabel.textContent = 'Pausar música';

        } catch (error) {

            musicLabel.textContent = 'No se pudo cargar la música';

        }

    } else {

        music.pause();

        musicLabel.textContent = 'Activar música';

    }

});


// ANIMACIÓN DE CELEBRACIÓN

document.getElementById('celebrateButton')
    .addEventListener('click', () => {

        const symbols = ['♥', '✦', '✧', '❤'];

        const colors = [
            '#e9a9bb',
            '#fff0e8',
            '#d9a1c2',
            '#f7c9d8'
        ];

        for (let i = 0; i < 70; i++) {

            const item = document.createElement('span');

            item.className = 'floating';

            item.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            item.style.left = Math.random() * 100 + 'vw';

            item.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            item.style.fontSize =
                (12 + Math.random() * 22) + 'px';

            item.style.animationDuration =
                (3 + Math.random() * 3) + 's';

            document.body.appendChild(item);

            setTimeout(() => {
                item.remove();
            }, 6500);

        }

});


document.addEventListener('DOMContentLoaded', function () {

    const reasons = [
        "Porque tu sonrisa puede hacer que cualquier día sea especial.",
        "Porque a tu lado he aprendido el verdadero significado de compartir.",
        "Porque gracias a ti estamos formando una hermosa familia.",
        "Porque incluso en los días difíciles seguimos encontrando motivos para estar juntos.",
        "Porque eres parte de mis sueños y de mis planes para el futuro.",
        "Porque tu compañía convierte los momentos sencillos en recuerdos inolvidables.",
        "Porque quiero seguir celebrando muchos cumpleaños a tu lado.",
        "Porque mereces toda la felicidad del mundo.",
        "Porque cada día encuentro una nueva razón para quererte.",
        "Porque mi vida es más bonita desde que compartimos este camino."
    ];

    const button = document.getElementById('reasonButton');
    const message = document.getElementById('reasonMessage');
    const number = document.getElementById('reasonNumber');

    let currentReason = 0;

    if (!button || !message || !number) {
        alert('ERROR: No se encontraron los elementos HTML.');
        return;
    }

    button.onclick = function () {

        message.textContent = reasons[currentReason];

        number.textContent =
            'Razón ' + (currentReason + 1) + ' de ' + reasons.length;

        currentReason = (currentReason + 1) % reasons.length;

    };

});
