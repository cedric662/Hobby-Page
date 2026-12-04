// ========================================
// ITEM.HTML - PRODUCT TABLE
// ========================================

var tableBody = document.getElementById("gearTableBody");

if (tableBody) {

    var gear = [
        {
            image: "images/headset.jpg",
            product: "Logitech G522 Lightspeed",
            type: "Gaming Headset",
            price: "$129.99",
            skill: "Beginner",
            rating: "★★★★★",
            link: "https://www.logitechg.com/en-us/shop/p/g522-lightspeed.981-001491"
        },

        {
            image: "images/mouse.jpg",
            product: "Logitech G Pro X Superlight",
            type: "Gaming Mouse",
            price: "$149.99",
            skill: "Advanced",
            rating: "★★★★★",
            link: "https://www.logitechg.com/en-us/products/gaming-mice/pro-x-superlight-wireless-mouse.html"
        },

        {
            image: "images/keyboard.jpg",
            product: "Razer Huntsman V3",
            type: "Mechanical Keyboard",
            price: "$189.99",
            skill: "Intermediate",
            rating: "★★★★☆",
            link: "https://www.razer.com/gaming-keyboards/razer-huntsman-v3-pro"
        },

        {
            image: "images/gamingchair.jpg",
            product: "Secretlab TITAN Evo Gaming Chair",
            type: "Gaming Chair",
            price: "$679.99",
            skill: "Advanced",
            rating: "★★★★☆",
            link: "https://secretlab.sg/products/titan-evo-2022-series"
        }
    ];


    gear.forEach(function(item) {

        tableBody.innerHTML += `

            <tr>

                <td>
                    <img src="${item.image}"
                         width="90"
                         class="img-thumbnail">
                </td>

                <td>
                    <a href="${item.link}"
                       target="_blank"
                       class="text-decoration-none fw-bold">

                        ${item.product}

                    </a>
                </td>

                <td>${item.type}</td>

                <td>${item.price}</td>

                <td>${item.skill}</td>

                <td>${item.rating}</td>

            </tr>

        `;

    });

}


// ========================================
// ITEM.HTML - RECOMMENDED BRANDS
// ========================================

var brandContainer =
    document.getElementById("brandContainer");

if (brandContainer) {

    var brands = [

        {
            name: "Logitech",
            logo: "images/logitech.png",
            website: "https://www.logitechg.com"
        },

        {
            name: "Razer",
            logo: "images/razer.png",
            website: "https://www.razer.com"
        },

        {
            name: "SteelSeries",
            logo: "images/steelseries.png",
            website: "https://steelseries.com"
        },

        {
            name: "HyperX",
            logo: "images/hyperx.png",
            website: "https://hyperx.com"
        },

        {
            name: "ASUS",
            logo: "images/asus.png",
            website: "https://rog.asus.com"
        },

        {
            name: "Alienware",
            logo: "images/alienware.png",
            website: "https://www.dell.com/en-us/gaming/alienware"
        }

    ];


    brands.forEach(function(brand) {

        brandContainer.innerHTML += `

            <div class="col-6 col-md-3 col-lg-2">

                <a href="${brand.website}"
                   target="_blank"
                   class="text-decoration-none">

                    <div class="card shadow-sm border-0 text-center h-100">

                        <div class="card-body">

                            <img src="${brand.logo}"
                                 class="img-fluid mb-3"
                                 style="height:70px; object-fit:contain;">

                            <h6 class="text-dark">
                                ${brand.name}
                            </h6>

                        </div>

                    </div>

                </a>

            </div>

        `;

    });

}


// ========================================
// JOIN.HTML - CHARACTER COUNTER
// ========================================

var message = document.getElementById("message");
var counter = document.getElementById("counter");

if (message && counter) {

    message.addEventListener("input", function() {

        counter.textContent =
            message.value.length + " / 200 characters";

    });

}


// ========================================
// JOIN.HTML - GAMING INTERESTS
// ========================================

var interests =
    document.querySelectorAll(".checkbox-item input");

if (interests.length > 0) {

    interests.forEach(function(interest) {

        interest.addEventListener("change", function() {

            if (interest.checked) {

                interest.parentElement.classList.add("selected");

            } else {

                interest.parentElement.classList.remove("selected");

            }

        });

    });

}


// ========================================
// JOIN.HTML - EMAIL VALIDATION
// ========================================

var email = document.getElementById("email");

if (email) {

    email.addEventListener("input", function() {

        if (email.value === "") {

            email.classList.remove("is-valid");
            email.classList.remove("is-invalid");

        }

        else if (email.checkValidity()) {

            email.classList.add("is-valid");
            email.classList.remove("is-invalid");

        }

        else {

            email.classList.add("is-invalid");
            email.classList.remove("is-valid");

        }

    });

}


// ========================================
// JOIN.HTML - FORM SUBMISSION
// ========================================

var form = document.getElementById("j-Form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();


        // Get information from the form

        var name =
            document.getElementById("name").value;

        var emailValue =
            document.getElementById("email").value;

        var age =
            document.getElementById("age").value;

        var experience =
            document.getElementById("experience").value;

        var messageValue =
            document.getElementById("message").value;


        // Get selected gaming interests

        var selectedInterests = [];

        document.querySelectorAll(
            ".checkbox-item input:checked"
        ).forEach(function(interest) {

            selectedInterests.push(
                interest.value
            );

        });


        // Hide the form

        document.getElementById("j-View")
            .style.display = "none";


        // Show the response section

        document.getElementById("responseView")
            .style.display = "block";

        
        // Scroll back to top
        window.scrollTo({
        top: 0,
        behavior: "smooth"
        });


        // Display submitted information

        document.getElementById("responseBody").innerHTML = `

            <tr>
                <th>Name</th>
                <td>${name}</td>
            </tr>

            <tr>
                <th>Email</th>
                <td>${emailValue}</td>
            </tr>

            <tr>
                <th>Age</th>
                <td>${age}</td>
            </tr>

            <tr>
                <th>Experience Level</th>
                <td>${experience}</td>
            </tr>

            <tr>
                <th>Gaming Interests</th>
                <td>${selectedInterests.join(", ")}</td>
            </tr>

            <tr>
                <th>About Yourself</th>
                <td>${messageValue}</td>
            </tr>

        `;

    });

}

// ========================================
// SUBMIT ANOTHER RESPONSE BUTTON
// ========================================

var resetBtn = document.getElementById("resetBtn");

if (resetBtn) resetBtn.addEventListener("click", function () {

    // Hide the response section
    document.getElementById("responseView").style.display = "none";

    // Show the application form again
    document.getElementById("j-View").style.display = "block";

    // Clear all the information entered in the form
    document.getElementById("j-Form").reset();

    // Reset the character counter
    document.getElementById("counter").textContent =
        "0 / 200 characters";

});