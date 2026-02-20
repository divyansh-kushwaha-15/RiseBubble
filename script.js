document.addEventListener('DOMContentLoaded', () => {
    // Mock Anime Data (This would come from your WordPress API in a real application)
    const animeData = [
        {
          id: '1',
            title: 'Attack on Titan',
            genre: 'Action, Dark Fantasy',
            description: 'Humanity lives in cities surrounded by enormous walls due to the Titans, gigantic humanoid creatures who eat humans seemingly without reason. Eren Yeager, a boy who witnessed his mother\'s death by a Titan, dedicates his life to eradicating them by joining the Survey Corps.',
            imageUrl: 'https://placehold.co/400x600/6A0DAD/ffffff?text=Attack+on+Titan',
            rating: 4.8,
            streamingLink: 'https://www.crunchyroll.com/series/GRNV0KWEY/attack-on-titan',
        },
        {
            id: '2',
            title: 'Jujutsu Kaisen',
            genre: 'Action, Supernatural',
            description: 'Yuji Itadori, a kind-hearted teenager, is suddenly plunged into a world of curses and sorcerers after swallowing a cursed object. He joins a secret organization of Jujutsu Sorcerers to fight curses and save the world.',
            imageUrl: 'https://placehold.co/400x600/3b5998/ffffff?text=Jujutsu+Kaisen',
            rating: 4.7,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8P5XG6/jujutsu-kaisen',
        },
        {
            id: '3',
            title: 'My Hero Academia',
            genre: 'Action, Superhero',
            description: 'In a world where superpowers (Quirks) are common, Izuku Midoriya, born without a Quirk, dreams of becoming a hero. He gains a Quirk from the legendary hero All Might and enrolls in U.A. High School.',
            imageUrl: 'https://placehold.co/400x600/E4405F/ffffff?text=My+Hero+Academia',
            rating: 4.6,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8PQ1V6/my-hero-academia',
        },
        {
            id: '4',
            title: 'Demon Slayer: Kimetsu no Yaiba',
            genre: 'Action, Adventure, Dark Fantasy',
            description: 'Tanjiro Kamado, a kind-hearted boy, becomes a demon slayer after his family is slaughtered and his younger sister Nezuko is turned into a demon. He embarks on a quest to avenge his family and cure Nezuko.',
            imageUrl: 'https://placehold.co/400x600/2F4F4F/ffffff?text=Demon+Slayer',
            rating: 4.9,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8PQ1VR/demon-slayer-kimetsu-no-yaiba',
        },
        {
            id: '5',
            title: 'One Piece',
            genre: 'Adventure, Fantasy',
            description: 'Monkey D. Luffy, a boy whose body gained the properties of rubber after unintentionally eating a Devil Fruit, journeys with his pirate crew to find the world\'s ultimate treasure, the One Piece. His goal is to become the King of the Pirates.',
            imageUrl: 'https://placehold.co/400x600/808080/ffffff?text=One+Piece',
            rating: 4.9,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8PQ1Y6/one-piece',
        },
        {
            id: '6',
            title: 'Naruto Shippuden',
            genre: 'Action, Adventure, Fantasy',
            description: 'Naruto Uzumaki, a young ninja who constantly searches for recognition and dreams of becoming the Hokage, the leader of his village. The series follows his adventures as he trains and battles powerful enemies.',
            imageUrl: 'https://placehold.co/400x600/FFA500/000000?text=Naruto',
            rating: 4.5,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8PM8N6/naruto-shippuden',
        },
        {
            id: '7',
            title: 'Dragon Ball Super',
            genre: 'Action, Adventure, Martial Arts',
            description: 'Following the defeat of Majin Buu, Goku and his friends face new threats more powerful than any they\'ve encountered before, exploring new universes and meeting new deities.',
            imageUrl: 'https://placehold.co/400x600/FFD700/000000?text=Dragon+Ball',
            rating: 4.6,
            streamingLink: 'https://www.crunchyroll.com/series/G6P8P92R6/dragon-ball-super',
        },
    ];

    // Get DOM elements
    const dynamicContentArea = document.getElementById('dynamic-content-area');
    const animeListContainer = document.getElementById('anime-list');
    const animeSearchInput = document.getElementById('animeSearchInput');
    const animeDetailModal = document.getElementById('animeDetailModal');
    const closeButton = animeDetailModal.querySelector('.close-button');
    const modalContentBody = document.getElementById('modalContentBody');
    const takeATourBtn = document.getElementById('takeATourBtn');
    const signupBtn = document.getElementById('signupBtn');
    const menuIcon = document.querySelector('.side-bar .menu');
    const sideBar = document.querySelector('.side-bar');
    const loadingSpinner = dynamicContentArea.querySelector('.loading-spinner');

    // Function to display anime cards
    const renderAnimeCards = (animeArray) => {
        animeListContainer.innerHTML = ''; // Clear previous content
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none'; // Hide loading spinner
        }

        if (animeArray.length === 0) {
            animeListContainer.innerHTML = '<p style="color: #bbb; text-align: center; font-size: 1.2rem; grid-column: 1 / -1;">No anime found matching your criteria.</p>';
            return;
        }

        animeArray.forEach(anime => {
            const animeCard = document.createElement('div');
            animeCard.classList.add('anime-card');
            animeCard.dataset.id = anime.id; // Store ID for detail view

            animeCard.innerHTML = `
                <img src="${anime.imageUrl}" alt="${anime.title}">
                <div class="anime-card-info">
                    <h3>${anime.title}</h3>
                    <p>${anime.genre}</p>
                    <div class="rating">
                        <span>⭐</span> ${anime.rating}
                    </div>
                </div>
            `;
            animeListContainer.appendChild(animeCard);
        });
    };

    // Function to show anime detail modal
    const showAnimeDetail = (anime) => {
        modalContentBody.innerHTML = `
            <img src="${anime.imageUrl}" alt="${anime.title}" class="modal-image">
            <h3 class="modal-title">${anime.title}</h3>
            <p class="modal-genre">Genre: ${anime.genre}</p>
            <p class="modal-rating">Rating: <span>⭐ ${anime.rating}</span> / 5</p>
            <p class="modal-description">${anime.description}</p>
            <a href="${anime.streamingLink}" target="_blank" rel="noopener noreferrer" class="watch-now-button">
                Watch Now
            </a>
        `;
        animeDetailModal.style.display = 'flex'; // Use flex to center the modal content
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    };

    // Function to hide anime detail modal
    const hideAnimeDetail = () => {
        animeDetailModal.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Simulate fetching data from a backend (e.g., WordPress REST API)
    const fetchAnimeData = (searchTerm = '') => {
        if (loadingSpinner) {
            loadingSpinner.style.display = 'block'; // Show loading spinner
            animeListContainer.innerHTML = ''; // Clear content while loading
            animeListContainer.appendChild(loadingSpinner);
        }

        return new Promise(resolve => {
            setTimeout(() => { // Simulate network delay
                const filtered = animeData.filter(anime =>
                    anime.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    anime.genre.toLowerCase().includes(searchTerm.toLowerCase())
                );
                resolve(filtered);
            }, 800); // 0.8 second delay
        });
    };

    // Initial load of anime
    fetchAnimeData().then(data => {
        renderAnimeCards(data);
    });

    // Event listener for search input
    animeSearchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value;
        fetchAnimeData(searchTerm).then(data => {
            renderAnimeCards(data);
        });
    });

    // Event listener for anime card clicks (event delegation)
    animeListContainer.addEventListener('click', (event) => {
        const card = event.target.closest('.anime-card');
        if (card) {
            const animeId = card.dataset.id;
            const selectedAnime = animeData.find(anime => anime.id === animeId);
            if (selectedAnime) {
                showAnimeDetail(selectedAnime);
            }
        }
    });

    // Event listeners for modal close button and clicking outside
    closeButton.addEventListener('click', hideAnimeDetail);
    animeDetailModal.addEventListener('click', (event) => {
        if (event.target === animeDetailModal) {
            hideAnimeDetail();
        }
    });

    // Event listener for "Take a tour" button
    takeATourBtn.addEventListener('click', () => {
        // Scroll to the anime section when "Take a Tour" is clicked
        dynamicContentArea.scrollIntoView({ behavior: 'smooth' });
    });

    // Event listener for "Sign Up" button
    signupBtn.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default link behavior
        // In a real application, this would open a signup form or navigate to a signup page.
        // For now, we'll display a simple message.
        alert('Welcome! Sign up functionality would be implemented here.');
    });

    // Event listener for sidebar menu icon to toggle sidebar on small screens
    if (menuIcon && sideBar) {
        menuIcon.addEventListener('click', () => {
            sideBar.classList.toggle('active'); // Toggle 'active' class to show/hide
        });
    }

    // Close sidebar if clicking outside on mobile (if sidebar is active)
    document.addEventListener('click', (event) => {
        // Check if the sidebar is active and the click is outside the sidebar and not on the menu icon
        if (sideBar && sideBar.classList.contains('active') &&
            !sideBar.contains(event.target) && !menuIcon.contains(event.target)) {
            sideBar.classList.remove('active');
        }
    });
});
const fetchAnimeData = async (searchTerm = '') => {
    if (loadingSpinner) {
        loadingSpinner.style.display = 'block';
        animeListContainer.innerHTML = '';
        animeListContainer.appendChild(loadingSpinner);
    }

    try {
        // Replace 'YOUR_WORDPRESS_SITE_URL' with your actual WordPress site URL
        const response = await fetch(`YOUR_WORDPRESS_SITE_URL/wp-json/wp/v2/anime?search=${searchTerm}&_embed`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const posts = await response.json();

        const fetchedAnime = posts.map(post => ({
            id: post.id.toString(),
            title: post.title.rendered,
            genre: post.acf.anime_genre, // Use your actual ACF field name
            description: post.content.rendered, // Or post.acf.anime_description
            imageUrl: post.acf.anime_image_url.url, // Use your actual ACF image field name
            rating: parseFloat(post.acf.anime_rating), // Use your actual ACF field name
            streamingLink: post.acf.anime_streaming_link, // Use your actual ACF field name
        }));
        return fetchedAnime;
    } catch (error) {
        console.error('Error fetching anime from WordPress:', error);
        return [];
    } finally {
        // Remove loading spinner
        if (loadingSpinner) {
            loadingSpinner.style.display = 'none';
        }
    }
};