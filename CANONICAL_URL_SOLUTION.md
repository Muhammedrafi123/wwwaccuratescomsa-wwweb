# Canonical URL Conflict Resolution

## Problem Identified
The main website (https://accurates.com.sa) was conflicting with an old Odoo website (https://erp.accurates.com.sa/training-material) that had incorrect canonical tags.

### Issues Found:
1. **Old Odoo site** had broken canonical: `https://Accurate Management System/training-material`
2. **Static HTML** canonical was always pointing to homepage regardless of actual page
3. **React SEO component** wasn't overriding the static canonical tag
4. **Search engines** were confused about which is the authoritative version

## Solution Implemented

### 1. Fixed Static HTML Template
- **File**: `client/index.html`
- **Change**: Removed static canonical tag, replaced with comment
- **Reason**: Allow React SEO component to dynamically set canonical URLs

### 2. Enhanced SEO Component
- **File**: `client/src/components/shared/SEO.tsx`
- **Enhancement**: Added intelligent canonical URL building logic
- **Features**:
  - Always uses production domain (https://accurates.com.sa)
  - Respects explicit canonicalUrl prop when provided
  - Falls back to current path for dynamic pages
  - Prevents conflicts with old erp.accurates.com.sa domain

### 3. Explicit Canonical for Training Materials
- **File**: `client/src/pages/OdooTraining.tsx`
- **Change**: Added explicit canonical URL: `https://accurates.com.sa/resources/training-materials`
- **Purpose**: Directly claim authority over training content from old site

### 4. Database Redirects
- **Added redirect**: `/training-materials` → `https://accurates.com.sa/resources/training-materials`
- **Purpose**: Catch any direct requests and redirect to canonical URL
- **Status Code**: 301 (Permanent Redirect)

## Technical Details

### Canonical URL Logic:
```typescript
const buildCanonicalUrl = (url: string) => {
  if (canonicalUrl) return canonicalUrl;
  if (typeof window === "undefined") return "https://accurates.com.sa/";
  
  const currentPath = window.location.pathname;
  return `https://accurates.com.sa${currentPath}`;
};
```

### Benefits:
1. **SEO Clarity**: Search engines now know https://accurates.com.sa is the authoritative domain
2. **Conflict Resolution**: Old erp.accurates.com.sa content will be de-prioritized
3. **Dynamic URLs**: Each page gets its proper canonical URL automatically
4. **Training Authority**: Explicitly claims ownership of training content

## Verification Steps:
1. ✅ Removed static canonical from HTML template
2. ✅ Enhanced SEO component with proper logic  
3. ✅ Added explicit canonical for training materials page
4. ✅ Created database redirect for training-materials path
5. ✅ Tested canonical URLs are now dynamic and correct

## Result:
- Home page: `<link rel="canonical" href="https://accurates.com.sa/" />`
- Training page: `<link rel="canonical" href="https://accurates.com.sa/resources/training-materials" />`
- Other pages: Dynamic canonical based on actual path

This solution ensures Google Search Console recognizes https://accurates.com.sa as the definitive source for all content, resolving conflicts with the old Odoo website.