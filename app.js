const player = document.getElementById('tetoPlayer');
const loader = document.getElementById('loader');

function startTetoEngine() {
    console.log("Playing offline asset bundle...");
    runVideo("video.mp4");
}

function runVideo(sourceUrl) {
    loader.style.display = 'none';
    player.style.display = 'block';
    player.src = sourceUrl;
    player.muted = true;
    
    player.play().then(() => {
        player.muted = false;
        player.volume = 1.0;
    }).catch(err => {
        document.body.addEventListener('click', () => {
            player.muted = false;
            player.play();
        }, { once: true });
    });
    
    player.onended = () => {
        player.currentTime = 0;
        player.play();
    };
}

window.onload = startTetoEngine;