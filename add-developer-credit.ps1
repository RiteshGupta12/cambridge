# PowerShell script to add developer credit to all HTML pages
# This adds the credit line after the footer-bottom div

$pages = @(
    "contact.html",
    "admissions.html",
    "academics.html",
    "about.html",
    "principal.html",
    "manager.html",
    "facilities.html",
    "faculty.html",
    "admission-rules.html",
    "activities.html",
    "achievements.html",
    "gallery.html",
    "teachers.html",
    "parent-teacher-meetings.html",
    "school-timing.html",
    "school-uniform.html",
    "student-rules.html",
    "examination-promotion.html"
)

$developerCredit = @"
            
            <div class="developer-credit">
                Website designed & developed by <a href="https://riteshgupta.in/" target="_blank" rel="noopener noreferrer">Ritesh Gupta</a>
            </div>
"@

foreach ($page in $pages) {
    $filePath = "c:\Users\Ritesh Gupta\OneDrive - vision.org.in\Desktop\cambridge\$page"
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw -Encoding UTF8
        
        # Check if credit already exists
        if ($content -notmatch "developer-credit") {
            # Find the footer-bottom closing div and add credit after it
            $pattern = '(\s*</div>\s*</div>\s*</footer>)'
            $replacement = "$developerCredit`r`n        </div>`r`n    </footer>"
            
            # More precise pattern - find footer-bottom div
            $pattern2 = '(            <div class="footer-bottom">[\s\S]*?</div>)'
            if ($content -match $pattern2) {
                $content = $content -replace $pattern2, "`$1$developerCredit"
                Set-Content -Path $filePath -Value $content -NoNewline -Encoding UTF8
                Write-Host "✓ Updated: $page" -ForegroundColor Green
            } else {
                Write-Host "⚠ Pattern not found in: $page" -ForegroundColor Yellow
            }
        } else {
            Write-Host "- Already has credit: $page" -ForegroundColor Cyan
        }
    } else {
        Write-Host "✗ Not found: $page" -ForegroundColor Red
    }
}

Write-Host "`n✅ Developer credit added to all pages!" -ForegroundColor Cyan
