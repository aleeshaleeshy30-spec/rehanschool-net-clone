// Sample Data
const testimonials = [
    {
        name: "Ayesha Khan",
        role: "Class of 2025",
        text: "RehanSchool transformed my thinking. The AI courses and entrepreneurial projects helped me launch my own startup idea!"
    },
    {
        name: "Bilal Ahmed",
        role: "Student",
        text: "The holistic approach here is unmatched. I improved not just academically but also in leadership and emotional intelligence."
    },
    {
        name: "Sara Malik",
        role: "Alumni",
        text: "Best decision of my life. The faculty is world-class and the curriculum is truly future-ready."
    }
];

const facilitators = [
    {
        name: "Dr. Rehan Ahmed",
        title: "Founder & AI Expert",
        image: "https://picsum.photos/id/64/400/300",
        bio: "PhD in Artificial Intelligence with 15+ years experience."
    },
    {
        name: "Prof. Fatima Khan",
        title: "Entrepreneurship Lead",
        image: "https://picsum.photos/id/65/400/300",
        bio: "Serial entrepreneur and business mentor."
    },
    {
        name: "Mr. Usman Tariq",
        title: "Holistic Development Coach",
        image: "https://picsum.photos/id/66/400/300",
        bio: "Expert in emotional intelligence and leadership training."
    }
];

// Navigation
function navigateTo(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    
    if (section === 'facilitators') renderFacilitators();
    if (section === 'home') renderTestimonials();
}

function renderTestimonials() {
    const container = document.getElementById('testimonials');
    container.innerHTML = testimonials.map(t => `
        <div class="testimonial-card bg-white p-8 rounded-3xl shadow">
            <p class="italic text-gray-600 mb-6">"${t.text}"</p>
            <div>
                <p class="font-semibold">${t.name}</p>
                <p class="text-sm text-gray-500">${t.role}</p>
            </div>
        </div>
    `).join('');
}

function renderFacilitators() {
    const container = document.getElementById('facilitators-list');
    container.innerHTML = facilitators.map(f => `
        <div class="bg-white rounded-3xl overflow-hidden shadow">
            <img src="${f.image}" class="w-full h-64 object-cover">
            <div class="p-6">
                <h3 class="font-bold text-xl">${f.name}</h3>
                <p class="text-blue-600">${f.title}</p>
                <p class="text-gray-600 mt-4">${f.bio}</p>
            </div>
        </div>
    `).join('');
}

// Modals
function showEnrollModal() {
    document.getElementById('enroll-modal').classList.remove('hidden');
    document.getElementById('enroll-modal').classList.add('flex');
}

function closeEnrollModal() {
    const modal = document.getElementById('enroll-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function enrollNow() {
    closeEnrollModal();
    setTimeout(() => {
        alert("🎉 Congratulations! Your enrollment request has been received.");
    }, 500);
}

// Contact Form
function submitContact(e) {
    e.preventDefault();
    alert("✅ Thank you! Your message has been sent successfully.");
    e.target.reset();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    navigateTo('home');
});