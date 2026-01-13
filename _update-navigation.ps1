# PowerShell script to update navigation on all pages
$pages = @(
    "about.html", "academics.html", "achievements.html", "activities.html",
    "admission-rules.html", "admissions.html", "contact.html", 
    "examination-promotion.html", "facilities.html", "faculty.html",
    "gallery.html", "management.html", "manager.html", 
    "parent-teacher-meetings.html", "principal.html", 
    "school-timing.html", "school-uniform.html", "student-rules.html", "teachers.html"
)

$newNav = @'
    <header class="navbar scrolled">
        <div class="container">
            <a href="index.html" class="logo">CAMBRIDGE <span class="text-gold">INTERNATIONAL</span></a>
            <nav class="nav-links">
                <a href="index.html">Home</a>
                <div class="nav-item">
                    <a href="about.html">About Us <i class="fas fa-chevron-down dropdown-icon"></i></a>
                    <div class="dropdown-menu">
                        <a href="about.html">An Introduction</a>
                        <a href="manager.html">Manager's Message</a>
                        <a href="principal.html">Principal's Message</a>
                        <a href="teachers.html">Teachers Staff</a>
                        <a href="parent-teacher-meetings.html">Parent-Teacher Meetings</a>
                    </div>
                </div>
                <div class="nav-item">
                    <a href="academics.html">Academics <i class="fas fa-chevron-down dropdown-icon"></i></a>
                    <div class="dropdown-menu">
                        <a href="academics.html">Curriculum</a>
                        <a href="admission-rules.html">Admission Rules</a>
                        <a href="school-uniform.html">School Uniform</a>
                        <a href="school-timing.html">School Timing</a>
                        <a href="examination-promotion.html">Examination & Promotion</a>
                    </div>
                </div>
                <div class="nav-item">
                    <a href="student-rules.html">Students & Parents <i class="fas fa-chevron-down dropdown-icon"></i></a>
                    <div class="dropdown-menu">
                        <a href="student-rules.html">Student Rules</a>
                        <a href="facilities.html">Facilities</a>
                        <a href="faculty.html">Faculty & Staff</a>
                    </div>
                </div>
                <div class="nav-item">
                    <a href="activities.html">Events <i class="fas fa-chevron-down dropdown-icon"></i></a>
                    <div class="dropdown-menu">
                        <a href="activities.html">Activities</a>
                        <a href="gallery.html">Gallery</a>
                        <a href="achievements.html">Achievements</a>
                    </div>
                </div>
                <a href="contact.html">Contact Us</a>
                <a href="admissions.html" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.85rem;">Admissions Open</a>
            </nav>
            <div class="mobile-toggle" style="display: none; color: var(--primary); font-size: 1.5rem;">
                <i class="fas fa-bars"></i>
            </div>
        </div>
    </header>
'@

Write-Host "Updating navigation on $($pages.Count) pages..." -ForegroundColor Green

foreach ($page in $pages) {
    $filePath = "c:/Users/Ritesh Gupta/OneDrive - vision.org.in/Desktop/cambridge/$page"
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        # Replace the header section
        $content = $content -replace '(?s)<header class="navbar scrolled">.*?</header>', $newNav
        Set-Content $filePath $content -NoNewline
        Write-Host "✓ Updated $page" -ForegroundColor Cyan
    }
}

Write-Host "`nNavigation update complete!" -ForegroundColor Green
