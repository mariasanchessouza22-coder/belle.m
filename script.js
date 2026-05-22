const tracks = document.querySelectorAll('.track');
const audio = document.getElementById('audio');

tracks.forEach(track => {
    const button = track.querySelector('.play-btn');
    button.addEventListener('click', () => {
        const songUrl = track.getAttribute('data-song');
        audio.src = songUrl;
        audio.play();
    });
});
