
const talks = [
    {
        "title": "The Future of Artificial Intelligence",
        "speakers": ["Jane Doe"],
        "category": ["AI", "Machine Learning"],
        "duration": 60,
        "description": "A deep dive into the latest advancements in AI and what to expect in the coming years."
    },
    {
        "title": "Building Scalable Web Applications",
        "speakers": ["John Smith", "Peter Jones"],
        "category": ["Web", "Cloud"],
        "duration": 60,
        "description": "Learn how to design and build web applications that can handle millions of users."
    },
    {
        "title": "Cybersecurity in the Modern Age",
        "speakers": ["Alice Williams"],
        "category": ["Security"],
        "duration": 60,
        "description": "An overview of the current cybersecurity landscape and how to protect your systems."
    },
    {
        "title": "The Power of Big Data",
        "speakers": ["David Brown"],
        "category": ["Data", "Analytics"],
        "duration": 60,
        "description": "Explore the world of big data and how it's transforming industries."
    },
    {
        "title": "Introduction to Quantum Computing",
        "speakers": ["Emily Davis", "Michael Miller"],
        "category": ["Quantum", "Computing"],
        "duration": 60,
        "description": "A beginner-friendly introduction to the mind-bending world of quantum computing."
    },
    {
        "title": "The Rise of Serverless Architectures",
        "speakers": ["Sarah Wilson"],
        "category": ["Cloud", "Serverless"],
        "duration": 60,
        "description": "Discover the benefits of serverless and how to build applications without managing servers."
    }
];

const scheduleContainer = document.getElementById('schedule-container');
const searchBar = document.getElementById('search-bar');

function renderSchedule(filteredTalks) {
    scheduleContainer.innerHTML = '';
    let startTime = new Date('2025-11-06T10:00:00');

    filteredTalks.forEach((talk, index) => {
        const scheduleItem = document.createElement('div');
        scheduleItem.classList.add('schedule-item');

        const time = document.createElement('div');
        time.classList.add('time');
        const endTime = new Date(startTime.getTime() + talk.duration * 60000);
        time.textContent = `${startTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - ${endTime.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
        scheduleItem.appendChild(time);

        const title = document.createElement('div');
        title.classList.add('talk-title');
        title.textContent = talk.title;
        scheduleItem.appendChild(title);

        const speakers = document.createElement('div');
        speakers.classList.add('speakers');
        speakers.textContent = `by ${talk.speakers.join(', ')}`;
        scheduleItem.appendChild(speakers);

        const category = document.createElement('div');
        category.classList.add('category');
        talk.category.forEach(cat => {
            const span = document.createElement('span');
            span.textContent = cat;
            category.appendChild(span);
        });
        scheduleItem.appendChild(category);

        const description = document.createElement('div');
        description.classList.add('description');
        description.textContent = talk.description;
        scheduleItem.appendChild(description);

        scheduleContainer.appendChild(scheduleItem);

        startTime = new Date(endTime.getTime() + 10 * 60000); // 10 minute break

        if (index === 2) {
            const breakItem = document.createElement('div');
            breakItem.classList.add('break');
            breakItem.textContent = 'Lunch Break (1 hour)';
            scheduleContainer.appendChild(breakItem);
            startTime = new Date(startTime.getTime() + 60 * 60000); // 1 hour lunch break
        }
    });
}

searchBar.addEventListener('keyup', (e) => {
    const searchString = e.target.value.toLowerCase();
    const filteredTalks = talks.filter(talk => {
        return talk.category.some(cat => cat.toLowerCase().includes(searchString));
    });
    renderSchedule(filteredTalks);
});

renderSchedule(talks);
