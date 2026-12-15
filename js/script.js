 // LOCAL STORAGE HELPERS

        function saveData(key, value) {

            try {

                localStorage.setItem(key, value);

            } catch (error) {

                console.log("Storage is unavailable.");

            }

        }

        function readData(key) {

            try {

                return localStorage.getItem(key);

            } catch (error) {

                return null;

            }

        }

        // DARK MODE

        function toggleDarkMode() {

            document.body.classList.toggle("dark-mode");

            const isDark =
                document.body.classList.contains("dark-mode");

            if (isDark) {

                document.getElementById("themeButton")
                    .textContent = "Light Mode ☀";

                saveData("karlaTheme", "dark");

            } else {

                document.getElementById("themeButton")
                    .textContent = "Dark Mode ☾";

                saveData("karlaTheme", "light");

            }

        }

        // LOAD SAVED THEME

        if (readData("karlaTheme") === "dark") {

            document.body.classList.add("dark-mode");

            document.getElementById("themeButton")
                .textContent = "Light Mode ☀";

        }

        // DIGITAL CLOCK

        function updateClock() {

            const now = new Date();

            document.getElementById("clock")
                .textContent =
                now.toLocaleTimeString("en-CA");

            document.getElementById("date")
                .textContent =
                now.toLocaleDateString("en-CA", {

                    weekday: "long",

                    year: "numeric",

                    month: "long",

                    day: "numeric"

                });

        }

        updateClock();

        setInterval(updateClock, 1000);

        // FILTER TRAVEL PHOTOS

        function showCountry(country, button) {

            const countries =
                document.querySelectorAll(".country");

            countries.forEach(function(section) {

                if (country === "all" ||
                    section.id === country) {

                    section.style.display = "block";

                } else {

                    section.style.display = "none";

                }

            });

            const buttons =
                document.querySelectorAll(
                    ".travel-buttons button"
                );

            buttons.forEach(function(item) {

                item.classList.remove("active");

            });

            button.classList.add("active");

        }

        // OPEN PHOTO

        function openImage(image) {

            document.getElementById("imagePreview")
                .style.display = "flex";

            document.getElementById("previewPhoto")
                .src = image.src;

            document.getElementById("previewPhoto")
                .alt = image.alt;

        }

        // CLOSE PHOTO

        function closeImage() {

            document.getElementById("imagePreview")
                .style.display = "none";

        }

        document.addEventListener("keydown", function(event) {

            if (event.key === "Escape") {

                closeImage();

            }

        });

        // TRAVEL BUCKET LIST

        let destinations = [

            { name: "Japan", done: false },

            { name: "Italy", done: false },

            { name: "South Korea", done: false },

            { name: "Greece", done: false }

        ];

        // LOAD SAVED DESTINATIONS

        const savedDestinations =
            readData("karlaDestinations");

        if (savedDestinations !== null) {

            try {

                const parsed =
                    JSON.parse(savedDestinations);

                if (Array.isArray(parsed) &&
                    parsed.every(function(item) {

                        return item &&
                            typeof item.name === "string" &&
                            typeof item.done === "boolean";

                    })) {

                    destinations = parsed;

                }

            } catch (error) {

                console.log("Could not load destinations.");

            }

        }

        // SAVE DESTINATIONS

        function saveDestinations() {

            saveData(
                "karlaDestinations",
                JSON.stringify(destinations)
            );

        }

        // DISPLAY DESTINATIONS

        function displayDestinations() {

            const list =
                document.getElementById("destinationList");

            list.innerHTML = "";

            for (let i = 0; i < destinations.length; i++) {

                const item =
                    document.createElement("li");

                const checkbox =
                    document.createElement("input");

                checkbox.type = "checkbox";

                checkbox.checked = destinations[i].done;

                checkbox.setAttribute(
                    "aria-label",
                    "Mark " + destinations[i].name + " completed"
                );

                checkbox.onchange = function() {

                    toggleDestination(i);

                };

                const name =
                    document.createElement("span");

                name.textContent =
                    destinations[i].name;

                name.className = "destination-name";

                if (destinations[i].done) {

                    name.classList.add("completed");

                }

                const doneButton =
                    document.createElement("button");

                doneButton.className = "done-button";

                if (destinations[i].done) {

                    doneButton.textContent = "Undone";

                } else {

                    doneButton.textContent = "Done";

                }

                doneButton.onclick = function() {

                    toggleDestination(i);

                };

                const deleteButton =
                    document.createElement("button");

                deleteButton.className = "delete-button";

                deleteButton.textContent = "Delete";

                deleteButton.onclick = function() {

                    deleteDestination(i);

                };

                item.appendChild(checkbox);

                item.appendChild(name);

                item.appendChild(doneButton);

                item.appendChild(deleteButton);

                list.appendChild(item);

            }

            updateProgress();

        }

        // ADD DESTINATION

        function addDestination() {

            const input =
                document.getElementById("destinationInput");

            const destination = input.value.trim();

            if (destination === "") {

                alert("Please enter a destination.");

                return;

            }

            destinations.push({

                name: destination,

                done: false

            });

            input.value = "";

            saveDestinations();

            displayDestinations();

            input.focus();

        }

        // DELETE DESTINATION

        function deleteDestination(index) {

            destinations.splice(index, 1);

            saveDestinations();

            displayDestinations();

        }

        // DONE AND UNDONE

        function toggleDestination(index) {

            destinations[index].done =
                !destinations[index].done;

            saveDestinations();

            displayDestinations();

        }

        // UPDATE PROGRESS BAR

        function updateProgress() {

            let completed = 0;

            for (let i = 0; i < destinations.length; i++) {

                if (destinations[i].done) {

                    completed++;

                }

            }

            const total = destinations.length;

            let percentage = 0;

            if (total > 0) {

                percentage = (completed / total) * 100;

            }

            document.getElementById("progressBar")
                .style.width = percentage + "%";

            document.getElementById("destinationCounter")
                .textContent =
                completed + " of " + total +
                " destinations completed (" +
                Math.round(percentage) + "%)";

        }

        // ADD DESTINATION WITH ENTER KEY

        document.getElementById("destinationInput")
            .addEventListener("keydown", function(event) {

                if (event.key === "Enter") {

                    addDestination();

                }

            });

        displayDestinations();

        // CONTACT FORM

        function submitForm(event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            document.getElementById("form-message")
                .textContent =
                "Thank you, " + name +
                "! Your form is complete. " +
                "This is a demo; no message was sent.";

            event.target.reset();

        }

        // SCROLL ANIMATIONS

        const sections =
            document.querySelectorAll(
                ".section, .travel-section, .cards"
            );

        if ("IntersectionObserver" in window &&
            !window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {

            const observer =
                new IntersectionObserver(function(entries) {

                    entries.forEach(function(entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            observer.unobserve(entry.target);

                        }

                    });

                }, {

                    threshold: 0.01

                });

            sections.forEach(function(section) {

                section.classList.add("reveal");

                observer.observe(section);

            });

        }
