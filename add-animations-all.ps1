# PowerShell script to add WhatsApp button and animations.js to all HTML pages
# This script adds the premium UI/UX enhancements to remaining pages

$pages = @(
    "about.html",
    "facilities.html", 
    "faculty.html",
    "principal.html",
    "admission-rules.html",
    "activities.html",
    "achievements.html",
    "gallery.html",
    "teachers.html",
    "manager.html",
    "parent-teacher-meetings.html",
    "school-timing.html",
    "school-uniform.html",
    "student-rules.html",
    "examination-promotion.html"
)

$whatsappButton = @"

    <!-- WhatsApp Floating Button -->
    <a href="https://wa.me/919450337291" target="_blank" class="whatsapp-float" aria-label="Contact us on WhatsApp">
        <i class="fab fa-whatsapp"></i>
    </a>
"@

$animationScript = '    <script src="js/animations.js"></script>'

foreach ($page in $pages) {
    $filePath = "c:\Users\Ritesh Gupta\OneDrive - vision.org.in\Desktop\cambridge\$page"
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # Check if already has WhatsApp button
        if ($content -notmatch "whatsapp-float") {
            # Add WhatsApp button before </footer>
            $content = $content -replace '(\s*</footer>)', "$whatsappButton`r`n`$1"
        }
        
        # Check if already has animations.js
        if ($content -notmatch "animations\.js") {
            # Add animations.js before </body>
            $content = $content -replace '(\s*</body>)', "`r`n$animationScript`r`n`$1"
        }
        
        # Save the file
        Set-Content -Path $filePath -Value $content -NoNewline
        Write-Host "✓ Updated: $page" -ForegroundColor Green
    } else {
        Write-Host "✗ Not found: $page" -ForegroundColor Red
    }
}

Write-Host "`n✅ All pages updated with WhatsApp button and animations!" -ForegroundColor Cyan
