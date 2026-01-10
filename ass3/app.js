// ===== Music Library Application =====

// --- Global State ---
let allAlbums = [];
let currentSort = 'default';

// --- DOM Elements ---
const albumsContainer = document.getElementById('albums-container');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('albumModal');
const modalTitle = document.getElementById('modalTitle');
const modalStats = document.getElementById('modalStats');
const modalTracklist = document.getElementById('modalTracklist');
const btnSpotify = document.getElementById('btnSpotify');
const backToTopBtn = document.getElementById('backToTop');

// --- Initialize Application ---
document.addEventListener('DOMContentLoaded', () => {
    fetchLibrary();
    setupEventListeners();
});

// --- Fetch Library Data ---
async function fetchLibrary() {
    try {
        const response = await fetch('assets/data/library.json');
        if (!response.ok) throw new Error('Failed to load library');
        allAlbums = await response.json();
        renderAlbums(allAlbums);
    } catch (error) {
        console.warn('Fetch failed, using embedded data:', error.message);
        // Fallback: Use embedded library data for file:// protocol support
        allAlbums = getEmbeddedLibrary();
        renderAlbums(allAlbums);
    }
}

// --- Embedded Library Data (fallback for file:// protocol) ---
function getEmbeddedLibrary() {
    return [
        { "id": 1, "artist": "Iron Maiden", "album": "Brave New World", "thumbnail": "1.jpg", "tracklist": [{ "number": 1, "title": "The Wicker Man", "trackLength": "4:35", "url": "https://open.spotify.com/track/1diuZVsxD74xvtUSABRUoF" }, { "number": 2, "title": "Ghost of the Navigator", "trackLength": "6:51", "url": "https://open.spotify.com/track/6KLUI6LnYdg5PIb5VKWSzu" }, { "number": 3, "title": "Brave New World", "trackLength": "6:19", "url": "https://open.spotify.com/track/5hAAcyKfcw8nJ2Kgx3FXd0" }, { "number": 4, "title": "Blood Brothers", "trackLength": "7:14", "url": "https://open.spotify.com/track/4q9YY8eorYGjpjk3Zko7l9" }, { "number": 5, "title": "The Mercenary", "trackLength": "4:42", "url": "https://open.spotify.com/track/0WGBotn3YOsajQPxcNSgNi" }, { "number": 6, "title": "Dream of Mirrors", "trackLength": "9:21", "url": "https://open.spotify.com/track/2GJUBmvnT8mZ9IyuPS9SsI" }, { "number": 7, "title": "The Fallen Angel", "trackLength": "4:01", "url": "https://open.spotify.com/track/3rKzE0Dx4rLM2kQRfDYDZc" }, { "number": 8, "title": "The Nomad", "trackLength": "9:06", "url": "https://open.spotify.com/track/1QZPGP6Srliq75NFwtwwvL" }, { "number": 9, "title": "Out Of The Silent Planet", "trackLength": "6:26", "url": "https://open.spotify.com/track/4UV7lyqZU3JmAZJjFO6DK8" }, { "number": 10, "title": "The Thin Line Between Love And Hate", "trackLength": "8:27", "url": "https://open.spotify.com/track/7m0XcFYchWHV0EnerStmYg" }] },
        { "id": 2, "artist": "Killswitch Engage", "album": "As Daylight Dies", "thumbnail": "2.jpg", "tracklist": [{ "number": 1, "title": "Daylight Dies", "trackLength": "4:06", "url": "https://open.spotify.com/track/6CyG0BQ3316fg5UM7B9EOZ" }, { "number": 2, "title": "This Is Absolution", "trackLength": "3:34", "url": "https://open.spotify.com/track/7lcuIiWzol3KwvDspHqG5c" }, { "number": 3, "title": "The Arms Of Sorrow", "trackLength": "3:44", "url": "https://open.spotify.com/track/42lC6bnDdAjRqZtsFe1tmg" }, { "number": 4, "title": "Unbroken", "trackLength": "3:09", "url": "https://open.spotify.com/track/5PU6F7feSaAPhvSv4GbQLP" }, { "number": 5, "title": "My Curse", "trackLength": "4:05", "url": "https://open.spotify.com/track/6zKF4293k44ItKWJJgrhXv" }, { "number": 6, "title": "For You", "trackLength": "4:03", "url": "https://open.spotify.com/track/050DHpB2u2E8i9JL6syLaS" }, { "number": 7, "title": "Still Beats Your Name", "trackLength": "3:20", "url": "https://open.spotify.com/track/2A1cj9MUHz2ClwOY4hSPmT" }, { "number": 8, "title": "Eye of the Storm", "trackLength": "3:56", "url": "https://open.spotify.com/track/5r37NetsrDZOMuOev51PHL" }, { "number": 9, "title": "Break The Silence", "trackLength": "4:32", "url": "https://open.spotify.com/track/65p1BLj8pYwTpjrIflUIvc" }, { "number": 10, "title": "Desperate Times", "trackLength": "4:26", "url": "https://open.spotify.com/track/4hao5QyH9QKXi902ERMQ5D" }, { "number": 11, "title": "Reject Yourself", "trackLength": "4:45", "url": "https://open.spotify.com/track/6uKBiE9XMSeyD62Ud86JQY" }, { "number": 12, "title": "Be One", "trackLength": "3:31", "url": "https://open.spotify.com/track/0CMiOvH9drrUDT8pOBD9bk" }, { "number": 13, "title": "Let The Bridges Burn", "trackLength": "4:29", "url": "https://open.spotify.com/track/32ebJQC2dQyDvFAbiRYwdH" }, { "number": 14, "title": "This Fire", "trackLength": "3:09", "url": "https://open.spotify.com/track/07ceEXOyS7ghQkyCOycXwP" }, { "number": 15, "title": "Holy Diver", "trackLength": "4:10", "url": "https://open.spotify.com/track/3a9urnht8HvfFzPwd0ipx6" }] },
        { "id": 3, "artist": "Disturbed", "album": "Ten Thousand Fists", "thumbnail": "3.jpg", "tracklist": [{ "number": 1, "title": "Ten Thousand Fists", "trackLength": "3:33", "url": "https://open.spotify.com/track/5hkgrWxkobGtg30I7DsfVu" }, { "number": 2, "title": "Just Stop", "trackLength": "3:46", "url": "https://open.spotify.com/track/3WiXCGEioBloorG63T3dSF" }, { "number": 3, "title": "Guarded", "trackLength": "3:22", "url": "https://open.spotify.com/track/0f2YRp5HLHVzqIs8KfY6T1" }, { "number": 4, "title": "Deify", "trackLength": "4:18", "url": "https://open.spotify.com/track/3H1SsrSSXeMFNj206eYim8" }, { "number": 5, "title": "Stricken", "trackLength": "4:07", "url": "https://open.spotify.com/track/6RJdYpFQwLyNfDc5FbjkgV" }, { "number": 6, "title": "I'm Alive", "trackLength": "4:42", "url": "https://open.spotify.com/track/1gFrm3uL7UAtmjaPspYedU" }, { "number": 7, "title": "Sons Of Plunder", "trackLength": "3:51", "url": "https://open.spotify.com/track/69ZRVsGoLXjHrQWHMX5iCN" }, { "number": 8, "title": "Overburdened", "trackLength": "5:59", "url": "https://open.spotify.com/track/71qQhkbrt4gVbovwbzHLpE" }, { "number": 9, "title": "Decadence", "trackLength": "3:27", "url": "https://open.spotify.com/track/0jY829pCMnstlNtaE72vSB" }, { "number": 10, "title": "Forgiven", "trackLength": "4:15", "url": "https://open.spotify.com/track/2UiFk0Fwy2gTWJShgQL8el" }, { "number": 11, "title": "Land Of Confusion", "trackLength": "4:50", "url": "https://open.spotify.com/track/4ClGNWLK9vZMBtO0CpnyOE" }, { "number": 12, "title": "Sacred Lie", "trackLength": "3:08", "url": "https://open.spotify.com/track/7yZtrG0ktXcDCyWkmIWmEi" }, { "number": 13, "title": "Pain Redefined", "trackLength": "4:10", "url": "https://open.spotify.com/track/4H6qtMPzKYRCsf7bT2DcBP" }, { "number": 14, "title": "Avarice", "trackLength": "2:57", "url": "https://open.spotify.com/track/2mIlzbbLp09YcvqmOHwQ1F" }] },
        { "id": 4, "artist": "Black Label Society", "album": "Catacombs Of The Black Vatican", "thumbnail": "4.jpg", "tracklist": [{ "number": 1, "title": "Fields Of Unforgiveness", "trackLength": "3:13", "url": "https://open.spotify.com/track/6tLnkIhwj40QvIVqWjitea" }, { "number": 2, "title": "My Dying Time", "trackLength": "3:22", "url": "https://open.spotify.com/track/4krUZEH9yRVsVijAqNyE6W" }, { "number": 3, "title": "Believe", "trackLength": "3:45", "url": "https://open.spotify.com/track/69kPzTssvaySbKLm9IBfZ6" }, { "number": 4, "title": "Angel Of Mercy", "trackLength": "4:15", "url": "https://open.spotify.com/track/0XWvgu03BoLkenwABrlXgA" }, { "number": 5, "title": "Heart Of Darkness", "trackLength": "3:39", "url": "https://open.spotify.com/track/5lEYCNLcK3K3fqSxnKcRzM" }, { "number": 6, "title": "Beyond The Down", "trackLength": "2:55", "url": "https://open.spotify.com/track/2bflzRFkWyqBhFZUyohIXF" }, { "number": 7, "title": "Scars", "trackLength": "4:14", "url": "https://open.spotify.com/track/1Gylumek497cXASCmEo7nX" }, { "number": 8, "title": "Damn The Flood", "trackLength": "3:19", "url": "https://open.spotify.com/track/2Uqo1ndC9ZKk39mxlLSCAx" }, { "number": 9, "title": "I've Gone Away", "trackLength": "3:52", "url": "https://open.spotify.com/track/2jeszLAFPiqWImgIbusnfM" }, { "number": 10, "title": "Empty Promises", "trackLength": "5:17", "url": "https://open.spotify.com/track/5FAq5yTFc2IZcMUqPNoi0F" }, { "number": 11, "title": "Shades Of Gray", "trackLength": "6:29", "url": "https://open.spotify.com/track/64bopMv9spmNCoc6c0h8vT" }] },
        { "id": 5, "artist": "Zakk Wylde", "album": "Book Of Shadows", "thumbnail": "5.jpg", "tracklist": [{ "number": 1, "title": "Between Heaven And Hell", "trackLength": "3:26", "url": "https://open.spotify.com/track/0iiE0jPv42VEnxqI7pHG26" }, { "number": 2, "title": "Sold My Sould", "trackLength": "4:53", "url": "https://open.spotify.com/track/1uQo4sATuWs8LOXIVKtjD0" }, { "number": 3, "title": "Road Back Home", "trackLength": "5:48", "url": "https://open.spotify.com/track/0CBdMonvT7qNTbENjvWmQ8" }, { "number": 4, "title": "Way Beyond Empty", "trackLength": "5:25", "url": "https://open.spotify.com/track/566NxAgkblfictNfagrVFv" }, { "number": 5, "title": "Throwin' It All Away", "trackLength": "5:48", "url": "https://open.spotify.com/track/7jxQkTJ2nL9iL3SLUSAA4s" }, { "number": 6, "title": "What You're Look'n For", "trackLength": "5:32", "url": "https://open.spotify.com/track/6cUl4sGbx5ZauRLZ5vLBcR" }, { "number": 7, "title": "Dead As Yesterday", "trackLength": "2:51", "url": "https://open.spotify.com/track/0ZfrIS3RsoU8NYPZLtd05O" }, { "number": 8, "title": "Too Numb To Cry", "trackLength": "2:23", "url": "https://open.spotify.com/track/4qslujcIx7Sr9oIV6d0ZBr" }, { "number": 9, "title": "The Things You Do", "trackLength": "4:11", "url": "https://open.spotify.com/track/3eX6FPnCH9Lb7EcPiIFb6n" }, { "number": 10, "title": "1,000,000 Miles Away", "trackLength": "6:29", "url": "https://open.spotify.com/track/0UtbrwYPJ8BwZk4FNZ9pop" }, { "number": 11, "title": "I Thank You Child", "trackLength": "4:42", "url": "https://open.spotify.com/track/3Ii0J9yywjdDBmMGBNGrG6" }, { "number": 12, "title": "Evil Ways", "trackLength": "4:13", "url": "https://open.spotify.com/track/5G3QyvS96HLnjmTrwrptMt" }, { "number": 13, "title": "The Color Green", "trackLength": "3:05", "url": "https://open.spotify.com/track/5X1gM1nLALePvyrXyNgvF1" }, { "number": 14, "title": "Peddlers Of Death", "trackLength": "5:49", "url": "https://open.spotify.com/track/39RA7FMIyc9qXpelSSS9TZ" }] },
        { "id": 6, "artist": "King Diamond", "album": "Abigail", "thumbnail": "6.jpg", "tracklist": [{ "number": 1, "title": "Funeral", "trackLength": "1:30", "url": "https://open.spotify.com/track/0tOcd1QWItFKoC00vUe4Sf" }, { "number": 2, "title": "Arrival", "trackLength": "5:26", "url": "https://open.spotify.com/track/2qQsNNNju15NSgfujNsn51" }, { "number": 3, "title": "A Mansion In Darkness", "trackLength": "4:34", "url": "https://open.spotify.com/track/4HfN1Va6mpA01EonsJ6Vtf" }, { "number": 4, "title": "The Family Ghost", "trackLength": "4:06", "url": "https://open.spotify.com/track/22QjS2MJuqxuiwEieeQhPx" }, { "number": 5, "title": "The 7th Day Of July 1777", "trackLength": "4:50", "url": "https://open.spotify.com/track/2h1t6bUoc42nkHkj1Dd3ED" }, { "number": 6, "title": "Omens", "trackLength": "3:56", "url": "https://open.spotify.com/track/5bbE2aWWhhnOLA5uui4WMr" }, { "number": 7, "title": "The Possession", "trackLength": "3:26", "url": "https://open.spotify.com/track/2jBFatjNKK0ljiSZBNAmV6" }, { "number": 8, "title": "Abigail", "trackLength": "4:50", "url": "https://open.spotify.com/track/1nGUPxgKc1wmWfi8OkCCic" }, { "number": 9, "title": "Black Horsemen", "trackLength": "7:40", "url": "https://open.spotify.com/track/6GVefvGoD9JFhI71CV2VRy" }] },
        { "id": 7, "artist": "Alter Bridge", "album": "One Day Remains", "thumbnail": "7.jpg", "tracklist": [{ "number": 1, "title": "Find The Real", "trackLength": "4:44", "url": "https://open.spotify.com/track/1PotmRJ9g0y6zLVbJMKeV2" }, { "number": 2, "title": "One Day Remains", "trackLength": "4:05", "url": "https://open.spotify.com/track/2h0qBK4pSWY6WlRym0xaEh" }, { "number": 3, "title": "Open Your Eyes", "trackLength": "4:59", "url": "https://open.spotify.com/track/3Gbyl3XZVeEcnFPiiPR09n" }, { "number": 4, "title": "Burn It Down", "trackLength": "6:11", "url": "https://open.spotify.com/track/0QULseV272MmSxtvK6Fe2w" }, { "number": 5, "title": "Metalingus", "trackLength": "4:20", "url": "https://open.spotify.com/track/3UULkHdmLDqBDPmBYltoRE" }, { "number": 6, "title": "Broken Wings", "trackLength": "5:07", "url": "https://open.spotify.com/track/7ePjtuqKqa0ZbzznCNqiEf" }, { "number": 7, "title": "In Loving Memory", "trackLength": "5:40", "url": "https://open.spotify.com/track/0T9tbj6zsRKLiUx06sbOWX" }, { "number": 8, "title": "Down To My Last", "trackLength": "4:46", "url": "https://open.spotify.com/track/20iv6eIFgXokinSmgAkVxS" }, { "number": 9, "title": "Watch Your Words", "trackLength": "5:25", "url": "https://open.spotify.com/track/628uwDKU7LqR8C0o2KTTd7" }, { "number": 10, "title": "Shed My Skin", "trackLength": "5:09", "url": "https://open.spotify.com/track/1o9ydH6XyWboIFZIZSDXfj" }, { "number": 11, "title": "The End Is Here", "trackLength": "4:58", "url": "https://open.spotify.com/track/4rgE0xiMwo4icKEa4w8Vun" }] },
        { "id": 8, "artist": "Amon Amarth", "album": "Twilight Of The Thunder God", "thumbnail": "8.jpg", "tracklist": [{ "number": 1, "title": "Twilight Of The Thunder God", "trackLength": "4:09", "url": "https://open.spotify.com/track/5u3l2TONYacJgmRPQVaF9y" }, { "number": 2, "title": "Free Will Sacrifice", "trackLength": "4:09", "url": "https://open.spotify.com/track/5Dx8DhETu8DryPg4ap0DDc" }, { "number": 3, "title": "Guardians Of Asgaard", "trackLength": "4:23", "url": "https://open.spotify.com/track/2DR9AzDhYeStkHupvU08FC" }, { "number": 4, "title": "Where Is Your God?", "trackLength": "3:11", "url": "https://open.spotify.com/track/7sW6sWJxVBT65FPLHgRYUT" }, { "number": 5, "title": "Varyags Of Miklagaard", "trackLength": "4:18", "url": "https://open.spotify.com/track/1Vps9IVy4MXNzBNrzlkAiB" }, { "number": 6, "title": "Tattered Banners And Bloody Flags", "trackLength": "4:30", "url": "https://open.spotify.com/track/1hk3KoGI5WlLbSvE3u88hR" }, { "number": 7, "title": "No Fear For The Setting Sun", "trackLength": "3:52", "url": "https://open.spotify.com/track/1wE9SZ9tLHyVIkGwDGpvv5" }, { "number": 8, "title": "The Hero", "trackLength": "4:02", "url": "https://open.spotify.com/track/3fTwPebsGs7q0rOrFkuwrF" }, { "number": 9, "title": "Live For The Kill", "trackLength": "4:10", "url": "https://open.spotify.com/track/12ZmgHSXxzQKXetOIstzcT" }, { "number": 10, "title": "Embrace Of The Endless Ocean", "trackLength": "6:44", "url": "https://open.spotify.com/track/0neBDiKwSS6L67sFNwQapy" }] },
        { "id": 9, "artist": "Kamelot", "album": "Epica", "thumbnail": "9.jpg", "tracklist": [{ "number": 1, "title": "Prologue", "trackLength": "1:07", "url": "https://open.spotify.com/track/6sbILIeqNQoy4CSd0z6nUY" }, { "number": 2, "title": "Center Of The Universe", "trackLength": "5:26", "url": "https://open.spotify.com/track/6aC9xeShtKqsxqHnfLii6X" }, { "number": 3, "title": "Farewell", "trackLength": "3:41", "url": "https://open.spotify.com/track/2TWuYFV998qZd899zufGpR" }, { "number": 4, "title": "Interlude I: Opiate Soul", "trackLength": "1:10", "url": "https://open.spotify.com/track/7zB4Z0zcw06BdFjqsoFezz" }, { "number": 5, "title": "The Edge Of Paradise", "trackLength": "4:09", "url": "https://open.spotify.com/track/7y4m8nwdzQrGNEKMd5hstK" }, { "number": 6, "title": "Wander", "trackLength": "4:24", "url": "https://open.spotify.com/track/36fghM2btZusuq2oekRjit" }, { "number": 7, "title": "Interlude II: Omen", "trackLength": "0:40", "url": "https://open.spotify.com/track/5wQ5NujxYzn37dXyG3y0QD" }, { "number": 8, "title": "Descent Of The Archangel", "trackLength": "4:35", "url": "https://open.spotify.com/track/14vxS0vxpTT7JYdqNVnPS8" }, { "number": 9, "title": "Interlude III: At The Banquet", "trackLength": "0:30", "url": "https://open.spotify.com/track/3DIB0HUZugzYmb724r9M61" }, { "number": 10, "title": "A Feast For The Vain", "trackLength": "3:57", "url": "https://open.spotify.com/track/7qVfGam8ADZsSL1xKVH9TN" }, { "number": 11, "title": "On The Coldest Winter Night", "trackLength": "4:03", "url": "https://open.spotify.com/track/4Uu4zoQ2UFM6A0VfzJFh5o" }, { "number": 12, "title": "Lost & Damned", "trackLength": "4:55", "url": "https://open.spotify.com/track/0MsgPfFAd0q7EppMflKrtW" }, { "number": 13, "title": "Helena's Theme", "trackLength": "1:51", "url": "https://open.spotify.com/track/1pBfaB39rwzOJ8f77nwVhT" }, { "number": 14, "title": "Interlude IV: Dawn", "trackLength": "0:27", "url": "https://open.spotify.com/track/00wY7MqxKYanHanjgaRq4J" }, { "number": 15, "title": "The Mourning After (Carry On)", "trackLength": "4:59", "url": "https://open.spotify.com/track/797iOPCLcaWj63L6KTHdnC" }, { "number": 16, "title": "III Ways To Epica", "trackLength": "6:16", "url": "https://open.spotify.com/track/20ImlV4h29fxYyJLJP4Qev" }] }
    ];
}

