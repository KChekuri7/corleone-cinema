// Static Data intended to be replaced by API calls later
const STATIC_MOVIES = [
    {
        id: 1,
        title: "The Godfather",
        poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        release: "1972",
        rating: "R"
    },
    {
        id: 2,
        title: "The Godfather: Part II",
        poster: "https://image.tmdb.org/t/p/w500/hek3koDUyRLauyGYBkNgufcNt64.jpg",
        release: "1974",
        rating: "R"
    },
    {
        id: 3,
        title: "Scarface",
        poster: "https://image.tmdb.org/t/p/w500/iQ5ztdjvVIOGeP70CC3fC2UreN1.jpg",
        release: "1983",
        rating: "R"
    },
    {
        id: 4,
        title: "Goodfellas",
        poster: "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
        release: "1990",
        rating: "R"
    },
    {
        id: 5,
        title: "The Irishman",
        poster: "https://image.tmdb.org/t/p/w500/mbm8k3GFhXS0ROd9AD1gqYbIFbM.jpg",
        release: "2019",
        rating: "R"
    },
    {
        id: 6,
        title: "Casino",
        poster: "https://image.tmdb.org/t/p/w500/4TS5O1IP323x2lrkCZWIcZ1v1C.jpg",
        release: "1995",
        rating: "R"
    }
];

const STATIC_THEATRES = [
    { id: 1, name: "Corleone Private Screening Room", location: "Little Italy" },
    { id: 2, name: "The Moe Greene Palace", location: "Las Vegas" },
    { id: 3, name: "Sicilian Haven", location: "Corleone, Sicily" }
];

class App {
    constructor() {
        this.container = document.getElementById('app');
        this.state = {
            movieId: null,
            movie: null,
            theatreId: null,
            theatre: null,
            seatConfig: null,
            selectedSeats: [],
            totalPrice: 0
        };
        this.init();
    }

    init() {
        this.loadHome();
    }

    render(html) {
        this.container.innerHTML = html;
        window.scrollTo(0, 0);
    }

    loadHome() {
        this.resetState();
        this.render(Views.renderHome());
    }

    resetState() {
        this.state = {
            movieId: null,
            movie: null,
            theatreId: null,
            theatre: null,
            seatConfig: null,
            selectedSeats: [],
            totalPrice: 0
        };
    }

    loadMovies() {
        // Static data load
        this.render(Views.renderMovies(STATIC_MOVIES));
    }

    loadTheatres(movieId) {
        this.state.movieId = movieId;
        this.state.movie = STATIC_MOVIES.find(m => m.id === movieId);

        // Static data load
        this.render(Views.renderTheatres(STATIC_THEATRES, this.state.movie));
    }

    loadRef(movieId) {
        this.loadTheatres(movieId);
    }

    loadSeating(theatreId) {
        this.state.theatreId = theatreId;
        this.state.theatre = STATIC_THEATRES.find(t => t.id === theatreId);

        // Static config
        const config = {
            rows: 8,
            cols: 10,
            price: 25,
            reserved: ["3-4", "3-5", "4-4", "4-5"]
        };

        this.state.seatConfig = config;
        this.state.selectedSeats = [];
        this.state.totalPrice = 0;

        this.render(Views.renderSeating(config, this.state.movie, this.state.theatre));
    }

    toggleSeat(seatId, price) {
        const index = this.state.selectedSeats.indexOf(seatId);
        const seatEl = document.getElementById(`seat-${seatId}`);

        if (index === -1) {
            this.state.selectedSeats.push(seatId);
            seatEl.classList.add('selected');
        } else {
            this.state.selectedSeats.splice(index, 1);
            seatEl.classList.remove('selected');
        }

        this.updateBookingSummary(price);
    }

    updateBookingSummary(price) {
        const count = this.state.selectedSeats.length;
        const total = count * price;
        this.state.totalPrice = total;

        document.getElementById('selected-count').innerText = count;
        document.getElementById('total-price').innerText = total;

        const btn = document.getElementById('checkout-btn');
        if (count > 0) {
            btn.classList.remove('disabled');
            btn.removeAttribute('disabled');
        } else {
            btn.classList.add('disabled');
            btn.setAttribute('disabled', 'true');
        }
    }

    loadCheckout() {
        this.render(Views.renderCheckout(this.state));
    }

    confirmBooking() {
        // No loader needed for static demo
        this.render(Views.renderSuccess());
    }
}

// Initialize App
const app = new App();
