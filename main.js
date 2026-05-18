function openCard() {
    const envelope = document.getElementById('envelopeBox');
    const mainContent = document.getElementById('mainContent');

    envelope.style.opacity = '0';
    envelope.style.transform = 'scale(0.8)';

    setTimeout(() => {
        envelope.classList.add('hidden');
        mainContent.classList.remove('hidden');
        document.body.style.alignItems = 'flex-start';
    }, 600);
}