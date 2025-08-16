#!/usr/bin/env node

/**
 * Bundle Analysis Script
 * Analyzes the built application for performance insights
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const DIST_DIR = 'dist'
const SIZE_THRESHOLDS = {
  js: 250 * 1024,  // 250KB for JS files
  css: 50 * 1024,  // 50KB for CSS files
  asset: 100 * 1024 // 100KB for other assets
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

function analyzeDirectory(dir, basePath = '') {
  const files = []
  
  try {
    const items = readdirSync(dir)
    
    for (const item of items) {
      const fullPath = join(dir, item)
      const relativePath = join(basePath, item)
      const stat = statSync(fullPath)
      
      if (stat.isDirectory()) {
        files.push(...analyzeDirectory(fullPath, relativePath))
      } else {
        files.push({
          path: relativePath,
          size: stat.size,
          type: getFileType(item)
        })
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message)
  }
  
  return files
}

function getFileType(filename) {
  const ext = filename.split('.').pop().toLowerCase()
  
  if (['js', 'mjs'].includes(ext)) return 'js'
  if (['css'].includes(ext)) return 'css'
  if (['png', 'jpg', 'jpeg', 'svg', 'webp', 'avif'].includes(ext)) return 'image'
  if (['woff', 'woff2', 'ttf', 'eot'].includes(ext)) return 'font'
  
  return 'other'
}

function analyzeBundle() {
  console.log('🔍 Analyzing bundle...\n')
  
  const files = analyzeDirectory(DIST_DIR)
  
  if (files.length === 0) {
    console.log('❌ No files found in dist directory. Run `npm run build` first.')
    process.exit(1)
  }
  
  // Group by type
  const byType = files.reduce((acc, file) => {
    if (!acc[file.type]) acc[file.type] = []
    acc[file.type].push(file)
    return acc
  }, {})
  
  // Calculate totals
  const totalSize = files.reduce((sum, file) => sum + file.size, 0)
  
  console.log(`📊 Bundle Analysis Results`)
  console.log(`Total bundle size: ${formatBytes(totalSize)}\n`)
  
  // Analyze by type
  Object.entries(byType).forEach(([type, typeFiles]) => {
    const typeSize = typeFiles.reduce((sum, file) => sum + file.size, 0)
    const percentage = ((typeSize / totalSize) * 100).toFixed(1)
    
    console.log(`${type.toUpperCase()} Files (${percentage}% - ${formatBytes(typeSize)}):`)
    
    typeFiles
      .sort((a, b) => b.size - a.size)
      .forEach(file => {
        const threshold = SIZE_THRESHOLDS[type] || SIZE_THRESHOLDS.asset
        const isLarge = file.size > threshold
        const icon = isLarge ? '⚠️ ' : '✅ '
        
        console.log(`  ${icon}${file.path} - ${formatBytes(file.size)}`)
        
        if (isLarge) {
          console.log(`    ⚠️  File exceeds recommended size (${formatBytes(threshold)})`)
        }
      })
    
    console.log()
  })
  
  // Performance recommendations
  console.log('🚀 Performance Recommendations:')
  
  const largeJS = byType.js?.filter(f => f.size > SIZE_THRESHOLDS.js) || []
  const largeCSS = byType.css?.filter(f => f.size > SIZE_THRESHOLDS.css) || []
  const largeAssets = files.filter(f => 
    !['js', 'css'].includes(f.type) && f.size > SIZE_THRESHOLDS.asset
  )
  
  if (largeJS.length > 0) {
    console.log('📦 JavaScript Optimization:')
    console.log('  - Consider code splitting for large JS files')
    console.log('  - Use dynamic imports for non-critical code')
    console.log('  - Enable tree-shaking to remove unused code')
  }
  
  if (largeCSS.length > 0) {
    console.log('🎨 CSS Optimization:')
    console.log('  - Remove unused CSS with tools like PurgeCSS')
    console.log('  - Consider critical CSS extraction')
    console.log('  - Use CSS-in-JS for component-scoped styles')
  }
  
  if (largeAssets.length > 0) {
    console.log('🖼️  Asset Optimization:')
    console.log('  - Compress images (use WebP/AVIF formats)')
    console.log('  - Use modern font formats (WOFF2)')
    console.log('  - Implement lazy loading for images')
  }
  
  if (totalSize > 2 * 1024 * 1024) { // 2MB
    console.log('⚡ Overall Optimization:')
    console.log('  - Total bundle size is quite large')
    console.log('  - Consider aggressive code splitting')
    console.log('  - Implement service worker caching')
    console.log('  - Use CDN for static assets')
  }
  
  console.log('\n✨ Bundle analysis complete!')
}

// Check if dist directory exists
try {
  statSync(DIST_DIR)
  analyzeBundle()
} catch (error) {
  console.log('❌ Build directory not found. Run `npm run build` first.')
  process.exit(1)
}