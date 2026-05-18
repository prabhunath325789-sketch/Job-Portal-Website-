// ==================== MAIN SCRIPT ====================

// ==================== JOBS PAGE FUNCTIONALITY ====================
function initializeJobsPage() {
    const jobsContainer = document.getElementById('jobsContainer');
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const salaryFilter = document.getElementById('salaryFilter');
    const resetFilter = document.getElementById('resetFilter');

    if (!jobsContainer) return; // Not on jobs page

    // Display all jobs initially
    displayJobs(jobsData);

    // Event listeners for filters
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    if (salaryFilter) {
        salaryFilter.addEventListener('change', applyFilters);
    }
    if (resetFilter) {
        resetFilter.addEventListener('click', resetFilters);
    }

    function displayJobs(jobs) {
        jobsContainer.innerHTML = '';

        if (jobs.length === 0) {
            jobsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No jobs found. Try adjusting your filters.</p>';
            return;
        }

        jobs.forEach(job => {
            const jobCard = createJobCard(job);
            jobsContainer.appendChild(jobCard);
        });
    }

    function createJobCard(job) {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <div class="job-card-header">
                <div>
                    <h3>${job.title}</h3>
                    <p class="company">${job.company}</p>
                </div>
                <span class="category">${job.category}</span>
            </div>
            <p class="location">📍 ${job.location}</p>
            <p class="description">${job.description}</p>
            <p class="salary">${job.salary}</p>
            <div class="job-meta">
                <span class="job-type">${job.type}</span>
                <button class="apply-btn" onclick="goToApply(${job.id})">Apply Now</button>
            </div>
        `;
        return card;
    }

    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const selectedSalary = salaryFilter.value;

        const filteredJobs = jobsData.filter(job => {
            // Search filter
            const matchesSearch = 
                job.title.toLowerCase().includes(searchTerm) ||
                job.company.toLowerCase().includes(searchTerm) ||
                job.description.toLowerCase().includes(searchTerm);

            // Category filter
            const matchesCategory = !selectedCategory || job.category === selectedCategory;

            // Salary filter
            let matchesSalary = true;
            if (selectedSalary) {
                if (selectedSalary === '0-50000') {
                    matchesSalary = job.salaryMin <= 50000;
                } else if (selectedSalary === '50000-100000') {
                    matchesSalary = job.salaryMin >= 50000 && job.salaryMax <= 100000;
                } else if (selectedSalary === '100000-150000') {
                    matchesSalary = job.salaryMin >= 100000 && job.salaryMax <= 150000;
                } else if (selectedSalary === '150000+') {
                    matchesSalary = job.salaryMin >= 150000;
                }
            }

            return matchesSearch && matchesCategory && matchesSalary;
        });

        displayJobs(filteredJobs);
    }

    function resetFilters() {
        searchInput.value = '';
        categoryFilter.value = '';
        salaryFilter.value = '';
        displayJobs(jobsData);
    }
}

// ==================== APPLY PAGE FUNCTIONALITY ====================
function initializeApplyPage() {
    const jobSelect = document.getElementById('jobSelect');
    const applicationForm = document.getElementById('applicationForm');
    const successMessage = document.getElementById('successMessage');

    if (!jobSelect) return; // Not on apply page

    // Populate job select dropdown
    populateJobSelect(jobSelect);

    // Handle form submission
    if (applicationForm) {
        applicationForm.addEventListener('submit', handleApplicationSubmit);
    }

    function populateJobSelect(select) {
        jobsData.forEach(job => {
            const option = document.createElement('option');
            option.value = job.id;
            option.textContent = `${job.title} - ${job.company}`;
            select.appendChild(option);
        });
    }

    function handleApplicationSubmit(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            jobId: document.getElementById('jobSelect').value,
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            experience: document.getElementById('experience').value,
            education: document.getElementById('education').value,
            skills: document.getElementById('skills').value,
            coverLetter: document.getElementById('coverLetter').value,
            resume: document.getElementById('resume').files[0]?.name || 'resume.pdf'
        };

        // Store application in localStorage
        const applications = JSON.parse(localStorage.getItem('applications')) || [];
        applications.push({
            ...formData,
            submittedAt: new Date().toISOString()
        });
        localStorage.setItem('applications', JSON.stringify(applications));

        // Show success message
        applicationForm.style.display = 'none';
        if (successMessage) {
            successMessage.style.display = 'block';
        }

        // Reset form after a delay
        setTimeout(() => {
            applicationForm.reset();
        }, 1000);
    }
}

// ==================== PROFILE PAGE FUNCTIONALITY ====================
function initializeProfilePage() {
    const editProfileBtn = document.getElementById('editProfileBtn');
    const editModal = document.getElementById('editModal');
    const closeBtn = document.querySelector('.close');
    const editProfileForm = document.getElementById('editProfileForm');

    if (!editProfileBtn) return; // Not on profile page

    // Load profile data from localStorage or use default
    loadProfileData();

    // Modal functionality
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', openEditModal);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeEditModal);
    }

    if (editProfileForm) {
        editProfileForm.addEventListener('submit', saveProfileChanges);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === editModal) {
            closeEditModal();
        }
    });

    function loadProfileData() {
        const savedProfile = JSON.parse(localStorage.getItem('userProfile')) || userProfile;
        
        document.getElementById('profileName').textContent = savedProfile.name;
        document.getElementById('profileTitle').textContent = savedProfile.title;
        document.getElementById('profileLocation').textContent = '📍 ' + savedProfile.location;
        document.getElementById('profileBio').textContent = savedProfile.bio;

        // Fill edit form with current data
        if (document.getElementById('editName')) {
            document.getElementById('editName').value = savedProfile.name;
            document.getElementById('editTitle').value = savedProfile.title;
            document.getElementById('editLocation').value = savedProfile.location;
            document.getElementById('editBio').value = savedProfile.bio;
        }
    }

    function openEditModal() {
        editModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeEditModal() {
        editModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function saveProfileChanges(e) {
        e.preventDefault();

        const updatedProfile = {
            ...userProfile,
            name: document.getElementById('editName').value,
            title: document.getElementById('editTitle').value,
            location: document.getElementById('editLocation').value,
            bio: document.getElementById('editBio').value
        };

        // Save to localStorage
        localStorage.setItem('userProfile', JSON.stringify(updatedProfile));

        // Update display
        loadProfileData();

        // Close modal
        closeEditModal();

        // Show success message
        alert('Profile updated successfully!');
    }
}

// ==================== GLOBAL UTILITY FUNCTIONS ====================

// Navigate to apply page with job ID
function goToApply(jobId) {
    // Store selected job ID
    localStorage.setItem('selectedJobId', jobId);
    
    // Navigate to apply page
    window.location.href = 'apply.html';
}

// Get job details by ID
function getJobById(id) {
    return jobsData.find(job => job.id === parseInt(id));
}

// ==================== INITIALIZE ON PAGE LOAD ====================
document.addEventListener('DOMContentLoaded', function() {
    // Determine which page we're on and initialize accordingly
    const currentPage = window.location.pathname;

    if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
        initializeJobsPage();
    } else if (currentPage.includes('apply.html')) {
        initializeApplyPage();
    } else if (currentPage.includes('profile.html')) {
        initializeProfilePage();
    }

    // Set active nav link
    setActiveNavLink();
});

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        
        if (currentPage.includes('index.html') || currentPage.endsWith('/')) {
            document.querySelector('.nav-links a[href="index.html"]')?.classList.add('active');
        } else if (currentPage.includes('apply.html')) {
            document.querySelector('.nav-links a[href="apply.html"]')?.classList.add('active');
        } else if (currentPage.includes('profile.html')) {
            document.querySelector('.nav-links a[href="profile.html"]')?.classList.add('active');
        }
    });
}

// ==================== SMOOTH SCROLLING ====================
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('#')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});
