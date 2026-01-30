const Views = {
    renderHome: () => `
        <div class="view home-view fade-in">
            <div class="hero">
                <h1 class="grand-title">Corleone<br>Cinema</h1>
                <p class="subtitle">"I'm gonna make you an offer you can't refuse."</p>
                <div class="divider"></div>
                <button class="btn btn-primary" onclick="app.loadMovies()">View Movies</button>
            </div>
        </div>
    `,

    renderLoader: () => `
        <div class="loader-view fade-in">
            <div class="spinner"></div>
            <p>Loading...</p>
        </div>
    `,

    renderMovies: (movies) => `
        <div class="view movies-view fade-in">
            <div class="header">
                <h2>Now Showing</h2>
                <button class="btn" onclick="app.loadHome()">Back</button>
            </div>
            <div class="movie-grid">
                ${movies.map(movie => `
                    <div class="movie-card" onclick="app.loadTheatres(${movie.id})">
                        <img src="${movie.poster}" alt="${movie.title}" onerror="this.src='https://via.placeholder.com/300x450?text=Poster'">
                        <div class="movie-info">
                            <h3>${movie.title}</h3>
                            <p>${movie.release}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    renderTheatres: (theatres, movie) => `
        <div class="view theatre-view fade-in">
             <div class="header">
                <h2>Select Theatre</h2>
                <button class="btn" onclick="app.loadMovies()">Back</button>
            </div>
            <div class="subheader">
                <p>Viewing: <span class="highlight">${movie.title}</span></p>
            </div>
            <div class="theatre-list">
                ${theatres.map(theatre => `
                    <div class="theatre-card" onclick="app.loadSeating(${theatre.id})">
                        <h3>${theatre.name}</h3>
                        <p>${theatre.location}</p>
                        <button class="btn btn-sm">Select</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `,

    renderSeating: (config, movie, theatre) => `
        <div class="view seat-view fade-in">
             <div class="header">
                <h2>Select Seats</h2>
                <button class="btn" onclick="app.loadRef(app.state.movieId)">Back</button>
            </div>
             <div class="subheader">
                <p>${movie.title} @ ${theatre.name}</p>
            </div>
            
            <div class="screen-container">
                <div class="screen">SCREEN</div>
            </div>

            <div class="seating-grid" style="grid-template-columns: repeat(${config.cols}, 1fr);">
                ${generateSeats(config)}
            </div>

            <div class="booking-summary">
                <p>Selected: <span id="selected-count">0</span></p>
                <p>Total: $<span id="total-price">0</span></p>
                <button id="checkout-btn" class="btn btn-primary disabled" onclick="app.loadCheckout()" disabled>Proceed to Checkout</button>
            </div>
        </div>
    `,

    renderCheckout: (state) => `
        <div class="view checkout-view fade-in">
            <div class="card checkout-card">
                <h2>Confirm Booking</h2>
                <div class="details">
                    <p><strong>Movie:</strong> ${state.movie.title}</p>
                    <p><strong>Theatre:</strong> ${state.theatre.name}</p>
                    <p><strong>Seats:</strong> ${state.selectedSeats.join(', ')}</p>
                    <p class="total"><strong>Total:</strong> $${state.totalPrice}</p>
                </div>
                <div class="actions">
                    <button class="btn" onclick="app.loadSeating(${state.theatre.id})">Modify</button>
                    <button class="btn btn-primary" onclick="app.confirmBooking()">Make the Offer</button>
                </div>
            </div>
        </div>
    `,

    renderSuccess: () => `
        <div class="view success-view fade-in">
            <div class="hero">
                <h1 class="gold-text">Booking Successful</h1>
                <p class="subtitle">"Someday, and that day may never come, I'll call upon you to do a service for me."</p>
                <p>Until then, enjoy the movie.</p>
                <button class="btn btn-primary" onclick="app.loadHome()">Return Home</button>
            </div>
        </div>
    `
};

// Helper for seating
function generateSeats(config) {
    let html = '';
    for (let r = 1; r <= config.rows; r++) {
        for (let c = 1; c <= config.cols; c++) {
            const seatId = `${r}-${c}`;
            const isReserved = config.reserved.includes(seatId);
            const statusClass = isReserved ? 'reserved' : 'available';
            const onclick = isReserved ? '' : `app.toggleSeat('${seatId}', ${config.price})`;

            html += `
                <div class="seat ${statusClass}" 
                     id="seat-${seatId}" 
                     onclick="${onclick}">
                </div>`;
        }
    }
    return html;
}
