document.addEventListener('DOMContentLoaded', () => {

    const planets = document.querySelectorAll('.planet');

    const infoBox = document.getElementById('info-box');
    const infoTitle = document.getElementById('info-title');
    const infoFact = document.querySelectorAll('info-fact');

    const planetData = {
        mercury: {
            name: "Mercury",
            fact: "A year on Mercury is just 88 Earth days long, but a single day lasts for nearly 59 days!"
        },
        venus: {
            name: "Venus",
            fact: "Venus spins backwards compared to most other planets, meaning the sun rises in the west and sets in the east!"
        },
        earth: {
            name: "Earth",
            fact: "Earth is the only known planet to harbor life, and about 71% of its surface is water"
        },
        mars: {
            name: "Mars",
            fact: "Mars is home to Olympus Mons, a giant shield volcano that is three times taller than Mount Everest!"
        },
        jupiter: {
            name: "Jupiter",
            fact: "Jupiter is a massive cosmic vacuum cleaner; its immense gravity deflects or swallows up dangerous comets and asteroids."
        },
        saturn: {
            name: "Saturn",
            fact: "Saturn's beautiful rings aren't solid—they are made of billions of individual ice chunks, rocks, and cosmic dust particles."
        },
        uranus: {
            name: "Uranus",
            fact: "Uranus is uniquely lazy; it rotates entirely on its side like a rolling bowling ball, likely due to an ancient collision."
        },
        neptune: {
            name: "Neptune",
            fact: "Neptune experiences the most violent weather in the solar system, with whip-cracking winds reaching up to 1,200 mph!"
        }
    };

    function showInfo(event) {
        const planetId  = event.target.dataset.planet;
        const data = planetData[planetData];

        if (data) {
            infoTitle.textContent = data.name;
            infoFact.textContent = data.fact;

            infoBox.classList.remove('hidden');
        }
    }

    function hideInfo() {
        infoBox.classList.add('hidden');
    }

    planets.forEach(planet => {
        planet.addEventListener('mouseenter', showInfo);
        planet.addEventListener('mouseenter', hideInfo);
    })
});