// --- Render Album Cards ---
function renderAlbums(albums) {
    if (albums.length === 0) {
        albumsContainer.innerHTML = `
            <div class="no-results">
                <h3>No albums found</h3>
                <p>Try adjusting your search terms.</p>
            </div>
        `;
        return;
    }

    albumsContainer.innerHTML = albums.map(album => `
        <div class="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12 mb-4 album-col" data-album-id="${album.id}">
            <div class="card album-card h-100">
                <div class="card-img-container">
                    <img src="assets/img/${album.thumbnail}" class="card-img-top" alt="${album.album} cover">
                    <div class="album-overlay">${album.album}</div>
                </div>
                <div class="card-body">
                    <h5 class="card-title">${album.artist}</h5>
                    <p class="card-text">${album.album}</p>
                </div>
                <div class="card-footer">
                    <button type="button" class="btn btn-tracklist" data-album-id="${album.id}">
                        View Tracklist
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// --- Setup Event Listeners ---
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', handleSearch);

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', handleSort);
    });

    // Modal triggers (event delegation)
    albumsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-tracklist');
        if (btn) {
            const albumId = parseInt(btn.dataset.albumId);
            openModal(albumId);
        }
    });

    // Back to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- Search Handler ---
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();

    if (query === '') {
        renderAlbums(getSortedAlbums(allAlbums));
        return;
    }

    const filtered = allAlbums.filter(album =>
        album.artist.toLowerCase().includes(query) ||
        album.album.toLowerCase().includes(query)
    );

    renderAlbums(getSortedAlbums(filtered));
}

// --- Sort Handler ---
function handleSort(e) {
    const sortType = e.target.dataset.sort;

    // Update active state
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    currentSort = sortType;

    // Get current filtered albums
    const query = searchInput.value.toLowerCase().trim();
    let albumsToSort = allAlbums;

    if (query !== '') {
        albumsToSort = allAlbums.filter(album =>
            album.artist.toLowerCase().includes(query) ||
            album.album.toLowerCase().includes(query)
        );
    }

    renderAlbums(getSortedAlbums(albumsToSort));
}

// --- Get Sorted Albums ---
function getSortedAlbums(albums) {
    const sorted = [...albums];

    switch (currentSort) {
        case 'artist':
            sorted.sort((a, b) => a.artist.localeCompare(b.artist));
            break;
        case 'album':
            sorted.sort((a, b) => a.album.localeCompare(b.album));
            break;
        case 'tracks-asc':
            sorted.sort((a, b) => a.tracklist.length - b.tracklist.length);
            break;
        case 'tracks-desc':
            sorted.sort((a, b) => b.tracklist.length - a.tracklist.length);
            break;
        default:
            // Default order (by ID)
            sorted.sort((a, b) => a.id - b.id);
    }

    return sorted;
}

// --- Open Modal with Album Data ---
function openModal(albumId) {
    const album = allAlbums.find(a => a.id === albumId);
    if (!album) return;

    // Set modal title
    modalTitle.textContent = `${album.artist} - ${album.album}`;

    // Calculate and display statistics
    const stats = calculateStats(album.tracklist);
    modalStats.innerHTML = `
        <div class="stat-item">
            <span class="stat-value">${stats.totalTracks}</span>
            <span class="stat-label">Tracks</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${stats.totalDuration}</span>
            <span class="stat-label">Total Duration</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${stats.avgLength}</span>
            <span class="stat-label">Avg Length</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${stats.shortestLength}</span>
            <span class="stat-label">Shortest</span>
        </div>
        <div class="stat-item">
            <span class="stat-value">${stats.longestLength}</span>
            <span class="stat-label">Longest</span>
        </div>
    `;

    // Build tracklist table
    modalTracklist.innerHTML = `
        <table class="tracklist-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Duration</th>
                </tr>
            </thead>
            <tbody>
                ${album.tracklist.map(track => `
                    <tr>
                        <td>${track.number}</td>
                        <td>
                            <a href="${track.url}" target="_blank" class="track-link" title="Play on Spotify">
                                ${track.title}
                                <svg class="spotify-icon" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                                </svg>
                            </a>
                        </td>
                        <td>${track.trackLength}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    // Set up Spotify button for first track
    if (album.tracklist.length > 0) {
        btnSpotify.href = album.tracklist[0].url;
        btnSpotify.style.display = 'inline-flex';
    } else {
        btnSpotify.style.display = 'none';
    }

    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// --- Calculate Track Statistics ---
function calculateStats(tracklist) {
    const lengths = tracklist.map(t => parseTrackLength(t.trackLength));
    const totalSeconds = lengths.reduce((sum, len) => sum + len, 0);
    const avgSeconds = Math.round(totalSeconds / lengths.length);
    const minSeconds = Math.min(...lengths);
    const maxSeconds = Math.max(...lengths);

    return {
        totalTracks: tracklist.length,
        totalDuration: formatDuration(totalSeconds),
        avgLength: formatDuration(avgSeconds),
        shortestLength: formatDuration(minSeconds),
        longestLength: formatDuration(maxSeconds),
        shortestTrack: tracklist.find(t => parseTrackLength(t.trackLength) === minSeconds)?.title,
        longestTrack: tracklist.find(t => parseTrackLength(t.trackLength) === maxSeconds)?.title
    };
}

// --- Parse Track Length (mm:ss to seconds) ---
function parseTrackLength(str) {
    const parts = str.split(':');
    const minutes = parseInt(parts[0], 10);
    const seconds = parseInt(parts[1], 10);
    return minutes * 60 + seconds;
}

// --- Format Duration (seconds to mm:ss) ---
function formatDuration(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}
