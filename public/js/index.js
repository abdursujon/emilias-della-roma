// navigation
const menuButton = document.querySelector(".custom-navbar-toggler");
const menuIcon = document.querySelector(".menu-icon");

menuButton.addEventListener("click", function () {
    if (menuIcon.src.includes("menu.svg")) {
        menuIcon.src = "../assets/icons/close-btn.svg";
    } else {
        menuIcon.src = "../assets/icons/menu.svg";
    }
});


// Section 1: Play video sound 
const video = document.getElementById("bg-video");
const soundBtn = document.getElementById("sound-toggle");
if (video && soundBtn) {
    soundBtn.addEventListener("click", () => {
        if (video.muted) {
            video.muted = false;
            soundBtn.textContent = "🔊 PLAYING: SOUND OF EMILIA'S";
        } else {
            video.muted = true;
            soundBtn.textContent = "🔇PLAY: SOUND OF EMILIA'S";
        }
    });
}

// Section 4
const restaurants = {
    "london": `
        <div class="row"> 
             <div class="col-md-6 col-lg-4 col-sm-12 custom-img restaurant-img">
                <img src="../assets/restaurant image/rst1.jpg" alt="Restaurant one">
                <div class="restaurant">
                    <h1>LONDON CITY CENTRE</h1>
                    <hr class="custom-hr">
                    <p>Oxford St, London W1B 3AG</p>
                    <p>T: 0343 222 1234</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
              <div class="col-md-6 col-lg-4 col-sm-12 custom-img restaurant-img">
                <img src="../assets/restaurant image/rst2.jpg" alt="Restaurant two">
                <div class="restaurant">
                    <h1>LONDON SOHO</h1>
                    <hr class="custom-hr">
                    <p>88 Wardour St, London W1F 0TH</p>
                    <p>T: 0203 909 0427</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>    
              <div class="col-md-6  col-lg-4 col-sm-12 custom-img restaurant-img">
                <img src="../assets/restaurant image/rst3.jpg" alt="Restaurant three">
                <div class="restaurant">
                    <h1>LONDON BRIDGE</h1>
                    <hr class="custom-hr">
                    <p>90 Tooley St, London SE1 2TH</p>
                    <p>T: 0207 870 9224</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>  
        </div>
        `,
    "manchester": `
        <div class="row"> 
             <div class="col-md-6 col-lg-4 col-sm-12  restaurant-img">
                <img src="../assets/restaurant image/rst4.jpg" alt="Restaurant four">
                <div class="restaurant">
                    <h1>MANCHESTER</h1>
                    <hr class="custom-hr">
                    <p>Emilia's Manchester Stretford</p>
                    <p>30 Davyhulme Rd E, Stretford, Manchester M32 0DW</p>
                    <p>T: 0161 283 3375</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
              <div class="col-md-6  col-lg-4 col-sm-12 restaurant-img">
                <img src="../assets/restaurant image/rst5.jpg" alt="Restaurant five">
                <div class="restaurant">
                    <h1>MANCHESTER ARNDALE</h1>
                    <hr class="custom-hr">
                    <p>Unit 19a, Manchester Arndale, Manchester M4 3AQ</p>
                    <p>T: 0161 669 1869</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
        </div>
        `,
    "leeds": `
        <div class="row"> 
             <div class="col-md-6  col-lg-4 col-sm-12 restaurant-img">
                <img src="../assets/restaurant image/rst6.jpg" alt="Restaurant six">
                <div class="restaurant">
                    <h1>LEEDS</h1>
                    <hr class="custom-hr">
                    <p>27 Albion St, Leeds LS1 5ER</p>
                    <p>T: 0113 518 3749</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"   onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
            </div>
        </div>
        `,
    "birmingham": `
        <div class="row"> 
             <div class="col-md-6 col-lg-4 col-sm-12  restaurant-img">
                <img src="../assets/restaurant image/rst7.jpg" alt="Restaurant seven">
                <div class="restaurant">
                    <h1>BIRMINGHAM</h1>
                    <hr class="custom-hr">
                    <p>Stephenson Pl, Birmingham B2 4BQ</p>
                    <p>Floor 1, Grand Central Shopping Centre</p>
                    <p>T: 0121 803 6869</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
              <div class="col-md-6 col-lg-4 col-sm-12 restaurant-img">
                <img src="../assets/restaurant image/rst8.jpg" alt="Restaurant eight">
                <div class="restaurant">
                    <h1>BIRMINGHAM VICTORIA SQUARE</h1>
                    <hr class="custom-hr">
                    <p>82 New St, Birmingham B2 4BA</p>
                    <p>T: 0121 387 4148</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
        </div>
        `,
    "liverpool": `
        <div class="row"> 
             <div class="col-md-6 col-lg-4 col-sm-12 restaurant-img">
                <img src="../assets/restaurant image/rst9.jpg" alt="Restaurant nine">
                <div class="restaurant">
                    <h1>LIVERPOOL</h1>
                    <hr class="custom-hr">
                    <p>70 Lord St, Liverpool L2 1TL</p>
                    <p>Floor 0, Liverpool ONE</p>
                    <p>T: 0151 305 5014</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
            </div>
        </div>
        `,
    "bristol": `
        <div class="row"> 
             <div class="col-md-6 col-lg-4 col-sm-12 restaurant-img">
                <img src="../assets/restaurant image/rst10.jpg" alt="Restaurant ten">
                <div class="restaurant">
                    <h1>BRISTOL</h1>
                    <hr class="custom-hr">
                    <p>Bristol (Cabot Circus)</p>
                    <p>Shopping Centre, SU32B, Concorde St, Bristol BS1 3BF</p>
                    <p>T: 0117 374 3049</p>
                    <div class="button-row">
                        <button class="custom-btn section-4-btn"  onclick="location.href='booking.html'">BOOK NOW</button>
                        <button class="custom-btn section-4-btn"  onclick="location.href='menu.html'">VIEW MENU</button>
                    </div>
                </div>
              </div>
        </div>
        `,
};

const input = document.querySelector('#location-input, #location-input-2');
const form = document.querySelector('#location-form, #location-form-2');
const suggestions = document.querySelector('#suggestions, #suggestions-2');
const resultDiv = document.querySelector('#result, #result-2');
if (input && form && suggestions && resultDiv) {

    input.addEventListener('input', async () => {
        const query = input.value.trim();
        suggestions.innerHTML = '';

        if (!query) {
            suggestions.style.display = "none";
            return;
        }

        suggestions.style.display = "block";

        if (/\d/.test(query)) {
            try {
                const res = await fetch(`https://api.postcodes.io/postcodes?q=${encodeURIComponent(query)}`);
                const data = await res.json();
                if (data.status === 200 && data.result) {
                    data.result.slice(0, 5).forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = `${item.postcode} (${item.admin_district})`;
                        li.style.cursor = 'pointer';
                        li.addEventListener('click', () => {
                            input.value = item.postcode;
                            suggestions.innerHTML = '';
                        });
                        suggestions.appendChild(li);
                    });
                }
            } catch (err) {
                console.error(err);
            }
        }
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        suggestions.innerHTML = '';
        showRestaurantsForSearchInput(input.value, restaurants, resultDiv);
    });
}
