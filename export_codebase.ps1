$outFile = "C:\Users\micke\.gemini\antigravity\brain\c31b58c2-caec-4844-9fc4-1335bbbea711\codebase_export.md"
Set-Content -Path $outFile -Value "# Codebase Export" -Encoding utf8

$files = Get-ChildItem -Path "c:\DEV\MC LATEST" -Recurse -Include *.ts, *.tsx, *.css, *.html, *.json
foreach ($file in $files) {
    if ($file.FullName -like "*node_modules*" -or $file.FullName -like "*dist*" -or $file.FullName -like "*backup_before_rework*" -or $file.FullName -like "*package-lock.json*" -or $file.FullName -like "*.git*") { continue }
    
    $relativePath = $file.FullName.Replace("c:\DEV\MC LATEST\", "")
    Add-Content -Path $outFile -Value "`n## File: $relativePath" -Encoding utf8
    
    $ext = $file.Extension.TrimStart('.')
    $cbStart = '```' + $ext
    Add-Content -Path $outFile -Value $cbStart -Encoding utf8
    
    Get-Content $file.FullName | Add-Content -Path $outFile -Encoding utf8
    
    Add-Content -Path $outFile -Value '```' -Encoding utf8
}
