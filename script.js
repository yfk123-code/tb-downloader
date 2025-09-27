const fetchBtn = document.getElementById('fetchBtn');
const teraboxLinkInput = document.getElementById('teraboxLink');
const loading = document.getElementById('loading');
const actionButtons = document.getElementById('actionButtons');
const watchLink = document.getElementById('watchLink');
const downloadLink = document.getElementById('downloadLink');

fetchBtn.addEventListener('click', async () => {
    const url = teraboxLinkInput.value.trim();
    if (!url || !url.includes('terabox')) {
        alert('Please enter a valid TeraBox share link.');
        return;
    }

    showLoading(true);

    try {
        const response = await fetch('/.netlify/functions/fetch-video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ link: url })
        });

        const data = await response.json();

        if (data.success && data.result.direct_link) {
            // Set Watch Online URL (with video data in URL params)
            const videoUrl = encodeURIComponent(data.result.direct_link);
            const title = encodeURIComponent(data.result.title || "Video");
            watchLink.href = `watch.html?url=${videoUrl}&title=${title}`;

            // Set Download Link
            downloadLink.href = data.result.direct_link;

            actionButtons.style.display = 'flex';
        } else {
            throw new Error(data.error || 'Invalid response');
        }
    } catch (err) {
        console.error(err);
        alert('Failed to fetch video. Please check the link and try again.');
    } finally {
        showLoading(false);
    }
});

function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
    fetchBtn.disabled = show;
}