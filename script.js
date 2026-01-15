 const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        }); 


                const areaData = {
            gulshan: {
                name: 'Gulshan',
                tutors: 50,
                jobs: 12,
                rating: 4.8,
                positions: [
                    { id: 1, title: 'English Tutor - Class 10', subject: 'English', class: '10', salary: '৳500-700/hr', experience: '3+ years' },
                    { id: 2, title: 'Mathematics Expert - HSC', subject: 'Math', class: 'HSC', salary: '৳600-800/hr', experience: '5+ years' },
                    { id: 3, title: 'Science Specialist', subject: 'Science', class: '9-10', salary: '৳550-750/hr', experience: '4+ years' },
                    { id: 4, title: 'Bengali Language Tutor', subject: 'Bengali', class: '6-8', salary: '৳400-600/hr', experience: '2+ years' },
                ]
            },
            banani: {
                name: 'Banani',
                tutors: 45,
                jobs: 10,
                rating: 4.7,
                positions: [
                    { id: 1, title: 'Physics Tutor - Class 11-12', subject: 'Physics', class: '11-12', salary: '৳700-900/hr', experience: '5+ years' },
                    { id: 2, title: 'Computer Science Expert', subject: 'CS', class: 'SSC-HSC', salary: '৳650-850/hr', experience: '4+ years' },
                    { id: 3, title: 'Chemistry Specialist', subject: 'Chemistry', class: '10-12', salary: '৳600-800/hr', experience: '3+ years' },
                ]
            },
            mirpur: {
                name: 'Mirpur',
                tutors: 38,
                jobs: 8,
                rating: 4.6,
                positions: [
                    { id: 1, title: 'General Tutor - All Subjects', subject: 'Multiple', class: '6-8', salary: '৳400-550/hr', experience: '2+ years' },
                    { id: 2, title: 'Math Tutor', subject: 'Math', class: '8-10', salary: '৳500-700/hr', experience: '3+ years' },
                ]
            },
            dhanmondi: {
                name: 'Dhanmondi',
                tutors: 52,
                jobs: 15,
                rating: 4.9,
                positions: [
                    { id: 1, title: 'Premium English Tutor', subject: 'English', class: '11-12', salary: '৳800-1000/hr', experience: '6+ years' },
                    { id: 2, title: 'IELTS Preparation Tutor', subject: 'IELTS', class: 'Adult', salary: '৳1000-1200/hr', experience: '7+ years' },
                    { id: 3, title: 'Advanced Math Tutor', subject: 'Math', class: 'SSC-HSC', salary: '৳700-900/hr', experience: '5+ years' },
                ]
            },
            uttara: {
                name: 'Uttara',
                tutors: 42,
                jobs: 9,
                rating: 4.5,
                positions: [
                    { id: 1, title: 'Junior Tutor - Primary Classes', subject: 'Multiple', class: '1-5', salary: '৳300-450/hr', experience: '1+ years' },
                    { id: 2, title: 'Social Studies Tutor', subject: 'Social Studies', class: '6-10', salary: '৳450-600/hr', experience: '2+ years' },
                ]
            },
            motijheel: {
                name: 'Motijheel',
                tutors: 35,
                jobs: 7,
                rating: 4.7,
                positions: [
                    { id: 1, title: 'Corporate English Trainer', subject: 'Business English', class: 'Professional', salary: '৳900-1100/hr', experience: '8+ years' },
                    { id: 2, title: 'Professional Development Tutor', subject: 'Multiple', class: 'Adult', salary: '৳800-1000/hr', experience: '6+ years' },
                ]
            },
            rampura: {
                name: 'Rampura',
                tutors: 48,
                jobs: 11,
                rating: 4.6,
                positions: [
                    { id: 1, title: 'Home Tutor - All Subjects', subject: 'Multiple', class: '6-10', salary: '৳500-700/hr', experience: '3+ years' },
                    { id: 2, title: 'Arts Stream Specialist', subject: 'Arts', class: '11-12', salary: '৳550-750/hr', experience: '4+ years' },
                ]
            },
            mohakhali: {
                name: 'Mohakhali',
                tutors: 40,
                jobs: 9,
                rating: 4.8,
                positions: [
                    { id: 1, title: 'Science Stream Expert', subject: 'Science', class: 'SSC-HSC', salary: '৳600-800/hr', experience: '4+ years' },
                    { id: 2, title: 'Biology Tutor', subject: 'Biology', class: '9-12', salary: '৳550-750/hr', experience: '3+ years' },
                ]
            },
            khilkhet: {
                name: 'Khilkhet',
                tutors: 36,
                jobs: 8,
                rating: 4.5,
                positions: [
                    { id: 1, title: 'Emerging Tutor Program', subject: 'Multiple', class: '6-10', salary: '৳400-600/hr', experience: '1+ years' },
                ]
            },
            ziacolony: {
                name: 'Zia Colony',
                tutors: 44,
                jobs: 10,
                rating: 4.7,
                positions: [
                    { id: 1, title: 'Multilingual Tutor', subject: 'Languages', class: 'All', salary: '৳600-800/hr', experience: '4+ years' },
                    { id: 2, title: 'Hindi Teacher', subject: 'Hindi', class: '6-12', salary: '৳500-700/hr', experience: '3+ years' },
                ]
            }
        };

        function openModal(areaId) {
            const area = areaData[areaId];
            if (!area) return;

            document.getElementById('modalTitle').textContent = area.name + ' - Tutor Opportunities';
            document.getElementById('tutorCount').textContent = area.tutors;
            document.getElementById('jobCount').textContent = area.jobs;
            document.getElementById('ratingCount').textContent = area.rating;

            const jobsList = document.getElementById('jobsList');
            jobsList.innerHTML = area.positions.map(job => `
                <div class="job-card bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-5 rounded-lg">
                    <div class="flex items-start justify-between mb-3">
                        <div>
                            <h4 class="font-bold text-gray-900 text-lg">${job.title}</h4>
                            <p class="text-sm text-gray-600">${job.subject} • ${job.class}</p>
                        </div>
                        <span class="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">Open</span>
                    </div>
                    <div class="flex items-center gap-6 text-gray-700">
                        <div>
                            <p class="text-xs text-gray-600">Salary</p>
                            <p class="font-semibold text-green-600">${job.salary}</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-600">Experience</p>
                            <p class="font-semibold text-gray-900">${job.experience}</p>
                        </div>
                    </div>
                </div>
            `).join('');

            document.getElementById('modalOverlay').classList.remove('hidden');
            document.getElementById('modalOverlay').classList.add('show');
        }

        function closeModal(event) {
            if (event && event.target.id !== 'modalOverlay') return;
            document.getElementById('modalOverlay').classList.add('hidden');
            document.getElementById('modalOverlay').classList.remove('show');
        }

        // Close modal when pressing Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });