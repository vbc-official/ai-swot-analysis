<#
.SYNOPSIS
PowerShell runner for ai-swot-analysis.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-swot-analysis'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Analyze a company, product, project, career move, or academic case study using SWOT',
    'Turn a static list of Strengths, Weaknesses, Opportunities, and Threats into concrete strategic initiatives via a TOWS matrix',
    'Audit an existing SWOT draft for common mistakes (e.g., mixing internal weaknesses with external threats, or listing vague opinions without evidence)'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI SWOT Analysis - Conduct evidence-based SWOT and TOWS cross-matrix strategy action plans | Phân tích ma trận SWOT và kết hợp chiến lược hành động TOWS dựa trên dữ liệu thực tế'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
