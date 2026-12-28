Set-Location 'e:\antigravity_workspace\papermorph-books'
$sha = (git subtree split --prefix=site HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or -not $sha) { exit 1 }
git push origin "${sha}:refs/heads/gh-pages" --force
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Output "Published site/ ($sha) to gh-pages."
